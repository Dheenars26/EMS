import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Login from "../pages/Login"
import ProtectedRoute from "./ProtectedRoute"
import Layout from "../layout/Layout"
import NotFound from "../pages/NotFound"
import Dashboard from "../pages/Dashboard"
function EmployeeList() {
  return <h1 className="text-2xl font-bold">Employee List Page</h1>
}

function EmployeeProfile() {
  return <h1 className="text-2xl font-bold">Employee Profile Page</h1>
}

function AdminPanel() {
  return <h1 className="text-2xl font-bold">Admin Panel Page</h1>
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />

        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/employees/:id" element={<EmployeeProfile />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Route>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter