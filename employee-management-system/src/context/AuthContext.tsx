import { createContext, useContext, useState } from "react"
import type { User } from "../types"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  function login(email: string, password: string) {
    if (email === "admin@gmail.com" && password === "123456") {
      setUser({
        id: 1,
        name: "Admin User",
        email: "admin@gmail.com",
        role: "admin",
        token: "admin-token",
      })
      return true
    }
    if (email === "user@gmail.com" && password === "123456") {
      setUser({
        id: 2,
        name: "Normal User",
        email: "user@gmail.com",
        role: "user",
        token: "user-token",
      })
      return true
    }
    return false
  }
  function logout() {
    setUser(null)
  }
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
export function useAuth() {
  const context = useContext(AuthContext)

  if (context === null) {
    throw new Error("useAuth must be used inside AuthProvider")
  }
  return context
}