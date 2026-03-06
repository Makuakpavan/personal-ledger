import Modal from "../shared/Modal";
import { COLORS } from "../../constants";

function DeleteConfirmModal({ onConfirm, onClose }) {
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
    <Modal title="Delete Transaction?" onClose={onClose}>
      <p style={{ fontSize: 13, color: "#888", marginBottom: 20 }}>
        This action cannot be undone.
      </p>
      <div style={{ display: "flex", gap: 10 }}>
        <button style={btnStyle(false)} onClick={onClose}>
          Cancel
        </button>
        <button
          style={{
            ...btnStyle(true),
            color: COLORS.red,
            borderColor: COLORS.red,
          }}
          onClick={onConfirm}
        >
          Delete
        </button>
      </div>
    </Modal>
  );
}

export default DeleteConfirmModal;
