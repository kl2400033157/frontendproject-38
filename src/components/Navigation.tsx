"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Menu, X, LogOut, Users } from "lucide-react"

export default function Navigation({ user, onLogout }: any) {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate("/")
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-2xl text-primary">
            <Users className="w-6 h-6" />
            <span>EduHub</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {user ? (
              <>
                <Link to="/dashboard" className="text-foreground hover:text-primary transition">
                  Dashboard
                </Link>
                {user.role === "admin" && (
                  <>
                    <Link to="/admin" className="text-foreground hover:text-primary transition">
                      Admin
                    </Link>
                    <Link to="/admin/create" className="text-foreground hover:text-primary transition">
                      Create Webinar
                    </Link>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-foreground hover:text-primary transition">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {user ? (
              <>
                <Link to="/dashboard" className="block px-4 py-2 text-foreground hover:bg-muted rounded">
                  Dashboard
                </Link>
                {user.role === "admin" && (
                  <>
                    <Link to="/admin" className="block px-4 py-2 text-foreground hover:bg-muted rounded">
                      Admin
                    </Link>
                    <Link to="/admin/create" className="block px-4 py-2 text-foreground hover:bg-muted rounded">
                      Create Webinar
                    </Link>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-destructive hover:bg-muted rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-4 py-2 text-foreground hover:bg-muted rounded">
                  Login
                </Link>
                <Link to="/signup" className="block px-4 py-2 text-foreground hover:bg-muted rounded">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
