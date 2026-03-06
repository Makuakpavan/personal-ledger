import { useMemo } from "react";
import { CAT_COLORS } from "../constants";

export function useLedgerData(data) {
  return useMemo(() => {
    const totalIncome = data.transactions
      .filter((t) => t.type === "credit")
      .reduce((s, t) => s + t.amount, 0);

    const totalExpenses = data.transactions
      .filter((t) => t.type === "debit")
      .reduce((s, t) => s + t.amount, 0);

    const savings = totalIncome - totalExpenses;
    const savingsRate =
      totalIncome > 0 ? Math.round((savings / totalIncome) * 100) : 0;

    const netWorth =
      data.netWorthBase[data.netWorthBase.length - 1].value + savings;
    const prevNW = data.netWorthBase[data.netWorthBase.length - 1].value;
    const nwChange = netWorth - prevNW;

    const netWorthData = [
      ...data.netWorthBase,
      { month: "Mar", value: netWorth },
    ];

    const runway =
      totalExpenses > 0 ? (netWorth / totalExpenses).toFixed(1) : "∞";

    const spendingCategories = Object.entries(
      data.transactions
        .filter((t) => t.type === "debit")
        .reduce((acc, t) => {
          acc[t.category] = (acc[t.category] || 0) + t.amount;
          return acc;
        }, {}),
    ).map(([name, value]) => ({
      name,
      value,
      color: CAT_COLORS[name] || "#4a4a4a",
    }));

    const cashflowData = [
      ...data.netWorthBase.map((d, i) => ({
        month: d.month,
        income: 5800 + (i === 2 ? 300 : 0) + (i === 4 ? 1400 : 0),
        expenses: 3900 + (i % 3) * 200,
      })),
      { month: "Mar", income: totalIncome, expenses: totalExpenses },
    ];

    return {
      totalIncome,
      totalExpenses,
      savings,
      savingsRate,
      netWorth,
      prevNW,
      nwChange,
      netWorthData,
      runway,
      spendingCategories,
      cashflowData,
    };
  }, [data]);
}
