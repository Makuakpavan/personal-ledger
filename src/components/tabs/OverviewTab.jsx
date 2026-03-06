import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import CustomTooltip from "../shared/CustomTooltip";
import { COLORS, fmt } from "../../constants";
import { btnStyle } from "../../utils/styles";

function OverviewTab({
  data,
  totalIncome,
  totalExpenses,
  savings,
  savingsRate,
  runway,
  netWorthData,
  onAddTransaction,
  onDelete,
}) {
  return (
    <div>
      <div className="grid-4" style={{ marginBottom: 14 }}>
        {[
          {
            label: "Monthly Income",
            value: fmt(totalIncome),
            sub: "all credits",
            color: COLORS.green,
          },
          {
            label: "Total Expenses",
            value: fmt(totalExpenses),
            sub: `${totalIncome > 0 ? Math.round((totalExpenses / totalIncome) * 100) : 0}% of income`,
            color: COLORS.red,
          },
          {
            label: "Net Savings",
            value: fmt(savings),
            sub: `${savingsRate}% rate`,
            color: COLORS.gold,
          },
          {
            label: "Runway",
            value: `${runway} mo`,
            sub: "at current burn",
            color: COLORS.blue,
          },
        ].map((kpi, i) => (
          <div
            key={i}
            className="card"
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <div
              style={{
                fontSize: 9,
                letterSpacing: "0.18em",
                color: COLORS.faint,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              {kpi.label}
            </div>
            <div
              style={{
                fontFamily: "Georgia,serif",
                fontSize: 22,
                color: kpi.color,
                marginBottom: 4,
              }}
            >
              {kpi.value}
            </div>
            <div style={{ fontSize: 10, color: COLORS.faint }}>{kpi.sub}</div>
          </div>
        ))}
      </div>

      <div
        className="card"
        style={{ marginBottom: 14, animationDelay: "0.28s" }}
      >
        <div
          style={{
            fontSize: 9,
            letterSpacing: "0.18em",
            color: COLORS.dim,
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Net Worth Trend
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={netWorthData}>
            <defs>
              <linearGradient id="nwg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.gold} stopOpacity={0.15} />
                <stop offset="95%" stopColor={COLORS.gold} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              tick={{ fill: "#444", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#444", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              width={42}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="value"
              name="Net Worth"
              stroke={COLORS.gold}
              strokeWidth={1.5}
              fill="url(#nwg)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="card" style={{ animationDelay: "0.35s" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              fontSize: 9,
              letterSpacing: "0.18em",
              color: COLORS.dim,
              textTransform: "uppercase",
            }}
          >
            Transactions
          </div>
          <button style={btnStyle(true)} onClick={onAddTransaction}>
            + Add
          </button>
        </div>
        {data.transactions.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "24px 0",
              color: COLORS.faint,
              fontSize: 12,
            }}
          >
            No transactions yet.
          </div>
        )}
        {data.transactions.map((t, i) => (
          <div
            key={t.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "11px 0",
              borderBottom:
                i < data.transactions.length - 1 ? "1px solid #141414" : "none",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: t.type === "credit" ? COLORS.green : "#555",
                  flexShrink: 0,
                }}
              />
              <div>
                <div style={{ fontSize: 12, color: "#ccc" }}>{t.label}</div>
                <div
                  style={{
                    fontSize: 9,
                    color: COLORS.faint,
                    marginTop: 2,
                    letterSpacing: "0.1em",
                  }}
                >
                  {t.category} · {t.date}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  fontSize: 13,
                  fontFamily: "Georgia,serif",
                  color: t.type === "credit" ? COLORS.green : "#888",
                }}
              >
                {t.type === "credit" ? "+" : "-"}
                {fmt(t.amount)}
              </div>
              <button
                className="icon-btn"
                style={{ color: COLORS.red }}
                onClick={() => onDelete(t.id)}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OverviewTab;
