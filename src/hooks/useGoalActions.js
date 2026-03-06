import { useCallback } from "react";

export function useGoalActions(setData, setModal, setForm) {
  const addGoal = useCallback(
    (form) => {
      const cur = parseFloat(form.current);
      const tgt = parseFloat(form.target);
      if (!form.label || isNaN(tgt) || tgt <= 0) return false;

      setData((d) => ({
        ...d,
        goals: [
          ...d.goals,
          {
            id: Date.now(),
            label: form.label,
            current: cur || 0,
            target: tgt,
          },
        ],
      }));
      setModal(null);
      setForm({});
      return true;
    },
    [setData, setModal, setForm],
  );

  const updateGoal = useCallback(
    (modal, form) => {
      const id = parseInt(modal.split(":")[1]);
      const cur = parseFloat(form.current);
      const tgt = parseFloat(form.target);
      if (isNaN(cur) || isNaN(tgt)) return false;

      setData((d) => ({
        ...d,
        goals: d.goals.map((g) =>
          g.id === id
            ? {
                ...g,
                current: cur,
                target: tgt,
                label: form.label || g.label,
              }
            : g,
        ),
      }));
      setModal(null);
      setForm({});
      return true;
    },
    [setData, setModal, setForm],
  );

  const deleteGoal = useCallback(
    (id) => {
      setData((d) => ({
        ...d,
        goals: d.goals.filter((g) => g.id !== id),
      }));
    },
    [setData],
  );

  return { addGoal, updateGoal, deleteGoal };
}
