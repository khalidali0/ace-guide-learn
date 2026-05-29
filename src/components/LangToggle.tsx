import { useApp } from "../AppContext";

export default function LangToggle() {
  const { lang, setLang } = useApp();
  return (
    <button
      onClick={() => setLang(lang === "ar" ? "en" : "ar")}
      style={{
        background: "var(--bg-glass)",
        border: "1px solid var(--border-purple)",
        borderRadius: "var(--radius-full)",
        color: "var(--text-primary)",
        fontSize: 12,
        fontWeight: 600,
        padding: "4px 12px",
        cursor: "pointer",
        fontFamily: "var(--font-body)",
        transition: "var(--transition)",
        letterSpacing: 0.5,
      }}
    >
      {lang === "ar" ? "EN" : "عربي"}
    </button>
  );
}
