import Link from "next/link";
import { getTranslations } from "next-intl/server";
import LanguageSwitcher from "./LanguageSwitcher";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("Home");

  return (
    <main style={{ padding: "40px", fontFamily: "system-ui, sans-serif" }}>
      <LanguageSwitcher />

      <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
        {t("title")}
      </h1>
      <p style={{ fontSize: "1.25rem", color: "#059669" }}>
        {t("subtitle")}
      </p>

      <p style={{ marginTop: "20px", maxWidth: "600px" }}>{t("intro")}</p>

      <Link
        href={`/${locale}/rooms`}
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "12px 24px",
          backgroundColor: "#059669",
          color: "white",
          borderRadius: "9999px",
          textDecoration: "none",
          fontSize: "1rem",
        }}
      >
        {t("cta")}
      </Link>

      <h2 style={{ fontSize: "1.8rem", marginTop: "40px" }}>
        {t("roomsTitle")}
      </h2>
    </main>
  );
}
