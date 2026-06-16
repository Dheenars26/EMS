import { useEffect, useState } from "react"
import type { Employee, Department } from "../types"
import { addEmployee, deleteEmployee, getEmployees, getDepartments, addDepartment } from "../services/api"
import Button from "../components/Button"
import Badge from "../components/Badge"
import { useToast } from "../context/ToastContext"

const emptyEmployee: Employee = {
  id: 0,
  name: "",
  email: "",
  department: "",
  role: "",
  status: "Active",
  joinDate: "",
  phone: "",
  location: "",
}

function AdminPanel() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [departments, setDepartments] = useState<Department[]>([])

  const [formData, setFormData] = useState<Employee>(emptyEmployee)
  const [deleteId, setDeleteId] = useState<number | string | null>(null)
  const [newDepartment, setNewDepartment] = useState("")
  const { showToast } = useToast()

  useEffect(() => {
    loadEmployees()
    loadDepartments()
  }, [])

  async function loadEmployees() {
    try {
      const data = await getEmployees()
      setEmployees(data)
    } catch (err) {
      showToast("Failed to load employees list.", "error")
    }
  }

  async function loadDepartments() {
    try {
      const data = await getDepartments()
      setDepartments(data)
    } catch (err) {
      showToast("Failed to load departments list.", "error")
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  async function handleAddEmployee(e: React.FormEvent) {
    e.preventDefault()

    const numericIds = employees
      .map((emp) => Number(emp.id))
      .filter((id) => !isNaN(id))
    const nextId = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 1

    const newEmployee = {
      ...formData,
      id: String(nextId),
    }

    try {
      const savedEmployee = await addEmployee(newEmployee)
      setEmployees([...employees, savedEmployee])
      setFormData(emptyEmployee)
      showToast("Employee added successfully!", "success")
    } catch (err) {
      showToast("Failed to add employee.", "error")
    }
  }

  async function confirmDelete() {
    if (deleteId === null) return

    try {
      await deleteEmployee(deleteId)
      const updatedEmployees = employees.filter(
        (employee) => String(employee.id) !== String(deleteId)
      )
      setEmployees(updatedEmployees)
      setDeleteId(null)
      showToast("Employee deleted successfully!", "success")
    } catch (err) {
      showToast("Failed to delete employee.", "error")
    }
  }

  async function handleAddDepartment(e: React.FormEvent) {
    e.preventDefault()

    if (newDepartment.trim() === "") return

    const department = {
      id: String(Date.now()),
      name: newDepartment,
    }

    try {
      const savedDept = await addDepartment(department)
      setDepartments([...departments, savedDept])
      setNewDepartment("")
      showToast("Department added successfully!", "success")
    } catch (err) {
      showToast("Failed to add department.", "error")
    }
  }

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-800">
        Admin Panel
      </h1>

      <p className="text-gray-500">
        Add employees, delete employees and manage departments
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleAddEmployee}
          className="rounded-xl bg-white p-6 shadow dark:bg-slate-800"
        >
          <h2 className="mb-4 text-lg font-semibold">
            Add Employee
          </h2>

          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-200 mb-1">
              Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-200 mb-1">
              Email
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-200 mb-1">
              Department
            </label>
            <input
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Department"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-200 mb-1">
              Role
            </label>
            <input
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Role"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-200 mb-1">
              Join Date
            </label>
            <input
              type="date"
              name="joinDate"
              value={formData.joinDate}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Join Date"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-200 mb-1">
              Phone
            </label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Phone"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-200 mb-1">
              Location
            </label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Location"
              required
            />
          </div>

          <Button type="submit" className="w-full sm:w-auto mt-2">
            Add Employee
          </Button>
        </form>

        <div className="rounded-xl bg-white p-6 shadow dark:bg-slate-800">
          <h2 className="mb-4 text-lg font-semibold">
            Manage Departments
          </h2>

          <form onSubmit={handleAddDepartment} className="flex flex-col sm:flex-row gap-2">
            <input
              value={newDepartment}
              onChange={(e) => setNewDepartment(e.target.value)}
              className="flex-1 rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              placeholder="New Department"
            />

            <Button type="submit" className="w-full sm:w-auto">
              Add
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            {departments.map((department) => (
              <Badge
                key={department.id}
                text={department.name}
                type="normal"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-white p-6 shadow dark:bg-slate-800">
        <h2 className="mb-4 text-lg font-semibold">
          Employee Records
        </h2>

        <div className="space-y-3">
          {employees.map((employee) => (
            <div
              key={employee.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border p-3 dark:border-slate-700"
            >
              <div>
                <p className="font-medium">
                  {employee.name}
                </p>

                <p className="text-sm text-gray-500">
                  {employee.email}
                </p>
              </div>

              <Button
                variant="danger"
                onClick={() => setDeleteId(employee.id)}
                className="w-full sm:w-auto text-center"
              >
                Delete
              </Button>
            </div>
          ))}
        </div>
      </div>

      {deleteId !== null && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-4 z-50">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow dark:bg-slate-800">
            <h2 className="text-xl font-bold">
              Confirm Delete
            </h2>

            <p className="mt-2 text-gray-500">
              Are you sure you want to delete this employee?
            </p>

            <div className="mt-5 flex justify-end gap-3">
              <Button
                variant="ghost"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </Button>

              <Button
                variant="danger"
                onClick={confirmDelete}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default AdminPanel