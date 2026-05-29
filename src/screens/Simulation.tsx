import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useApp } from "../AppContext";
import { tr } from "../data/i18n";
import { PLANETS } from "../data/planets";
import { fetchPlanetImage, type NasaImage } from "../services/nasa";
import PlanetCanvas from "../components/PlanetCanvas";
import BottomNav from "../components/BottomNav";

const PLANET_SELECTOR = [
  { id: "earth", emoji: "🌍" },
  { id: "mars", emoji: "🔴" },
  { id: "moon", emoji: "🌕" },
  { id: "jupiter", emoji: "🪐" },
];

export default function Simulation() {
  const { planetId = "earth" } = useParams();
  const navigate = useNavigate();
  const { lang } = useApp();
  const [zoom, setZoom] = useState(8.5);
  const [nasaData, setNasaData] = useState<NasaImage | null>(null);
  const [loading, setLoading] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const planet = PLANETS.find((p) => p.id === planetId) ?? PLANETS[0];

  useEffect(() => {
    setLoading(true);
    setNasaData(null);
    fetchPlanetImage(planet.nasaQuery).then((d) => {
      setNasaData(d);
      setLoading(false);
    });
  }, [planet.id, planet.nasaQuery]);

  return (
    <div className="screen-enter" style={{
      width: "100%",
      height: "100%",
      background: "var(--bg-deep)",
      display: "flex",
      flexDirection: "column",
      position: "relative",
    }}>
      {/* header */}
      <div style={{
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
        zIndex: 10,
      }}>
        <button
          onClick={() => navigate("/home")}
          style={{
            background: "var(--bg-glass)",
            border: "1px solid var(--border-purple)",
            borderRadius: "var(--radius-full)",
            color: "var(--text-primary)",
            padding: "6px 14px",
            cursor: "pointer",
            fontFamily: "var(--font-body)",
            fontSize: 13,
          }}
        >
          ←
        </button>
        <h2 style={{
          fontFamily: "var(--font-display)",
          fontSize: 17,
          fontWeight: 900,
          color: "var(--text-primary)",
        }}>
          {lang === "ar" ? planet.nameAr : planet.nameEn}
        </h2>
        <button
          onClick={() => setShowInfo((v) => !v)}
          style={{
            background: showInfo ? "var(--gradient-btn)" : "var(--bg-glass)",
            border: "1px solid var(--border-purple)",
            borderRadius: "var(--radius-full)",
            color: showInfo ? "#fff" : "var(--accent-purple)",
            padding: "6px 14px",
            cursor: "pointer",
            fontFamily: "var(--font-body)",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {tr("planetInfo", lang)}
        </button>
      </div>

      {/* planet selector */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: 10,
        padding: "0 16px 8px",
        flexShrink: 0,
        zIndex: 10,
      }}>
        {PLANET_SELECTOR.map((p) => (
          <button
            key={p.id}
            onClick={() => navigate(`/simulation/${p.id}`)}
            style={{
              background: p.id === planet.id ? "var(--gradient-btn)" : "var(--bg-card)",
              border: `1.5px solid ${p.id === planet.id ? "var(--accent-purple)" : "var(--border-subtle)"}`,
              borderRadius: "var(--radius-full)",
              width: 42,
              height: 42,
              fontSize: 20,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "var(--transition)",
              boxShadow: p.id === planet.id ? "var(--shadow-glow)" : "none",
            }}
          >
            {p.emoji}
          </button>
        ))}
      </div>

      {/* 3D canvas */}
      <div style={{ flex: 1, position: "relative", minHeight: 0, maxHeight: 340 }}>
        <PlanetCanvas planet={planet} zoom={zoom} />

        {/* zoom controls */}
        <div style={{
          position: "absolute",
          bottom: 16,
          left: 16,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          zIndex: 20,
        }}>
          <button
            onClick={() => setZoom((z) => Math.max(5, z - 0.8))}
            style={zoomBtnStyle}
            title={tr("zoomIn", lang)}
          >
            +
          </button>
          <button
            onClick={() => setZoom((z) => Math.min(13, z + 0.8))}
            style={zoomBtnStyle}
            title={tr("zoomOut", lang)}
          >
            −
          </button>
        </div>

        {/* NASA info panel */}
        {showInfo && (
          <div style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "rgba(255,255,255,0.97)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid var(--border-purple)",
            boxShadow: "0 -4px 24px rgba(124,58,237,0.1)",
            borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
            padding: 16,
            zIndex: 30,
            animation: "screenIn 0.25s ease both",
            maxHeight: "55%",
            overflowY: "auto",
          }}>
            {/* stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[
                { label: tr("distance", lang), val: planet.distanceSun },
                { label: tr("diameter", lang), val: planet.diameter },
                { label: tr("moons", lang), val: String(planet.moonsCount) },
                { label: tr("dayLength", lang), val: planet.dayLength },
              ].map((stat) => (
                <div key={stat.label} style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                  padding: "10px 12px",
                }}>
                  <p style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 4 }}>{stat.label}</p>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "var(--accent-neon)" }}>{stat.val}</p>
                </div>
              ))}
            </div>

            {/* NASA description */}
            {loading && (
              <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", padding: "8px 0" }}>
                {tr("loadingNasa", lang)}
              </p>
            )}
            {nasaData && (
              <div>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  {nasaData.imageUrl && (
                    <img
                      src={nasaData.imageUrl}
                      alt={nasaData.title}
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: "var(--radius-sm)",
                        objectFit: "cover",
                        border: "1px solid var(--border-purple)",
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 700, color: "var(--accent-neon)", marginBottom: 6 }}>
                      {nasaData.title}
                    </p>
                    <p style={{
                      fontSize: 11,
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                      display: "-webkit-box",
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}>
                      {lang === "ar" ? planet.descAr : nasaData.description || planet.descEn}
                    </p>
                    <p style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 6 }}>
                      📷 {nasaData.photographer} · NASA
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}

const zoomBtnStyle: React.CSSProperties = {
  width: 40,
  height: 40,
  borderRadius: "var(--radius-full)",
  background: "rgba(255,255,255,0.92)",
  border: "1.5px solid var(--border-purple)",
  color: "var(--text-primary)",
  fontSize: 22,
  fontWeight: 700,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  backdropFilter: "blur(8px)",
  transition: "var(--transition)",
  lineHeight: 1,
};
