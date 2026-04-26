import Modal from "./Modal.jsx";
import Button from "./Button.jsx";

export default function ConfirmDialog({
  open,
  title = "Confirmar accion",
  description,
  onConfirm,
  onClose
}) {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <p className="text-sm text-app-muted">{description}</p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="ghost" onClick={onClose} type="button">
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm} type="button">
          Confirmar
        </Button>
      </div>
    </Modal>
  );
}
