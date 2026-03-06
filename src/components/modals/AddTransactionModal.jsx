import Modal from "../shared/Modal";
import Field from "../shared/Field";
import { COLORS, CATS } from "../../constants";

function AddTransactionModal({ form, setF, onAdd, onClose }) {
  const btnStyle = (primary) => ({
    padding: "10px 20px",
    borderRadius: 8,
    border: primary ? `1px solid ${COLORS.gold}` : `1px solid #2a2a2a`,
    background: primary ? "rgba(201,169,110,0.1)" : "transparent",
    color: primary ? COLORS.gold : "#666",
    cursor: "pointer",
    fontFamily: "monospace",
    fontSize: 12,
    letterSpacing: "0.08em",
    transition: "all 0.2s",
  });

  return (
    <Modal title="Add Transaction" onClose={onClose}>
      <Field label="Description" value={form.label} onChange={setF("label")} />
      <Field
        label="Amount ($)"
        value={form.amount}
        onChange={setF("amount")}
        type="number"
      />
      <Field
        label="Category"
        value={form.category}
        onChange={setF("category")}
        options={CATS}
      />
      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
        <button style={btnStyle(false)} onClick={onClose}>
          Cancel
        </button>
        <button style={btnStyle(true)} onClick={onAdd}>
          Add Transaction
        </button>
      </div>
    </Modal>
  );
}

export default AddTransactionModal;
