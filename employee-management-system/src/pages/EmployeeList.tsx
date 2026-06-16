import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import type { Employee } from "../types"
import { getEmployees } from "../services/api"
import SearchInput from "../components/SearchInput"
import Badge from "../components/Badge"
import EmptyState from "../components/EmptyState"
import Spinner from "../components/Spinner"
import useDebounce from "../hooks/useDebounce"
import Table from "../components/Table"

import { useToast } from "../context/ToastContext"

function EmployeeList() {
  const navigate = useNavigate()

  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState("")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")
  const [currentPage, setCurrentPage] = useState(1)
  const { showToast } = useToast()

  const employeesPerPage = 5

  const debouncedSearch = useDebounce(search, 300)

  async function loadEmployees() {
    try {
      setLoading(true)
      setError(null)
      const data = await getEmployees()
      setEmployees(data)
    } catch (err: any) {
      setError(err.message || "Failed to load employees list.")
      showToast("Failed to load employees list.", "error")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEmployees()
  }, [])

  const filteredEmployees = useMemo(() => {
    return employees
      .filter((employee) =>
        employee.name
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase())
      )
      .sort((a, b) => {
        if (sortOrder === "asc") {
          return a.name.localeCompare(b.name)
        }

        return b.name.localeCompare(a.name)
      })
  }, [employees, debouncedSearch, sortOrder])

  const totalPages = Math.ceil(filteredEmployees.length / employeesPerPage)

  const lastIndex = currentPage * employeesPerPage
  const firstIndex = lastIndex - employeesPerPage

  const currentEmployees = filteredEmployees.slice(firstIndex, lastIndex)

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <Spinner />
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Employees
          </h1>
          <p className="text-gray-500">
            Manage and view employee details
          </p>
        </div>

        <button
          onClick={() =>
            setSortOrder(sortOrder === "asc" ? "desc" : "asc")
          }
          className="w-full sm:w-auto rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Sort: {sortOrder}
        </button>
      </div>

      <div className="mt-5">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search employees by name..."
        />
      </div>

     <div className="mt-6">
  {currentEmployees.length === 0 ? (
    <EmptyState message="No employees found" />
  ) : (
    <Table
      headers={["Name", "Email", "Department", "Role", "Status"]}
      loading={loading}
    >
      {currentEmployees.map((employee) => (
        <tr
          key={employee.id}
          onClick={() => navigate(`/employees/${employee.id}`)}
          className="cursor-pointer border-t border-gray-200 hover:bg-gray-50 dark:border-slate-700 dark:hover:bg-slate-700"
        >
          <td className="p-4 font-medium text-gray-800 dark:text-white">
            {employee.name}
          </td>

          <td className="p-4 text-gray-700 dark:text-gray-200">
            {employee.email}
          </td>

          <td className="p-4 text-gray-700 dark:text-gray-200">
            {employee.department}
          </td>

          <td className="p-4 text-gray-700 dark:text-gray-200">
            {employee.role}
          </td>

          <td className="p-4">
            <Badge
              text={employee.status}
              type={employee.status === "Active" ? "success" : "danger"}
            />
          </td>
        </tr>
      ))}
    </Table>
  )}
</div>

      <div className="mt-5 flex gap-2">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`rounded px-3 py-1 ${
              currentPage === index + 1
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </section>
  )
}

export default EmployeeList