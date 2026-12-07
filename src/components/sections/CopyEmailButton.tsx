"use client";

import { Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Adresse copiée.");
    } catch {
      setMessage("Sélectionnez l’adresse ci-dessus pour la copier.");
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={copyEmail}
        className="focus-ring mt-2 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-white/85 hover:text-electric"
      >
        <Copy aria-hidden="true" className="h-4 w-4" />
        Copier l’adresse e-mail
      </button>
      <p role="status" aria-atomic="true" className={message ? "mt-1 text-sm text-white/85" : "sr-only"}>
        {message}
      </p>
    </div>
  );
}
