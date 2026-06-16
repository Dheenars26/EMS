import type { Employee, Department } from "../types"

const BASE_URL = "http://localhost:3001"

async function handleResponse(response: Response) {
  if (!response.ok) {
    let errorMessage = `API Error: Status ${response.status}`
    try {
      const errorData = await response.json()
      if (errorData && errorData.message) {
        errorMessage = errorData.message
      }
    } catch {
      try {
        const text = await response.text()
        if (text) errorMessage = text
      } catch {
        errorMessage = `API Error: Status ${response.status} (No response details available)`
      }
    }
    throw new Error(errorMessage)
  }
  return response.json()
}

export async function getEmployees() {
  const response = await fetch(`${BASE_URL}/employees`)
  return handleResponse(response)
}

export async function getEmployee(id: string) {
  const response = await fetch(`${BASE_URL}/employees/${id}`)
  return handleResponse(response)
}

export async function addEmployee(employee: Employee) {
  const response = await fetch(`${BASE_URL}/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  })
  return handleResponse(response)
}

export async function updateEmployee(id: string, employee: Employee) {
  const response = await fetch(`${BASE_URL}/employees/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  })
  return handleResponse(response)
}

export async function deleteEmployee(id: number | string) {
  const response = await fetch(`${BASE_URL}/employees/${id}`, {
    method: "DELETE",
  })
  if (!response.ok) {
    throw new Error(`Failed to delete employee. Status ${response.status}`)
  }
}

export async function getDepartments() {
  const response = await fetch(`${BASE_URL}/departments`)
  return handleResponse(response)
}

export async function addDepartment(department: Department) {
  const response = await fetch(`${BASE_URL}/departments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(department),
  })
  return handleResponse(response)
}