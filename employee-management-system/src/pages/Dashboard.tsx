import { useEffect, useState } from "react"
import type { Employee } from "../types"
import { getEmployees } from "../services/api"
import { useToast } from "../context/ToastContext"

function Dashboard() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { showToast } = useToast()

  async function loadEmployees() {
    try {
      setLoading(true)
      setError(null)
      const data = await getEmployees()
      setEmployees(data)
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard data.")
      showToast("Failed to load dashboard data.", "error")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEmployees()
  }, [])

  const totalEmployees = employees.length
  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length

  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10 dark:text-white">
        <p>Loading dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-10 bg-white rounded-xl shadow p-6 dark:bg-slate-800 dark:text-white">
        <p className="text-red-500 font-semibold mb-4">{error}</p>
        <button
          onClick={loadEmployees}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-800">
        Dashboard
      </h1>

      <p className="text-gray-500 mt-1">
        Welcome to Employee Management System
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Total Employees</p>
          <h2 className="text-3xl font-bold mt-2">
            {totalEmployees}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Active Employees</p>
          <h2 className="text-3xl font-bold mt-2">
            {activeEmployees}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Departments</p>
          <h2 className="text-3xl font-bold mt-2">
            {departments}
          </h2>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow mt-6">
        <h2 className="text-lg font-semibold">
          Recent Activity
        </h2>

        <ul className="mt-4 space-y-3">
          {employees.slice(0, 3).map((employee) => (
            <li
              key={employee.id}
              className="border-b pb-2 text-gray-700">
              {employee.name} joined as {employee.role}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Dashboard