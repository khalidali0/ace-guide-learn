import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "../components/Starfield";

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
        background: "linear-gradient(160deg,#0d0226 0%,#1a0840 40%,#0a0118 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      <Starfield count={200} />

      {/* light beam */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(40deg,transparent 25%,rgba(168,85,247,0.18) 48%,transparent 65%)",
        pointerEvents: "none",
        animation: "beamMove 4s ease-in-out infinite alternate",
      }} />

      {/* planet silhouettes */}
      <div style={{
        position: "absolute",
        bottom: -60,
        left: -60,
        width: 220,
        height: 220,
        borderRadius: "50%",
        background: "radial-gradient(circle at 40% 40%,#1e3a8a 0%,#0d1b4d 60%,transparent 100%)",
        filter: "blur(2px)",
        opacity: 0.7,
      }} />
      <div style={{
        position: "absolute",
        top: 40,
        right: -40,
        width: 130,
        height: 130,
        borderRadius: "50%",
        background: "radial-gradient(circle at 40% 40%,#7c1d1d 0%,#3b0a0a 60%,transparent 100%)",
        filter: "blur(1px)",
        opacity: 0.5,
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
          border: "2px solid rgba(168,85,247,0.6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 24px",
          background: "radial-gradient(circle,rgba(168,85,247,0.15) 0%,transparent 70%)",
          boxShadow: "0 0 40px rgba(168,85,247,0.3)",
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
          textShadow: "0 0 30px rgba(168,85,247,0.5)",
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
        }}>
          SSG
        </p>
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
