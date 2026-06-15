import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function Topbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/login")
  }

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between">
      <h2 className="font-semibold">
        Employee Management System
      </h2>

      <div className="flex gap-4 items-center">
        <p>{user?.name}</p>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Topbar