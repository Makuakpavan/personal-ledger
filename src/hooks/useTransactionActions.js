import { useCallback } from "react";

export function useTransactionActions(setData, setModal, setForm) {
  const addTransaction = useCallback(
    (form) => {
      const amt = parseFloat(form.amount);
      if (!form.label || isNaN(amt) || amt <= 0) return false;

      const isIncome = form.category === "Income";
      setData((d) => ({
        ...d,
        transactions: [
          ...d.transactions,
          {
            id: Date.now(),
            label: form.label,
            category: form.category || "Other",
            amount: amt,
            date: "Mar 05",
            type: isIncome ? "credit" : "debit",
          },
        ],
      }));
      setModal(null);
      setForm({});
      return true;
    },
    [setData, setModal, setForm],
  );

  const deleteTransaction = useCallback(
    (id) => {
      setData((d) => ({
        ...d,
        transactions: d.transactions.filter((t) => t.id !== id),
      }));
    },
    [setData],
  );

  return { addTransaction, deleteTransaction };
}
