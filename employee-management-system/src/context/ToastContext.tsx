import { createContext, useContext, useState, useEffect } from "react"
import Toast from "../components/Toast"

interface ToastMessage {
  message: string
  type: "success" | "error"
}

interface ToastContextType {
  showToast: (message: string, type?: "success" | "error") => void
}

const ToastContext = createContext<ToastContextType | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastMessage | null>(null)

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  function showToast(message: string, type: "success" | "error" = "success") {
    setToast({ message, type })
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
        />
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (context === null) {
    throw new Error("useToast must be used inside ToastProvider")
  }
  return context
}
