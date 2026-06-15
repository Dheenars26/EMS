import { NavLink } from "react-router-dom"

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white p-4">
      <h1 className="text-2xl font-bold mb-8">
        EMS
      </h1>

      <nav className="flex flex-col gap-3">

        <NavLink
          to="/dashboard"
          className="p-2 rounded hover:bg-slate-700"
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/employees"
          className="p-2 rounded hover:bg-slate-700"
        >
          Employees
        </NavLink>

        <NavLink
          to="/admin"
          className="p-2 rounded hover:bg-slate-700"
        >
          Admin
        </NavLink>

      </nav>
    </aside>
  )
}

export default Sidebar