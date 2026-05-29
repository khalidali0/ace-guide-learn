import { useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../AppContext";
import { tr } from "../data/i18n";

const ITEMS = [
  { path: "/home", icon: "🏠", key: "navHome" },
  { path: "/simulation/earth", icon: "🪐", key: "navSim" },
  { path: "/chat", icon: "🤖", key: "navChat" },
  { path: "/home?tab=events", icon: "🎓", key: "navEducation" },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useApp();

  return (
    <div style={{
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: "var(--nav-h)",
      background: "rgba(255,255,255,0.96)",
      backdropFilter: "blur(20px)",
      borderTop: "1px solid var(--border-subtle)",
      boxShadow: "0 -2px 16px rgba(124,58,237,0.06)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-around",
      padding: "0 8px 8px",
      zIndex: 50,
    }}>
      {ITEMS.map((item) => {
        const active = location.pathname === item.path.split("?")[0];
        return (
          <button
            key={item.key}
            onClick={() => navigate(item.path)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              background: "none",
              border: "none",
              color: active ? "var(--accent-purple)" : "var(--text-muted)",
              cursor: "pointer",
              padding: "6px 12px",
              borderRadius: "var(--radius-sm)",
              transition: "var(--transition)",
              fontFamily: "var(--font-body)",
            }}
          >
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <span style={{ fontSize: 10, fontWeight: active ? 600 : 400 }}>
              {tr(item.key, lang)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
