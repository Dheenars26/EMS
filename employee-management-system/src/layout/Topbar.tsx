import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useTheme } from "../context/ThemeContext"

interface TopbarProps {
  onToggleSidebar: () => void
}

function Topbar({ onToggleSidebar }: TopbarProps) {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/login")
  }

  return (
    <header className="bg-white px-4 py-4 shadow flex items-center justify-between dark:bg-slate-800 dark:text-white sm:px-6">
      <div className="flex items-center gap-3">
        {/* Hamburger menu button visible only on mobile */}
        <button
          onClick={onToggleSidebar}
          className="text-gray-600 hover:text-gray-900 focus:outline-none md:hidden dark:text-gray-300 dark:hover:text-white"
          aria-label="Toggle Sidebar"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <h2 className="font-semibold text-sm sm:text-base truncate max-w-[150px] sm:max-w-none">
          Employee Management System
        </h2>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm">
        <button
          onClick={toggleTheme}
          className="rounded bg-gray-100 px-2 py-1 dark:bg-slate-700 sm:px-3"
        >
          {theme === "light" ? "Dark" : "Light"}
        </button>

        <p className="hidden sm:block truncate max-w-[100px] md:max-w-none">{user?.name}</p>

        <button
          onClick={handleLogout}
          className="rounded bg-red-500 px-2 py-1 text-white hover:bg-red-600 sm:px-3"
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Topbar