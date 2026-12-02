import { useState, type FormEvent } from "react";

import type { InquiryField, InquiryValues } from "../../content/inquiry";
import { toInquiryPayload, validateInquiry } from "../../content/inquiry";
import type { ContactFormCopy, Locale, Service } from "../../content/types";

export type InquiryStatus = "idle" | "sending" | "success" | "error";

export function useInquiryForm({
  copy,
  services,
  locale,
}: {
  copy: ContactFormCopy;
  services: Service[];
  locale: Locale;
}) {
  const [values, setValues] = useState<InquiryValues>({
    name: "",
    contact: "",
    idea: "",
    serviceIds: [services[0]?.id ?? ""],
  });
  const [errors, setErrors] = useState<Partial<Record<InquiryField, string>>>({});
  const [status, setStatus] = useState<InquiryStatus>("idle");
  const [failure, setFailure] = useState("");

  const update = (field: "name" | "contact" | "idea", value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const toggleService = (id: string) =>
    setValues((current) => ({
      ...current,
      serviceIds: current.serviceIds.includes(id)
        ? current.serviceIds.filter((entry) => entry !== id)
        : [...current.serviceIds, id],
    }));

  const focusFirstError = (found: Partial<Record<InquiryField, string>>) => {
    const first = Object.keys(found)[0];
    if (!first) return;
    const target =
      first === "serviceIds"
        ? document.getElementById(`inquiry-service-${services[0]?.id}`)
        : document.getElementById(`inquiry-${first}`);
    target?.focus();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validateInquiry(
      values,
      copy,
      services.map((service) => service.id),
    );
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
        body: JSON.stringify(toInquiryPayload(values, locale)),
      });

      if (response.ok) {
        setStatus("success");
        setValues({ name: "", contact: "", idea: "", serviceIds: [] });
        return;
      }

      setStatus("error");
      setFailure(
        response.status === 429
          ? copy.rateLimited
          : response.status === 400
            ? copy.invalid
            : copy.error,
      );
    } catch {
      setStatus("error");
      setFailure(copy.error);
    }
  };

  return { values, errors, status, failure, update, toggleService, onSubmit };
}
