"use client"

import { useState } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Navigation from "./components/Navigation"
import LandingPage from "./pages/LandingPage"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import UserDashboard from "./pages/UserDashboard"
import WebinarDetails from "./pages/WebinarDetails"
import LiveSession from "./pages/LiveSession"
import Resources from "./pages/Resources"
import AdminDashboard from "./pages/AdminDashboard"
import AdminWebinars from "./pages/AdminWebinars"
import CreateWebinar from "./pages/CreateWebinar"

function App() {
  const [user, setUser] = useState<any>(null)

  const handleLogin = (userData: any) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <BrowserRouter>
      <Navigation user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/signup" element={<SignupPage onLogin={handleLogin} />} />
        <Route path="/dashboard" element={user ? <UserDashboard user={user} /> : <Navigate to="/login" />} />
        <Route path="/webinar/:id" element={user ? <WebinarDetails user={user} /> : <Navigate to="/login" />} />
        <Route path="/live/:id" element={user ? <LiveSession user={user} /> : <Navigate to="/login" />} />
        <Route path="/resources/:id" element={user ? <Resources user={user} /> : <Navigate to="/login" />} />
        <Route
          path="/admin"
          element={user?.role === "admin" ? <AdminDashboard user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/webinars"
          element={user?.role === "admin" ? <AdminWebinars user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/create"
          element={user?.role === "admin" ? <CreateWebinar user={user} /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
