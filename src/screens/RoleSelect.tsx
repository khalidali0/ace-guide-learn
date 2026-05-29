import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext";
import { tr } from "../data/i18n";
import LangToggle from "../components/LangToggle";

const ROLES = [
  { id: "visitor", emoji: "🧑‍🚀", labelKey: "visitor", descKey: "visitorDesc", active: true },
  { id: "student", emoji: "📚", labelKey: "student", descKey: "studentDesc", active: false },
  { id: "researcher", emoji: "🔭", labelKey: "researcher", descKey: "researcherDesc", active: false },
] as const;

export default function RoleSelect() {
  const navigate = useNavigate();
  const { lang, setRole } = useApp();

  function choose(id: (typeof ROLES)[number]["id"]) {
    if (id !== "visitor") return;
    setRole("visitor");
    navigate("/home");
  }

  return (
    <div className="screen-enter" style={{
      width: "100%",
      height: "100%",
      background: "var(--gradient-bg)",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* decorative blobs */}
      <div style={{
        position: "absolute",
        top: -60,
        right: -60,
        width: 220,
        height: 220,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: -80,
        left: -80,
        width: 280,
        height: 280,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(248,87,166,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ position: "absolute", top: 16, left: 16, zIndex: 10 }}>
        <LangToggle />
      </div>

      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 20px",
        gap: 24,
        zIndex: 2,
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)",
            border: "1.5px solid var(--border-purple)",
            boxShadow: "var(--shadow-card)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
            fontSize: 28,
          }}>
            🚀
          </div>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: 22,
            fontWeight: 900,
            color: "var(--text-primary)",
            marginBottom: 8,
          }}>
            {tr("selectRole", lang)}
          </h2>
          <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>
            {lang === "ar" ? "اختر دورك للمتابعة" : "Choose your role to continue"}
          </p>
        </div>

        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
          {ROLES.map((role) => (
            <button
              key={role.id}
              onClick={() => choose(role.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 20px",
                borderRadius: "var(--radius-md)",
                background: role.active
                  ? "var(--gradient-card)"
                  : "var(--bg-card)",
                border: `1.5px solid ${role.active ? "var(--border-purple)" : "var(--border-subtle)"}`,
                color: role.active ? "var(--text-primary)" : "var(--text-muted)",
                cursor: role.active ? "pointer" : "not-allowed",
                textAlign: "right",
                transition: "var(--transition)",
                fontFamily: "var(--font-body)",
                boxShadow: role.active ? "var(--shadow-card)" : "none",
                width: "100%",
                opacity: role.active ? 1 : 0.55,
              }}
            >
              <span style={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                background: role.active
                  ? "var(--gradient-btn)"
                  : "rgba(0,0,0,0.04)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                flexShrink: 0,
                boxShadow: role.active ? "var(--shadow-btn)" : "none",
              }}>
                {role.emoji}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 16, color: role.active ? "var(--text-primary)" : "var(--text-muted)" }}>
                  {tr(role.labelKey, lang)}
                </div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                  {tr(role.descKey, lang)}
                </div>
              </div>
              {role.active && (
                <span style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "var(--gradient-btn)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: 14,
                  flexShrink: 0,
                }}>
                  ←
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
