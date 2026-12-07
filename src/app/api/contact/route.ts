import { isIP } from "node:net";
import {
  attachmentLimitMessage,
  contactFieldLimits,
  contactProjectTypes,
  contactUnavailableMessage,
  maxAttachmentBytes
} from "@/lib/contact";

export const runtime = "nodejs";

const maxRequestBytes = maxAttachmentBytes + 128 * 1024;
const rateWindowMs = 10 * 60 * 1000;
const maxEntries = 4_096;
const maxAttempts = 5;
const rateLimits = new Map<string, { count: number; expiresAt: number }>();
const emailPattern = /^[^\s@,;<>"\\]+@[^\s@,;<>"\\]+\.[^\s@,;<>"\\]+$/;
const submissionIdPattern = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i;

function failure(error: string, status: number, headers?: HeadersInit) {
  return Response.json({ error }, { status, headers });
}

function readText(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function consumeAttempt(request: Request) {
  const forwardedIp = request.headers.get("x-vercel-forwarded-for")?.trim() ?? "";
  const client = process.env.VERCEL === "1" && isIP(forwardedIp) ? forwardedIp : "local";
  const now = Date.now();
  const existing = rateLimits.get(client);

  if (existing && existing.expiresAt > now) {
    if (existing.count >= maxAttempts) return Math.ceil((existing.expiresAt - now) / 1000);
    existing.count += 1;
    return 0;
  }

  if (!existing && rateLimits.size >= maxEntries) {
    for (const [ip, entry] of rateLimits) {
      if (entry.expiresAt <= now) rateLimits.delete(ip);
    }
    if (rateLimits.size >= maxEntries) return rateWindowMs / 1000;
  }

  rateLimits.set(client, { count: 1, expiresAt: now + rateWindowMs });
  return 0;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  const host = request.headers.get("host") ?? requestUrl.host;
  const protocol = request.headers.get("x-forwarded-proto") ?? requestUrl.protocol.slice(0, -1);
  if (origin && origin !== `${protocol}://${host}`) {
    return failure("L’origine de cette demande n’est pas autorisée.", 403);
  }

  const contentType = request.headers.get("content-type");
  if (!request.body || !contentType || !/^multipart\/form-data(?:;|$)/i.test(contentType)) {
    return failure("Le format de la demande est invalide.", 400);
  }
  if (Number(request.headers.get("content-length")) > maxRequestBytes) {
    return failure(attachmentLimitMessage, 413);
  }

  let data: FormData;
  let bytesRead = 0;
  const limitedBody = request.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      bytesRead += chunk.byteLength;
      if (bytesRead > maxRequestBytes) {
        controller.error(new Error("Contact request body too large"));
        return;
      }
      controller.enqueue(chunk);
    }
  }));
  try {
    data = await new Response(limitedBody, { headers: { "content-type": contentType } }).formData();
  } catch {
    if (bytesRead > maxRequestBytes) return failure(attachmentLimitMessage, 413);
    return failure("Le format de la demande est invalide.", 400);
  }

  const website = data.get("website");
  if (website !== null && website !== "") {
    return failure("La demande est invalide.", 400);
  }

  const fields = {
    firstName: readText(data, "firstName"),
    lastName: readText(data, "lastName"),
    company: readText(data, "company"),
    email: readText(data, "email"),
    phone: readText(data, "phone"),
    message: readText(data, "message")
  };
  const { firstName, lastName, company, email, phone, message } = fields;
  const projectType = readText(data, "projectType");
  if (!firstName || !lastName || !company || !message || !emailPattern.test(email)
    || !contactProjectTypes.includes(projectType) || data.get("privacy") !== "on") {
    return failure("Vérifiez les champs obligatoires, l’adresse e-mail et la case de consentement.", 400);
  }
  for (const name of Object.keys(contactFieldLimits) as (keyof typeof contactFieldLimits)[]) {
    if (fields[name].length > contactFieldLimits[name]) {
      return failure("Un champ dépasse la longueur autorisée.", 400);
    }
  }

  const submissionId = data.get("submissionId");
  if (submissionId !== null && (typeof submissionId !== "string" || !submissionIdPattern.test(submissionId))) {
    return failure("La demande est invalide.", 400);
  }

  const files: File[] = [];
  let attachmentBytes = 0;
  for (const entry of data.getAll("attachment")) {
    if (entry === "") continue;
    if (typeof entry === "string") return failure("Une pièce jointe est invalide.", 400);
    if (!entry.name && entry.size === 0) continue;
    attachmentBytes += entry.size;
    if (attachmentBytes > maxAttachmentBytes) return failure(attachmentLimitMessage, 413);
    if (!entry.name || entry.name.length > 255 || /[\r\n]/.test(entry.name)) {
      return failure("Le nom d’une pièce jointe est invalide.", 400);
    }
    files.push(entry);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_EMAIL_FROM?.trim();
  const to = process.env.CONTACT_EMAIL_TO?.trim();
  if (!apiKey || !from || !to || !emailPattern.test(to)) {
    console.error("[contact] Configuration Resend manquante ou invalide");
    return failure(contactUnavailableMessage, 503);
  }

  const retryAfter = consumeAttempt(request);
  if (retryAfter) {
    return failure("Trop de tentatives. Patientez quelques minutes ou contactez-nous directement par e-mail.", 429, {
      "Retry-After": String(retryAfter)
    });
  }

  try {
    const attachments = await Promise.all(files.map(async (file) => ({
      filename: file.name.replace(/[\\/]/g, "_"),
      content: Buffer.from(await file.arrayBuffer()).toString("base64")
    })));
    const headers = new Headers({ Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" });
    if (submissionId) headers.set("Idempotency-Key", `contact/${submissionId}`);
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "Nouvelle demande de contact ou de devis — BT IDF",
        text: [
          `Prénom : ${firstName}`,
          `Nom : ${lastName}`,
          `Entreprise : ${company}`,
          `E-mail : ${email}`,
          `Téléphone : ${phone || "Non renseigné"}`,
          `Type de projet : ${projectType}`,
          "Consentement à l’utilisation des informations pour répondre : accepté",
          "",
          "Message",
          message
        ].join("\n"),
        attachments
      })
    });
    if (response.ok) {
      const result = await response.json() as { id?: unknown };
      if (typeof result.id === "string" && result.id) return Response.json({ ok: true });
    }
    console.error("[contact] Envoi non confirmé par Resend", response.status);
  } catch {
    console.error("[contact] Impossible de confirmer l’envoi auprès de Resend");
  }

  return failure(contactUnavailableMessage, 502);
}
