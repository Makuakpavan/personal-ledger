import Modal from "../shared/Modal";
import Field from "../shared/Field";
import { COLORS } from "../../constants";

function EditGoalModal({ form, setF, onUpdate, onClose }) {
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
    <Modal title="Edit Goal" onClose={onClose}>
      <Field label="Goal Name" value={form.label} onChange={setF("label")} />
      <Field
        label="Current Amount ($)"
        value={form.current}
        onChange={setF("current")}
        type="number"
      />
      <Field
        label="Target Amount ($)"
        value={form.target}
        onChange={setF("target")}
        type="number"
      />
      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
        <button style={btnStyle(false)} onClick={onClose}>
          Cancel
        </button>
        <button style={btnStyle(true)} onClick={onUpdate}>
          Save Changes
        </button>
      </div>
    </Modal>
  );
}

export default EditGoalModal;
