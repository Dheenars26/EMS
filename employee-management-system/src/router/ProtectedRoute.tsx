import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import Forbidden from "../pages/Forbiddden"
interface ProtectedRouteProps {
  children: React.ReactNode
  adminOnly?: boolean
}

function ProtectedRoute({ children, adminOnly=false }: ProtectedRouteProps) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" />
  }
  if(adminOnly && user.role !=="admin"){
    return <Forbidden/>
  }

  return children
}

export default ProtectedRoute