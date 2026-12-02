import type { ContactFormCopy, Locale } from "./types";

export interface InquiryValues {
  name: string;
  contact: string;
  idea: string;
  serviceIds: string[];
}

export type InquiryField = "name" | "contact" | "idea" | "serviceIds";

export type InquiryErrors = Partial<Record<InquiryField, string>>;

export interface InquiryExtras {
  email?: string;
  phone?: string;
  budgetId?: string;
  timelineId?: string;
  interestIds?: string[];
}

export interface InquiryPayload extends InquiryExtras {
  name: string;
  contact: string;
  idea: string;
  serviceIds: string[];
  locale: Locale;
}

export type ValidationCode = "required" | "invalid" | "no-service";

export interface ParsedInquiry {
  ok: boolean;
  value?: InquiryPayload;
  errors: Partial<Record<InquiryField, ValidationCode>>;
}

const WHATSAPP_NUMBER = /^\+?[\d\s-]{7,20}$/;
const TELEGRAM_HANDLE = /^@[A-Za-z0-9_]{4,32}$/;
const EMAIL_ADDRESS = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MIN_IDEA_LENGTH = 10;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const asText = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

/** يطبّع الطلب ويتحقق منه؛ يُستخدم في المتصفح وفي الدالة الخادمية معًا. */
export function parseInquiry(
  input: unknown,
  knownServiceIds: readonly string[],
): ParsedInquiry {
  if (!isRecord(input)) return { ok: false, errors: { name: "required" } };

  const errors: Partial<Record<InquiryField, ValidationCode>> = {};

  const name = asText(input.name);
  const contact = asText(input.contact);
  const idea = asText(input.idea);
  const locale: Locale = input.locale === "en" ? "en" : "ar";
  const serviceIds = Array.isArray(input.serviceIds)
    ? input.serviceIds.filter((id): id is string => typeof id === "string")
    : [];

  if (!name) errors.name = "required";

  if (!contact) errors.contact = "required";
  else if (
    !WHATSAPP_NUMBER.test(contact) &&
    !TELEGRAM_HANDLE.test(contact) &&
    !EMAIL_ADDRESS.test(contact)
  ) {
    errors.contact = "invalid";
  }

  if (!idea) errors.idea = "required";
  else if (idea.length < MIN_IDEA_LENGTH) errors.idea = "invalid";

  if (serviceIds.length === 0) errors.serviceIds = "no-service";
  else if (serviceIds.some((id) => !knownServiceIds.includes(id))) {
    errors.serviceIds = "invalid";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const extras: InquiryExtras = {};

  const email = asText(input.email);
  const phone = asText(input.phone);
  const budgetId = asText(input.budgetId);
  const timelineId = asText(input.timelineId);
  const interestIds = Array.isArray(input.interestIds)
    ? input.interestIds
        .filter((id): id is string => typeof id === "string")
        .map((id) => id.trim())
        .filter(Boolean)
    : [];

  if (email) extras.email = email;
  if (phone) extras.phone = phone;
  if (budgetId) extras.budgetId = budgetId;
  if (timelineId) extras.timelineId = timelineId;
  if (interestIds.length > 0) extras.interestIds = interestIds;

  return {
    ok: true,
    errors,
    value: { name, contact, idea, serviceIds, locale, ...extras },
  };
}

const MESSAGE_CODES: Record<ValidationCode, keyof ContactFormCopy> = {
  required: "required",
  invalid: "invalid",
  "no-service": "selectService",
};

/** يحوّل نتيجة التحقق إلى رسائل واجهة باللغة الحالية. */
export function validateInquiry(
  values: InquiryValues,
  copy: ContactFormCopy,
  knownServiceIds: readonly string[],
): InquiryErrors {
  const parsed = parseInquiry({ ...values, locale: "ar" }, knownServiceIds);
  const errors: InquiryErrors = {};

  for (const [field, code] of Object.entries(parsed.errors)) {
    errors[field as InquiryField] = copy[MESSAGE_CODES[code]];
  }

  return errors;
}

export function toInquiryPayload(
  values: InquiryValues,
  locale: Locale,
): InquiryPayload {
  return {
    name: values.name.trim(),
    contact: values.contact.trim(),
    idea: values.idea.trim(),
    serviceIds: values.serviceIds,
    locale,
  };
}
