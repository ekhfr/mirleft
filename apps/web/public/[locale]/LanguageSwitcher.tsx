"use client";

import { useLocale } from "next-intl";

const labels: Record<string, string> = {
  fr: "FR",
  en: "EN",
  es: "ES",
  de: "DE",
};

export default function LanguageSwitcher() {
  const locale = useLocale();

  return (
    <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      {Object.keys(labels).map((loc) => (
        <a
          key={loc}
          href={`/${loc}`}
          style={{
            padding: "8px 16px",
            borderRadius: "4px",
            textDecoration: "none",
            backgroundColor: loc === locale ? "#059669" : "#e5e7eb",
            color: loc === locale ? "white" : "black",
            fontWeight: loc === locale ? "bold" : "normal",
            display: "inline-block",
          }}
        >
          {labels[loc]}
        </a>
      ))}
    </nav>
  );
}