interface ToastProps {
  message: string
  type?: "success" | "error"
}

function Toast({ message, type = "success" }: ToastProps) {
  const bgColor = type === "success" ? "bg-green-600" : "bg-red-600"

  return (
    <div
      className={`fixed left-1/2 top-5 -translate-x-1/2 z-50 rounded-lg px-5 py-3 text-white shadow-lg ${bgColor}`}
    >
      {message}
    </div>
  )
}

export default Toast