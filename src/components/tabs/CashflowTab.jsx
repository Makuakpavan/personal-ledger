import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import CustomTooltip from "../shared/CustomTooltip";
import { COLORS, fmt } from "../../constants";

function CashflowTab({ cashflowData }) {
  const avgIncome = Math.round(
    cashflowData.reduce((s, d) => s + d.income, 0) / cashflowData.length,
  );
  const avgExpenses = Math.round(
    cashflowData.reduce((s, d) => s + d.expenses, 0) / cashflowData.length,
  );

  return (
    <div>
      <div className="grid-2" style={{ marginBottom: 14 }}>
        <div className="card">
          <div
            style={{
              fontSize: 9,
              letterSpacing: "0.18em",
              color: COLORS.dim,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Avg Monthly Income
          </div>
          <div
            style={{
              fontFamily: "Georgia,serif",
              fontSize: 26,
              color: COLORS.green,
            }}
          >
            {fmt(avgIncome)}
          </div>
        </div>
        <div className="card">
          <div
            style={{
              fontSize: 9,
              letterSpacing: "0.18em",
              color: COLORS.dim,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Avg Monthly Expenses
          </div>
          <div
            style={{
              fontFamily: "Georgia,serif",
              fontSize: 26,
              color: COLORS.red,
            }}
          >
            {fmt(avgExpenses)}
          </div>
        </div>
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
          Income vs Expenses
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={cashflowData} barGap={4}>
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
              tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
              width={42}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="income"
              name="Income"
              fill={COLORS.green}
              opacity={0.8}
              radius={[3, 3, 0, 0]}
            />
            <Bar
              dataKey="expenses"
              name="Expenses"
              fill="#333"
              radius={[3, 3, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: 18, marginTop: 14 }}>
          {[
            { color: COLORS.green, label: "Income" },
            { color: "#333", label: "Expenses" },
          ].map((l) => (
            <div
              key={l.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 10,
                color: COLORS.dim,
              }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 2,
                  background: l.color,
                }}
              />
              {l.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CashflowTab;
