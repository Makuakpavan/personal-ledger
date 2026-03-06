import { COLORS, fmt, GOAL_COLORS } from "../../constants";

function GoalsTab({ goals, savings, onEdit, onDelete, onAdd }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {goals.map((goal, i) => {
        const color = GOAL_COLORS[i % GOAL_COLORS.length];
        const pct = Math.min(
          100,
          Math.round((goal.current / goal.target) * 100),
        );
        const remaining = Math.max(0, goal.target - goal.current);
        const months = savings > 0 ? Math.ceil(remaining / savings) : "∞";
        return (
          <div
            key={goal.id}
            className="card"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "Georgia,serif",
                    fontSize: 19,
                    color: COLORS.text,
                  }}
                >
                  {goal.label}
                </div>
                <div
                  style={{ fontSize: 10, color: COLORS.faint, marginTop: 3 }}
                >
                  {fmt(goal.current)} saved · {fmt(remaining)} to go
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{ fontFamily: "Georgia,serif", fontSize: 24, color }}
                >
                  {pct}%
                </div>
                <button
                  className="icon-btn"
                  style={{ color: COLORS.gold }}
                  onClick={() => onEdit(goal)}
                >
                  ✎
                </button>
                <button
                  className="icon-btn"
                  style={{ color: COLORS.red }}
                  onClick={() => onDelete(goal.id)}
                >
                  ✕
                </button>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 10,
                color: COLORS.faint,
                marginBottom: 7,
              }}
            >
              <span>{fmt(goal.current)}</span>
              <span>{fmt(goal.target)}</span>
            </div>
            <div className="prog" style={{ height: 6 }}>
              <div
                className="prog-fill"
                style={{ width: `${pct}%`, background: color }}
              />
            </div>
            <div style={{ marginTop: 10, fontSize: 10, color: COLORS.faint }}>
              ~{months} month{months !== 1 && months !== "∞" ? "s" : ""} at
              current savings rate
            </div>
          </div>
        );
      })}

      <button
        onClick={onAdd}
        style={{
          background: "transparent",
          border: `1px dashed #222`,
          borderRadius: 12,
          padding: "20px",
          cursor: "pointer",
          color: "#333",
          fontSize: 11,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          transition: "all 0.2s",
          fontFamily: "monospace",
        }}
        onMouseEnter={(e) => {
          e.target.style.borderColor = "#3a3a3a";
          e.target.style.color = "#555";
        }}
        onMouseLeave={(e) => {
          e.target.style.borderColor = "#222";
          e.target.style.color = "#333";
        }}
      >
        + Add New Goal
      </button>
    </div>
  );
}

export default GoalsTab;
