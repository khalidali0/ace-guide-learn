import { useApp } from "../AppContext";

export default function LangToggle() {
  const { lang, setLang } = useApp();
  return (
    <button
      onClick={() => setLang(lang === "ar" ? "en" : "ar")}
      style={{
        background: "var(--gradient-btn)",
        border: "none",
        borderRadius: "var(--radius-full)",
        color: "#ffffff",
        fontSize: 12,
        fontWeight: 700,
        padding: "5px 14px",
        cursor: "pointer",
        fontFamily: "var(--font-body)",
        transition: "var(--transition)",
        letterSpacing: 0.5,
        boxShadow: "var(--shadow-btn)",
      }}
    >
      {lang === "ar" ? "EN" : "عربي"}
    </button>
  );
}
