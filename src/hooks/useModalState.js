import { useState, useCallback } from "react";

export function useModalState() {
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [deletingId, setDeletingId] = useState(null);

  const setF = useCallback(
    (k) => (v) => setForm((f) => ({ ...f, [k]: v })),
    [],
  );

  const closeModal = useCallback(() => {
    setModal(null);
    setForm({});
  }, []);

  const openAddTx = useCallback(() => {
    setForm({ label: "", amount: "", category: "Food" });
    setModal("addTx");
  }, []);

  const openAddGoal = useCallback(() => {
    setForm({ label: "", current: "0", target: "" });
    setModal("addGoal");
  }, []);

  const openEditGoal = useCallback((g) => {
    setForm({
      label: g.label,
      current: String(g.current),
      target: String(g.target),
    });
    setModal(`editGoal:${g.id}`);
  }, []);

  return {
    modal,
    form,
    deletingId,
    setModal,
    setForm,
    setDeletingId,
    setF,
    closeModal,
    openAddTx,
    openAddGoal,
    openEditGoal,
  };
}
