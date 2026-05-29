import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext";
import { tr } from "../data/i18n";
import Starfield from "../components/Starfield";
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
      <Starfield count={120} />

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
          <p style={{ fontSize: 28, marginBottom: 12 }}>🚀</p>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: 22,
            fontWeight: 900,
            color: "var(--text-primary)",
            marginBottom: 8,
          }}>
            {tr("selectRole", lang)}
          </h2>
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
                background: role.active ? "var(--gradient-card)" : "var(--bg-card)",
                border: `1.5px solid ${role.active ? "var(--accent-purple)" : "var(--border-subtle)"}`,
                color: role.active ? "var(--text-primary)" : "var(--text-muted)",
                cursor: role.active ? "pointer" : "not-allowed",
                textAlign: "right",
                transition: "var(--transition)",
                fontFamily: "var(--font-body)",
                boxShadow: role.active ? "var(--shadow-glow)" : "none",
                width: "100%",
              }}
            >
              <span style={{ fontSize: 28, flexShrink: 0 }}>{role.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 16 }}>{tr(role.labelKey, lang)}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                  {tr(role.descKey, lang)}
                </div>
              </div>
              {role.active && (
                <span style={{ color: "var(--accent-purple)", fontSize: 18 }}>←</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
