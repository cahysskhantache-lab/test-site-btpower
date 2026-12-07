"use client";

import { Paperclip, Send } from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import {
  attachmentLimitMessage,
  contactFieldLimits,
  contactProjectTypes,
  contactUnavailableMessage,
  maxAttachmentBytes
} from "@/lib/contact";

type SubmissionStatus = { kind: "idle" | "sending" | "success" } | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<SubmissionStatus>({ kind: "idle" });
  const submissionId = useRef<string | null>(null);
  const isSending = status.kind === "sending";

  function onChange() {
    submissionId.current = null;
    if (status.kind === "success") setStatus({ kind: "idle" });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const attachmentBytes = data.getAll("attachment").reduce(
      (total, entry) => total + (typeof entry === "string" ? 0 : entry.size),
      0
    );
    if (attachmentBytes > maxAttachmentBytes) {
      setStatus({ kind: "error", message: attachmentLimitMessage });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      submissionId.current ??= crypto.randomUUID();
      data.set("submissionId", submissionId.current);
      const response = await fetch(form.action, { method: "POST", body: data });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        const message = typeof result?.error === "string" ? result.error : contactUnavailableMessage;
        setStatus({ kind: "error", message });
        return;
      }

      form.reset();
      submissionId.current = null;
      setStatus({ kind: "success" });
    } catch {
      setStatus({ kind: "error", message: contactUnavailableMessage });
    }
  }

  return (
    <form
      className="grid grid-cols-1 gap-5 rounded-lg border border-line bg-white p-5 shadow-sm sm:p-7"
      action="/api/contact"
      method="post"
      encType="multipart/form-data"
      onChange={onChange}
      onSubmit={onSubmit}
    >
      <fieldset className="contents" disabled={isSending}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Prénom" name="firstName" autoComplete="given-name" required />
          <Field label="Nom" name="lastName" autoComplete="family-name" required />
        </div>
        <Field label="Entreprise" name="company" autoComplete="organization" required />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email" name="email" type="email" autoComplete="email" required />
          <Field label="Téléphone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <label className="grid gap-2 text-sm font-semibold text-deepblue">
          Type de projet
          <select
            name="projectType"
            className="focus-ring min-h-12 rounded-md border border-line bg-white px-4 text-base text-ink"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Sélectionner
            </option>
            {contactProjectTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-deepblue">
          Message
          <textarea
            name="message"
            rows={6}
            className="focus-ring rounded-md border border-line px-4 py-3 text-base leading-7 text-ink"
            placeholder="Décrivez votre besoin, le contexte du projet ou les documents disponibles."
            maxLength={contactFieldLimits.message}
            required
          />
        </label>
        <label className="focus-within:ring-2 focus-within:ring-electric grid cursor-pointer gap-3 rounded-lg border border-dashed border-electric/40 bg-electric/5 p-5 text-deepblue">
          <span className="flex items-center gap-3 font-semibold">
            <Paperclip aria-hidden="true" className="h-5 w-5 text-electric" />
            Ajouter des pièces jointes
          </span>
          <span className="text-sm leading-6 text-muted">Plans, schémas, CCTP ou photos. 3 Mo au total.</span>
          <input className="min-w-0 w-full text-sm text-muted file:mr-4 file:rounded-md file:border-0 file:bg-deepblue file:px-4 file:py-2 file:font-semibold file:text-white" type="file" name="attachment" multiple />
        </label>
        <label className="flex gap-3 text-sm leading-6 text-muted">
          <input className="mt-1 h-4 w-4 rounded border-line text-electric" type="checkbox" name="privacy" required />
          <span>
            J'accepte que mes informations soient utilisées pour répondre à ma demande, conformément à la politique de confidentialité.
          </span>
        </label>
        <div hidden>
          <label>
            Site web
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </fieldset>
      <button
        type="submit"
        disabled={isSending}
        className="focus-ring inline-flex min-h-12 items-center justify-center rounded-md bg-electric px-6 py-3 font-bold text-white transition hover:bg-deepblue disabled:cursor-wait disabled:opacity-70"
      >
        {isSending ? "Envoi en cours…" : "Envoyer la demande"}
        <Send aria-hidden="true" className="ml-2 h-5 w-5" />
      </button>
      <p
        role="status"
        aria-atomic="true"
        className={status.kind === "success" ? "rounded-md border border-signal/25 bg-signal/10 px-4 py-3 text-sm font-semibold text-deepblue" : "sr-only"}
      >
        {isSending && "Envoi en cours…"}
        {status.kind === "success" && "Votre demande a bien été envoyée."}
      </p>
      {status.kind === "error" && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          {status.message}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required = false
}: {
  label: string;
  name: Exclude<keyof typeof contactFieldLimits, "message">;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-deepblue">
      {label}
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={contactFieldLimits[name]}
        required={required}
        className="focus-ring min-h-12 rounded-md border border-line px-4 text-base text-ink"
      />
    </label>
  );
}
