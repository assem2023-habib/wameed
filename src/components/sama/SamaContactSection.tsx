import { useState, type FormEvent } from "react";

import type { SamaContent } from "../../content/sama/sama.types";
import { SamaButton } from "./SamaButton";

const LINKEDIN_URL = "https://linkedin.com/in/samaalshomaryb163ab29b";

/** p6: نموذج يفتح البريد، نسخ العنوان، القنوات، التعليم، والعودة للأعلى. */
export function SamaContactSection({
  content,
  onGo,
}: {
  content: SamaContent;
  onGo: (target: number) => void;
}) {
  const { contact } = content;
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [info, setInfo] = useState(contact.form.hint);
  const [copied, setCopied] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const emptyName = !name.trim();
    const emptyMessage = !message.trim();

    setError(false);
    if (emptyName || emptyMessage) {
      requestAnimationFrame(() => setError(true));
      setInfo(contact.form.errorRequired);
      return;
    }

    setInfo(contact.form.hint);
    const subject = encodeURIComponent(
      content.locale === "ar" ? `مشروع جديد من ${name.trim()}` : `New project from ${name.trim()}`,
    );
    window.location.href = `mailto:${content.email}?subject=${subject}&body=${encodeURIComponent(message.trim())}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(content.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="s-page" id="p6">
      <div className="s-orb a" />
      <div className="s-orb b" />
      <div className="s-inner">
        <div className="s-copy">
          <span className="s-eyebrow">{contact.eyebrow}</span>
          <h2>
            {contact.titleLead} <span className="s-accent">{contact.titleAccent}</span>
          </h2>
          <p className="s-about-text">{contact.summary}</p>

          <div className="s-edu">
            {contact.education.map((item) => (
              <div className="s-edu-item" key={item.id}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m2 9 10-5 10 5-10 5z" />
                  <path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" />
                </svg>
                <div>
                  <h3>{item.degree}</h3>
                  <p>
                    {item.institution}
                    <time>{item.period}</time>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="s-visual">
          <form className="s-contact" onSubmit={submit} noValidate>
            <label className={`s-fld${error && !name.trim() ? " err" : ""}`}>
              <span>{contact.form.nameLabel}</span>
              <input
                name="sama-name"
                type="text"
                autoComplete="name"
                placeholder={contact.form.namePlaceholder}
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>

            <label className={`s-fld${error && !message.trim() ? " err" : ""}`}>
              <span>{contact.form.messageLabel}</span>
              <textarea
                name="sama-message"
                rows={4}
                placeholder={contact.form.messagePlaceholder}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </label>

            <SamaButton
              label={contact.form.submit}
              type="submit"
              icon={
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              }
            />

            <p className="s-hint" role="status">
              {info}
            </p>

            <div className="s-reach">
              <button className="s-chipbtn" type="button" onClick={copy} aria-label={contact.channels.email}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="8" y="8" width="12" height="12" rx="2" />
                  <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                </svg>
                <span>{copied ? contact.form.copiedLabel : contact.form.copyLabel}</span>
              </button>

              <a className="s-chipbtn" href={content.cvHref} download="Sama_Alshoumary_CV.pdf">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
                </svg>
                <span>{contact.channels.cv}</span>
              </a>

              <a className="s-chipbtn" href={LINKEDIN_URL} target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 9v10M5 5v.01M10 19v-6a3 3 0 0 1 6 0v6M10 9v10" />
                </svg>
                <span>{contact.channels.linkedin}</span>
              </a>
            </div>
          </form>
        </div>
      </div>

      <button className="s-top" type="button" onClick={() => onGo(0)} aria-label={contact.backToTop}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </button>
    </section>
  );
}
