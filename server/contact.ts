import type { IncomingMessage } from "node:http";

import ar from "../src/content/ar.json";
import en from "../src/content/en.json";
import { parseInquiry, type InquiryPayload } from "../src/content/inquiry";

const SERVICE_IDS = [...new Set([...ar.services, ...en.services].map((s) => s.id))];

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = new Map<string, number[]>();

export interface ContactResult {
  status: number;
  body: Record<string, unknown>;
}

type RequestWithBody = IncomingMessage & { body?: unknown };

function clientKey(request: IncomingMessage): string {
  const forwarded = request.headers["x-forwarded-for"];
  const candidate = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  const first = candidate?.split(",")[0]?.trim();
  const real = request.headers["x-real-ip"];
  return first || (Array.isArray(real) ? real[0] : real) || "local";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter(
    (stamp) => now - stamp < WINDOW_MS,
  );

  if (recent.length >= MAX_ATTEMPTS) {
    attempts.set(key, recent);
    return true;
  }

  recent.push(now);
  attempts.set(key, recent);
  return false;
}

export async function readJsonBody(request: RequestWithBody): Promise<unknown> {
  if (request.body !== undefined) return request.body;

  const chunks: Buffer[] = [];
  for await (const chunk of request) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as string));
  }

  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function labelOf(
  options: readonly { id: string; label: string }[],
  id: string | undefined,
): string {
  if (!id) return "";
  return options.find((option) => option.id === id)?.label ?? "";
}

function formatMessage(value: InquiryPayload): string {
  const catalog = value.locale === "en" ? en : ar;
  const page = catalog.pages.contact;
  const titles = catalog.services
    .filter((service) => value.serviceIds.includes(service.id))
    .map((service) => service.title);
  const interests = (value.interestIds ?? [])
    .map((id) => labelOf(page.brief.interests, id))
    .filter(Boolean);

  const lines = [
    "طلب مشروع جديد من موقع وميض",
    "",
    `الاسم: ${value.name}`,
    `التواصل: ${value.contact}`,
    `الخدمات: ${titles.join("، ")}`,
  ];

  if (value.phone && value.phone !== value.contact) lines.push(`واتساب: ${value.phone}`);
  if (value.email && value.email !== value.contact) lines.push(`البريد: ${value.email}`);

  const budget = labelOf(page.scale.budgets, value.budgetId);
  const timeline = labelOf(page.scale.timelines, value.timelineId);

  if (budget) lines.push(`الميزانية: ${budget}`);
  if (timeline) lines.push(`المدة: ${timeline}`);
  if (interests.length > 0) lines.push(`الإضافات: ${interests.join("، ")}`);

  lines.push(`اللغة: ${value.locale}`, "", value.idea);

  return lines.join("\n");
}

interface Delivery {
  ok: boolean;
  status?: number;
  description?: string;
}

async function sendToTelegram(
  token: string,
  chatId: string,
  value: InquiryPayload,
): Promise<Delivery> {
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: formatMessage(value),
          disable_web_page_preview: true,
        }),
      },
    );

    if (response.ok) return { ok: true };

    const payload = (await response.json().catch(() => null)) as {
      description?: string;
    } | null;

    return { ok: false, status: response.status, description: payload?.description };
  } catch (error) {
    return {
      ok: false,
      description: error instanceof Error ? error.message : "network_error",
    };
  }
}

/**
 * يتحقق من الطلب ويرسله إلى تيليجرام.
 * التوكن ومعرّف المحادثة من متغيرات بيئة الخادم وحدها.
 */
export async function handleContactRequest(
  request: RequestWithBody,
): Promise<ContactResult> {
  if (request.method !== "POST") {
    return { status: 405, body: { ok: false, error: "method_not_allowed" } };
  }

  const parsed = parseInquiry(await readJsonBody(request), SERVICE_IDS);

  if (!parsed.ok || !parsed.value) {
    return {
      status: 400,
      body: { ok: false, error: "invalid_input", fields: parsed.errors },
    };
  }

  if (isRateLimited(clientKey(request))) {
    return { status: 429, body: { ok: false, error: "rate_limited" } };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    return { status: 503, body: { ok: false, error: "not_configured" } };
  }

  const delivery = await sendToTelegram(token, chatId, parsed.value);

  if (!delivery.ok) {
    console.error(
      "[contact] telegram delivery failed:",
      delivery.status ?? "-",
      delivery.description ?? "-",
    );
    return { status: 502, body: { ok: false, error: "provider_failed" } };
  }

  return { status: 200, body: { ok: true } };
}
