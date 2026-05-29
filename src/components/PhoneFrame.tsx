import { ReactNode } from "react";

export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div style={{
      width: "var(--phone-w)",
      height: "var(--phone-h)",
      borderRadius: 50,
      overflow: "hidden",
      boxShadow: "0 0 0 10px #e9e4f8, 0 0 0 12px #d4c8f5, 0 32px 80px rgba(0,0,0,0.18), var(--shadow-glow)",
      position: "relative",
      background: "var(--bg-deep)",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
    }}>
      {/* notch */}
      <div style={{
        position: "absolute",
        top: 14,
        left: "50%",
        transform: "translateX(-50%)",
        width: 120,
        height: 34,
        background: "#e9e4f8",
        borderRadius: 20,
        zIndex: 100,
        boxShadow: "0 0 0 2px #d4c8f5",
      }} />
      {/* status bar */}
      <div style={{
        height: "var(--status-h)",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 28px",
        fontSize: 11,
        fontWeight: 600,
        color: "var(--text-primary)",
        zIndex: 10,
      }}>
        <span>9:41</span>
        <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span>▐▐▐</span>
          <span>WiFi</span>
          <span>🔋</span>
        </span>
      </div>
      {/* content */}
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        {children}
      </div>
    </div>
  );
}
