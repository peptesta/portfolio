"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n";

const EMAIL = "testatocontact@gmail.com";

/** Copia l'email negli appunti e la mostra in un popup sotto al bottone. */
export default function CopyEmail() {
  const t = useT();
  const [popup, setPopup] = useState<{ copied: boolean } | null>(null);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    let copied = true;
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // appunti non disponibili: mostra comunque l'email, senza "copied"
      copied = false;
    }
    window.clearTimeout(timer.current);
    setPopup({ copied });
    timer.current = window.setTimeout(() => setPopup(null), 3000);
  }

  return (
    // su mobile va a capo da solo, così il popup centrato non esce dallo schermo
    <div className="relative flex justify-center max-sm:basis-full">
      <button
        type="button"
        onClick={copy}
        className="cursor-pointer rounded-full bg-white px-5 py-2 font-mono text-[11px] uppercase tracking-widest text-black"
      >
        {t("Contact me")}
      </button>
      <div role="status" className="absolute left-1/2 top-full mt-3 -translate-x-1/2">
        {popup && (
          <div className="flex items-center gap-3 whitespace-nowrap rounded-full border border-line bg-surface px-4 py-2 font-mono text-[11px]">
            <span className="select-all">{EMAIL}</span>
            {popup.copied && (
              <span className="flex items-center gap-1 text-emerald-400">
                <span aria-hidden="true">✓</span>
                {t("Copied")}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
