import { Navigate, Route, Routes } from "react-router"
import Login from "./pages/auth/login"
import Register from "./pages/auth/register"
import DashboardLayout from "./components/sharedLayout/dashboardLayout"
import Dashboard from "./pages/main/dashboard/dashboard"
import Note from "./pages/main/note/Note"
 "./components/dashboardLayout"
 import  { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<DashboardLayout />} >
          <Route index element={<Dashboard />} />
          <Route path=":id" element={<Note />} />
        </Route>
      </Routes>
      <Toaster />
    </>
  )
}
export default App
