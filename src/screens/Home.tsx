import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext";
import { tr } from "../data/i18n";
import BottomNav from "../components/BottomNav";
import LangToggle from "../components/LangToggle";
import { EVENTS, BULLETINS, LEARN_ITEMS } from "../data/events";

type Tab = "learn" | "events" | "bulletins";

export default function Home() {
  const { lang } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("events");
  const [search, setSearch] = useState("");

  const tabs: { id: Tab; label: string }[] = [
    { id: "learn", label: tr("tabLearn", lang) },
    { id: "events", label: tr("tabEvents", lang) },
    { id: "bulletins", label: tr("tabBulletins", lang) },
  ];

  const filteredEvents = EVENTS.filter((e) => {
    const q = search.toLowerCase();
    return (
      (lang === "ar" ? e.titleAr : e.titleEn).toLowerCase().includes(q) ||
      (lang === "ar" ? e.locationAr : e.locationEn).toLowerCase().includes(q)
    );
  });

  const filteredBulletins = BULLETINS.filter((b) => {
    const q = search.toLowerCase();
    return (lang === "ar" ? b.titleAr : b.titleEn).toLowerCase().includes(q);
  });

  const filteredLearn = LEARN_ITEMS.filter((l) => {
    const q = search.toLowerCase();
    return (lang === "ar" ? l.titleAr : l.titleEn).toLowerCase().includes(q);
  });

  return (
    <div className="screen-enter" style={{
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      background: "var(--bg-deep)",
      position: "relative",
    }}>
      {/* header */}
      <div style={{
        padding: "12px 20px 10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "var(--bg-page)",
        borderBottom: "1px solid var(--border-subtle)",
        boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)",
            border: "1.5px solid var(--border-purple)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
          }}>
            🧑‍🚀
          </div>
          <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 500 }}>
            {tr("visitor_badge", lang)}
          </span>
        </div>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: 16,
          fontWeight: 900,
          color: "var(--text-primary)",
          textAlign: "center",
        }}>
          {tr("homeTitle", lang)}
        </h1>
        <LangToggle />
      </div>

      {/* scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: "var(--nav-h)" }}>
        {/* hero card */}
        <div style={{ padding: "16px 16px 0" }}>
          <div style={{
            background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 60%, #f857a6 100%)",
            borderRadius: "var(--radius-lg)",
            padding: "20px",
            boxShadow: "0 8px 32px rgba(124,58,237,0.25)",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute",
              top: -30,
              left: -30,
              width: 160,
              height: 160,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <p style={{ fontSize: 24, marginBottom: 8 }}>🇸🇦 🚀</p>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: 20,
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 6,
              }}>
                {tr("heroCard", lang)}
              </h2>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginBottom: 14, lineHeight: 1.6 }}>
                {tr("heroDesc", lang)}
              </p>
              <button
                onClick={() => navigate("/simulation/earth")}
                style={{
                  background: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(8px)",
                  border: "1.5px solid rgba(255,255,255,0.4)",
                  borderRadius: "var(--radius-full)",
                  color: "#fff",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: 13,
                  padding: "8px 20px",
                  cursor: "pointer",
                }}
              >
                {tr("fromHere", lang)} ←
              </button>
            </div>
          </div>
        </div>

        {/* search */}
        <div style={{ padding: "14px 16px 8px" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "var(--bg-page)",
            border: "1.5px solid var(--border-subtle)",
            borderRadius: "var(--radius-full)",
            padding: "10px 18px",
            boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
          }}>
            <span style={{ color: "var(--text-muted)", fontSize: 15 }}>🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tr("searchPlaceholder", lang)}
              style={{
                flex: 1,
                background: "none",
                border: "none",
                outline: "none",
                color: "var(--text-primary)",
                fontFamily: "var(--font-body)",
                fontSize: 14,
                direction: lang === "ar" ? "rtl" : "ltr",
              }}
            />
          </div>
        </div>

        {/* tabs as pills */}
        <div style={{
          display: "flex",
          gap: 8,
          padding: "0 16px 12px",
        }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1,
                padding: "8px 4px",
                background: tab === t.id ? "var(--gradient-btn)" : "var(--bg-page)",
                border: `1.5px solid ${tab === t.id ? "transparent" : "var(--border-subtle)"}`,
                borderRadius: "var(--radius-full)",
                color: tab === t.id ? "#fff" : "var(--text-muted)",
                fontFamily: "var(--font-body)",
                fontWeight: tab === t.id ? 700 : 400,
                fontSize: 12,
                cursor: "pointer",
                transition: "var(--transition)",
                boxShadow: tab === t.id ? "var(--shadow-btn)" : "0 1px 4px rgba(0,0,0,0.04)",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* tab content */}
        <div style={{ padding: "4px 16px 14px" }}>
          {tab === "events" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {filteredEvents.map((ev) => (
                <div key={ev.id} style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-md)",
                  padding: 14,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  boxShadow: "var(--shadow-card)",
                  transition: "var(--transition)",
                }}>
                  <span style={{
                    background: "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)",
                    border: "1px solid var(--border-purple)",
                    borderRadius: "var(--radius-full)",
                    fontSize: 10,
                    fontWeight: 600,
                    color: "var(--accent-purple)",
                    padding: "2px 8px",
                    width: "fit-content",
                  }}>
                    {ev.tag}
                  </span>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.4 }}>
                    {lang === "ar" ? ev.titleAr : ev.titleEn}
                  </p>
                  <p style={{ fontSize: 11, color: "var(--text-muted)" }}>
                    📍 {lang === "ar" ? ev.locationAr : ev.locationEn}
                  </p>
                  <p style={{ fontSize: 10, color: "var(--text-muted)" }}>📅 {ev.date}</p>
                  <a
                    href={ev.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      marginTop: 4,
                      background: "var(--gradient-btn)",
                      border: "none",
                      borderRadius: "var(--radius-full)",
                      color: "#fff",
                      fontFamily: "var(--font-body)",
                      fontSize: 11,
                      fontWeight: 600,
                      padding: "6px 0",
                      cursor: "pointer",
                      boxShadow: "var(--shadow-btn)",
                      textDecoration: "none",
                      display: "block",
                      textAlign: "center",
                    }}>
                    {tr("register", lang)}
                  </a>
                </div>
              ))}
            </div>
          )}

          {tab === "bulletins" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {filteredBulletins.map((b) => (
                <div key={b.id} style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-md)",
                  padding: 16,
                  boxShadow: "var(--shadow-card)",
                }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", marginBottom: 6 }}>
                    {lang === "ar" ? b.titleAr : b.titleEn}
                  </p>
                  <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 8 }}>
                    {lang === "ar" ? b.summaryAr : b.summaryEn}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                    <p style={{ fontSize: 10, color: "var(--text-muted)" }}>📅 {b.date}</p>
                    <a
                      href={b.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 10, color: "var(--accent-purple)", textDecoration: "none", fontWeight: 600 }}
                    >
                      {lang === "ar" ? "المصدر الرسمي ↗" : "Official Source ↗"}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "learn" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filteredLearn.map((l) => (
                <div key={l.id} style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-md)",
                  padding: 16,
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                  boxShadow: "var(--shadow-card)",
                }}>
                  <span style={{
                    width: 44,
                    height: 44,
                    borderRadius: "var(--radius-sm)",
                    background: "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    flexShrink: 0,
                  }}>
                    {l.icon}
                  </span>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>
                      {lang === "ar" ? l.titleAr : l.titleEn}
                    </p>
                    <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                      {lang === "ar" ? l.descAr : l.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
