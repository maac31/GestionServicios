import "../styles/modal.css";

function Modal({ title, children, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()} // evita cerrar al click interno
      >
        <h3>{title}</h3>

        {children}
      </div>
    </div>
  );
}

export default Modal;
