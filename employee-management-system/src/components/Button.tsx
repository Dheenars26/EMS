interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  type?: "button" | "submit"
  variant?: "primary" | "danger" | "ghost"
  disabled?: boolean
  className?: string
}

function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
}: ButtonProps) {
  let buttonStyle = "bg-blue-600 text-white hover:bg-blue-700"

  if (variant === "danger") {
    buttonStyle = "bg-red-600 text-white hover:bg-red-700"
  }

  if (variant === "ghost") {
    buttonStyle = "bg-gray-100 text-gray-700 hover:bg-gray-200"
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg font-medium transition ${buttonStyle} disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  )
}

export default Button