import { NavLink } from "react-router-dom"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white p-4 transform transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">EMS</h1>
        {/* Close button visible only on mobile */}
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white md:hidden"
          aria-label="Close Sidebar"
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
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <nav className="flex flex-col gap-3">
        <NavLink
          to="/dashboard"
          onClick={onClose}
          className="p-2 rounded hover:bg-slate-700"
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/employees"
          onClick={onClose}
          className="p-2 rounded hover:bg-slate-700"
        >
          Employees
        </NavLink>

        <NavLink
          to="/admin"
          onClick={onClose}
          className="p-2 rounded hover:bg-slate-700"
        >
          Admin
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar