import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate("/role"), 2800);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div
      onClick={() => navigate("/role")}
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(160deg, #f8f7ff 0%, #ede9fe 60%, #fdf4ff 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      {/* soft light beam */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(40deg, transparent 25%, rgba(124,58,237,0.08) 48%, transparent 65%)",
        pointerEvents: "none",
        animation: "beamMove 4s ease-in-out infinite alternate",
      }} />

      {/* decorative circles */}
      <div style={{
        position: "absolute",
        bottom: -80,
        left: -80,
        width: 280,
        height: 280,
        borderRadius: "50%",
        background: "radial-gradient(circle at 40% 40%, rgba(124,58,237,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        top: -40,
        right: -60,
        width: 200,
        height: 200,
        borderRadius: "50%",
        background: "radial-gradient(circle at 40% 40%, rgba(248,87,166,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* logo / title */}
      <div style={{
        textAlign: "center",
        zIndex: 2,
        animation: "fadeUp 0.7s ease both",
        padding: "0 32px",
      }}>
        {/* SSG emblem */}
        <div style={{
          width: 90,
          height: 90,
          borderRadius: "50%",
          border: "2px solid rgba(124,58,237,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 24px",
          background: "linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)",
          boxShadow: "0 8px 32px rgba(124,58,237,0.15), 0 0 0 6px rgba(124,58,237,0.06)",
          fontSize: 36,
        }}>
          🚀
        </div>

        <h1 style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: 26,
          color: "var(--text-primary)",
          lineHeight: 1.3,
          marginBottom: 8,
          background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #f857a6 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          الدليل السعودي للفضاء
        </h1>
        <p style={{
          fontFamily: "var(--font-body)",
          fontWeight: 300,
          fontSize: 13,
          color: "var(--text-secondary)",
          letterSpacing: 2,
          marginBottom: 4,
        }}>
          Saudi Space Guide
        </p>
        <p style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 18,
          color: "var(--accent-purple)",
          letterSpacing: 4,
          marginBottom: 28,
        }}>
          SSG
        </p>

        {/* CTA button */}
        <button style={{
          background: "var(--gradient-btn)",
          border: "none",
          borderRadius: "var(--radius-full)",
          color: "#fff",
          fontFamily: "var(--font-body)",
          fontWeight: 600,
          fontSize: 14,
          padding: "12px 32px",
          cursor: "pointer",
          boxShadow: "var(--shadow-btn)",
          letterSpacing: 0.5,
        }}>
          ابدأ الآن
        </button>
      </div>

      {/* tap hint */}
      <p style={{
        position: "absolute",
        bottom: 48,
        color: "var(--text-muted)",
        fontSize: 12,
        zIndex: 2,
        animation: "pulse 2s ease infinite",
      }}>
        اضغط للبدء
      </p>

      <style>{`
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes beamMove {
          from { transform:translateX(-8%) skewX(-5deg); }
          to   { transform:translateX(8%) skewX(5deg); }
        }
        @keyframes pulse {
          0%,100% { opacity:0.4; } 50% { opacity:1; }
        }
      `}</style>
    </div>
  );
}
