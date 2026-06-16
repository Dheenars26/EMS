export type Role = "admin" | "user"

export interface User {
  id: number
  name: string
  email: string
  role: Role
  token: string
}

export interface Employee {
  id: number | string
  name: string
  email: string
  department: string
  role: string
  status: "Active" | "Inactive"
  joinDate: string
  phone: string
  location: string
}

export interface Department {
  id: number | string
  name: string
}

export interface ApiResponse<T> {
  data: T
  status: number
  message?: string
}