import { COLORS, fmt } from "../../constants";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "rgba(8,8,8,0.97)",
        border: `1px solid #2a2a2a`,
        borderRadius: 6,
        padding: "10px 14px",
        fontFamily: "monospace",
        fontSize: 12,
      }}
    >
      <div style={{ color: "#666", marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || COLORS.gold }}>
          {p.name}: {fmt(p.value)}
        </div>
      ))}
    </div>
  );
}

export default CustomTooltip;
