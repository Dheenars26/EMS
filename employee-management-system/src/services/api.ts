import type { Employee } from "../types"

const BASE_URL = "http://localhost:3001"

export async function getEmployees() {
  const response = await fetch(`${BASE_URL}/employees`)
  const data = await response.json()
  return data
}

export async function getEmployee(id: string) {
  const response = await fetch(`${BASE_URL}/employees/${id}`)
  const data = await response.json()
  return data
}

export async function addEmployee(employee: Employee) {
  const response = await fetch(`${BASE_URL}/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  })

  const data = await response.json()
  return data
}

export async function updateEmployee(id: string, employee: Employee) {
  const response = await fetch(`${BASE_URL}/employees/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  })

  const data = await response.json()
  return data
}

export async function deleteEmployee(id: number) {
  await fetch(`${BASE_URL}/employees/${id}`, {
    method: "DELETE",
  })
}