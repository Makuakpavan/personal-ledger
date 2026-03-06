import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import CustomTooltip from "../shared/CustomTooltip";
import { COLORS, fmt } from "../../constants";

function SpendingTab({ spendingCategories }) {
  return (
    <div className="grid-2">
      <div className="card">
        <div
          style={{
            fontSize: 9,
            letterSpacing: "0.18em",
            color: COLORS.dim,
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Breakdown
        </div>
        {spendingCategories.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "40px 0",
              color: COLORS.faint,
              fontSize: 12,
            }}
          >
            No expense data yet.
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={spendingCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={82}
                  dataKey="value"
                  paddingAngle={3}
                  stroke="none"
                >
                  {spendingCategories.map((e, i) => (
                    <Cell key={i} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ textAlign: "center", marginTop: 8 }}>
              <div
                style={{
                  fontSize: 9,
                  color: COLORS.faint,
                  letterSpacing: "0.1em",
                }}
              >
                TOTAL
              </div>
              <div
                style={{
                  fontFamily: "Georgia,serif",
                  fontSize: 22,
                  color: COLORS.gold,
                  marginTop: 3,
                }}
              >
                {fmt(spendingCategories.reduce((s, c) => s + c.value, 0))}
              </div>
            </div>
          </>
        )}
      </div>
      <div className="card">
        <div
          style={{
            fontSize: 9,
            letterSpacing: "0.18em",
            color: COLORS.dim,
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          By Category
        </div>
        {spendingCategories.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "40px 0",
              color: COLORS.faint,
              fontSize: 12,
            }}
          >
            Add transactions to see breakdown.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {spendingCategories
              .sort((a, b) => b.value - a.value)
              .map((cat, i) => {
                const total = spendingCategories.reduce(
                  (s, c) => s + c.value,
                  0,
                );
                const pct = Math.round((cat.value / total) * 100);
                return (
                  <div key={i}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 5,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                        }}
                      >
                        <div
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            background: cat.color,
                          }}
                        />
                        <span style={{ fontSize: 11, color: "#aaa" }}>
                          {cat.name}
                        </span>
                      </div>
                      <div style={{ display: "flex", gap: 10 }}>
                        <span style={{ fontSize: 10, color: COLORS.dim }}>
                          {pct}%
                        </span>
                        <span
                          style={{
                            fontSize: 11,
                            color: "#888",
                            fontFamily: "Georgia,serif",
                          }}
                        >
                          {fmt(cat.value)}
                        </span>
                      </div>
                    </div>
                    <div className="prog">
                      <div
                        className="prog-fill"
                        style={{ width: `${pct}%`, background: cat.color }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}

export default SpendingTab;
