import { COLORS } from "../../constants";

function Field({ label, value, onChange, type = "text", options }) {
  const s = {
    width: "100%",
    background: "#0e0e0e",
    border: `1px solid #2a2a2a`,
    borderRadius: 6,
    padding: "10px 12px",
    color: COLORS.text,
    fontFamily: "monospace",
    fontSize: 13,
    marginBottom: 14,
    outline: "none",
  };
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          letterSpacing: "0.15em",
          color: COLORS.dim,
          textTransform: "uppercase",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      {options ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={s}
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={s}
        />
      )}
    </div>
  );
}

export default Field;
