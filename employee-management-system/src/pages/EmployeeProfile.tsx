import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import type { Employee } from "../types"
import { getEmployee, updateEmployee } from "../services/api"
import Avatar from "../components/Avatar"
import Spinner from "../components/Spinner"
import Button from "../components/Button"
import { useToast } from "../context/ToastContext"

function EmployeeProfile() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [employee, setEmployee] = useState<Employee | null>(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)

  const [formData, setFormData] = useState<Employee | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { showToast } = useToast()

  async function loadEmployee() {
    if (!id) return

    try {
      setLoading(true)
      setError(null)
      const data = await getEmployee(id)
      setEmployee(data)
      setFormData(data)
    } catch (err: any) {
      setError(err.message || "Failed to load employee details.")
      showToast("Failed to load employee details.", "error")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEmployee()
  }, [id])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!formData) return

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()

    if (!id || !formData) return

    try {
      const updatedEmployee = await updateEmployee(id, formData)
      setEmployee(updatedEmployee)
      setFormData(updatedEmployee)
      setIsEditing(false)
      showToast("Employee details updated successfully!", "success")
    } catch (err) {
      showToast("Failed to update employee details.", "error")
    }
  }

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
          onClick={loadEmployee}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (!employee) {
    return <p className="dark:text-white">Employee not found</p>
  }

  return (
    <section className="bg-white rounded-xl shadow p-6 dark:bg-slate-800 dark:text-white">
      <div className="mb-6">
        <button
          onClick={() => navigate("/employees")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white font-medium transition-colors"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Employees
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={employee.name} />

          <div>
            <h1 className="text-2xl font-bold">{employee.name}</h1>
            <p className="text-gray-500">{employee.role}</p>
          </div>
        </div>

        <Button onClick={() => setIsEditing(true)} className="w-full sm:w-auto">
          Edit
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <Info title="Email" value={employee.email} />
        <Info title="Department" value={employee.department} />
        <Info title="Phone" value={employee.phone} />
        <Info title="Location" value={employee.location} />
        <Info title="Join Date" value={employee.joinDate} />
        <Info title="Status" value={employee.status} />
      </div>

      {isEditing && formData && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSave}
            className="bg-white w-full max-w-md rounded-xl p-6 shadow dark:bg-slate-800"
          >
            <h2 className="text-xl font-bold mb-4">
              Edit Employee
            </h2>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mb-3 w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Name"
            />

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mb-3 w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Email"
            />

            <input
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="mb-3 w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Department"
            />

            <input
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="mb-3 w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Role"
            />

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="mb-3 w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Phone"
            />

            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="mb-3 w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Location"
            />

            <div className="flex justify-end gap-3 mt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>

              <Button type="submit">
                Save
              </Button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}

function Info({ title, value }: { title: string; value: string }) {
  return (
    <div>
      <p className="text-gray-500">{title}</p>
      <p className="font-medium">{value}</p>
    </div>
  )
}

export default EmployeeProfile