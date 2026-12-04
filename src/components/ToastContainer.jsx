import './ToastContainer.css'

const toastIcons = {
  success: '✓',
  info: 'i',
  warning: '!',
}

function ToastContainer({ toasts, onClose }) {
  return (
    <div className="toast-container" aria-label="Notificaciones">
      {toasts.map((toast) => (
        <div
          className={`toast toast-${toast.tipo}`}
          key={toast.id}
          role={toast.tipo === 'warning' ? 'alert' : 'status'}
        >
          <span className="toast-icon" aria-hidden="true">
            {toastIcons[toast.tipo]}
          </span>
          <p className="toast-message">{toast.mensaje}</p>
          <button
            className="toast-close"
            type="button"
            aria-label="Cerrar notificación"
            onClick={() => onClose(toast.id)}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}

export default ToastContainer
