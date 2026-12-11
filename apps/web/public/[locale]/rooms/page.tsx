import Link from "next/link";
import { getTranslations } from "next-intl/server";
import LanguageSwitcher from "../LanguageSwitcher";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getRooms() {
  try {
    const res = await fetch("https://api-production-83809537.up.railway.app/rooms", {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch rooms");
    return res.json();
  } catch (error) {
    console.error("Error fetching rooms:", error);
    return [];
  }
}

export default async function RoomsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const rooms = await getRooms();
  const t = await getTranslations("Rooms");

  const typeLabels: Record<string, string> = {
    SUITE: t("suite"),
    DORTOIR: t("dortoir"),
    CHAMBRE: t("chambre"),
  };

  return (
    <main style={{ padding: "40px", fontFamily: "system-ui, sans-serif" }}>
      <LanguageSwitcher />

      <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
        {t("title")}
      </h1>

      <Link
        href={`/${locale}`}
        style={{
          display: "inline-block",
          marginBottom: "30px",
          color: "#059669",
          textDecoration: "none",
        }}
      >
        ← {t("back")}
      </Link>

      {rooms.length === 0 ? (
        <p>{t("noRooms")}</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "30px",
          }}
        >
          {rooms.map((room: any) => {
            const name = room.name[locale] || room.name.fr;
            const description =
              room.description[locale] || room.description.fr;
            const typeLabel = typeLabels[room.type] || room.type;

            return (
              <div
                key={room.id}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  padding: "20px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "4px 8px",
                    backgroundColor: "#059669",
                    color: "white",
                    borderRadius: "4px",
                    fontSize: "0.8rem",
                    marginBottom: "10px",
                  }}
                >
                  {typeLabel}
                </span>

                <h2 style={{ fontSize: "1.5rem", margin: "10px 0" }}>
                  {name}
                </h2>

                <p style={{ color: "#6b7280", marginBottom: "15px" }}>
                  {description}
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "20px",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                      {room.basePrice} MAD
                    </div>
                    <div style={{ fontSize: "0.9rem", color: "#6b7280" }}>
                      {t("perNight")} · {room.maxCapacity} {t("persons")}
                    </div>
                  </div>

                  <button
                    style={{
                      padding: "10px 20px",
                      backgroundColor: "#059669",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "1rem",
                    }}
                  >
                    {t("book")}
                  </button>
                </div>

                {room.type === "DORTOIR" && (
                  <div style={{ marginTop: "10px", fontSize: "0.9rem" }}>
                    <strong>10 {t("beds")}</strong>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
