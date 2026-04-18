"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const [busy, setBusy] = useState(false);
  const label = locale === "ru" ? "Переключение языка" : "Language switcher";

  async function setLocale(nextLocale: Locale) {
    if (nextLocale === locale) {
      return;
    }

    setBusy(true);
    try {
      await fetch("/api/preferences/locale", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ locale: nextLocale })
      });
      window.location.reload();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="language-switcher" aria-label={label}>
      <button
        className={locale === "en" ? "active" : ""}
        disabled={busy}
        onClick={() => setLocale("en")}
        type="button"
      >
        EN
      </button>
      <button
        className={locale === "ru" ? "active" : ""}
        disabled={busy}
        onClick={() => setLocale("ru")}
        type="button"
      >
        RU
      </button>
    </div>
  );
}
