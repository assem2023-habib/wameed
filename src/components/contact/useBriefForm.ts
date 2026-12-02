import { useState, type FormEvent } from "react";

import type {
  ContactPageCopy,
  Locale,
  SystemOption,
} from "../../content/types";

export interface BriefValues {
  name: string;
  email: string;
  phone: string;
  idea: string;
  serviceIds: string[];
  budgetId: string;
  timelineId: string;
  interestIds: string[];
}

export type BriefField = "name" | "email" | "phone" | "idea" | "serviceIds";

export type BriefStatus = "idle" | "sending" | "success" | "error";

export type CopyStatus = "idle" | "copied" | "failed";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s-]{7,20}$/;

export function useBriefForm({
  copy,
  locale,
  systems,
  initialServiceId,
}: {
  copy: ContactPageCopy;
  locale: Locale;
  systems: SystemOption[];
  initialServiceId?: string;
}) {
  const [values, setValues] = useState<BriefValues>({
    name: "",
    email: "",
    phone: "",
    idea: "",
    serviceIds: initialServiceId ? [initialServiceId] : [],
    budgetId: "",
    timelineId: "",
    interestIds: [],
  });
  const [errors, setErrors] = useState<Partial<Record<BriefField, string>>>({});
  const [status, setStatus] = useState<BriefStatus>("idle");
  const [failure, setFailure] = useState("");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  const clearError = (field: BriefField) => {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setCopyStatus("idle");
    setStatus("idle");
  };

  const update = (field: "name" | "email" | "phone" | "idea", value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    clearError(field);
  };

  const toggleIn = (field: "serviceIds" | "interestIds", id: string) => {
    setValues((current) => {
      const active = current[field].includes(id);
      return {
        ...current,
        [field]: active
          ? current[field].filter((entry) => entry !== id)
          : [...current[field], id],
      };
    });

    if (field === "serviceIds") clearError("serviceIds");
    else {
      setCopyStatus("idle");
      setStatus("idle");
    }
  };

  const selectBudget = (budgetId: string) => {
    setValues((current) => ({ ...current, budgetId }));
    setCopyStatus("idle");
    setStatus("idle");
  };

  const selectTimeline = (timelineId: string) => {
    setValues((current) => ({ ...current, timelineId }));
    setCopyStatus("idle");
    setStatus("idle");
  };

  const validate = (current: BriefValues) => {
    const found: Partial<Record<BriefField, string>> = {};

    if (!current.name.trim()) found.name = copy.errors.name;
    if (current.idea.trim().length < 10) found.idea = copy.errors.idea;
    if (current.serviceIds.length === 0) found.serviceIds = copy.errors.system;

    const email = current.email.trim();
    const phone = current.phone.trim();

    if (!email && !phone) {
      found.email = copy.errors.contact;
    } else {
      if (email && !EMAIL.test(email)) found.email = copy.errors.email;
      if (phone && !PHONE.test(phone)) found.phone = copy.errors.contact;
    }

    return found;
  };

  const contact = () => values.phone.trim() || values.email.trim();

  const systemLabels = () =>
    values.serviceIds
      .map((id) => systems.find((option) => option.id === id)?.label)
      .filter((label): label is string => Boolean(label));

  const briefLines = () => ({
    name: values.name.trim() || copy.summaryPanel.unset,
    contact:
      [values.email.trim(), values.phone.trim()].filter(Boolean).join(" | ") ||
      copy.summaryPanel.unset,
    systems: systemLabels().join(" + ") || copy.summaryPanel.noSystems,
    budget:
      copy.scale.budgets.find((option) => option.id === values.budgetId)?.label ??
      "",
    timeline:
      copy.scale.timelines.find((option) => option.id === values.timelineId)?.label ??
      "",
    interests:
      values.interestIds
        .map((id) => copy.brief.interests.find((option) => option.id === id)?.label)
        .filter((label): label is string => Boolean(label))
        .join("، ") || copy.summaryPanel.noInterests,
    idea: values.idea.trim() || copy.summaryPanel.waiting,
  });

  const briefText = () => {
    const lines = briefLines();
    return [
      copy.summaryPanel.heading,
      `${copy.summaryPanel.name} ${lines.name}`,
      `${copy.summaryPanel.contact} ${lines.contact}`,
      `${copy.summaryPanel.systems} ${lines.systems}`,
      `${copy.summaryPanel.budget} ${lines.budget || copy.summaryPanel.unset}`,
      `${copy.summaryPanel.timeline} ${lines.timeline || copy.summaryPanel.unset}`,
      `${copy.summaryPanel.interests} ${lines.interests}`,
      `${copy.summaryPanel.idea} ${lines.idea}`,
    ].join("\n");
  };

  const copyBrief = async () => {
    const text = briefText();

    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("copied");
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();

      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }

      area.remove();
      setCopyStatus(ok ? "copied" : "failed");
    }

    window.setTimeout(() => setCopyStatus("idle"), 5000);
  };

  const focusFirstError = (found: Partial<Record<BriefField, string>>) => {
    const first = Object.keys(found)[0];
    if (!first) return;
    document.getElementById(`brief-${first}`)?.focus();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("idle");
      setFailure("");
      focusFirstError(found);
      return;
    }

    setStatus("sending");
    setFailure("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          contact: contact(),
          idea: values.idea.trim(),
          serviceIds: values.serviceIds,
          locale,
          email: values.email.trim() || undefined,
          phone: values.phone.trim() || undefined,
          budgetId: values.budgetId || undefined,
          timelineId: values.timelineId || undefined,
          interestIds: values.interestIds,
        }),
      });

      if (response.ok) {
        setStatus("success");
        return;
      }

      setStatus("error");
      setFailure(
        response.status === 429
          ? copy.errors.rateLimited
          : response.status === 400
            ? copy.errors.invalid
            : copy.errors.error,
      );
    } catch {
      setStatus("error");
      setFailure(copy.errors.error);
    }
  };

  return {
    values,
    errors,
    status,
    failure,
    copyStatus,
    update,
    toggleSystem: (id: string) => toggleIn("serviceIds", id),
    toggleInterest: (id: string) => toggleIn("interestIds", id),
    selectBudget,
    selectTimeline,
    copyBrief,
    briefLines,
    onSubmit,
  };
}
