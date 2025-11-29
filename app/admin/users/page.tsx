"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { AdminSidebar } from "@/components/admin-sidebar"
import { AdminTable } from "@/components/admin-table"
import { useAuth } from "@/contexts/auth-context"

const ALL_USERS = [
  { id: 1, name: "John Doe", email: "john@example.com", joined: "2025-11-01", role: "user", status: "active" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", joined: "2025-10-28", role: "user", status: "active" },
  { id: 3, name: "Mike Brown", email: "mike@example.com", joined: "2025-10-15", role: "instructor", status: "active" },
  { id: 4, name: "Sarah Wilson", email: "sarah@example.com", joined: "2025-10-10", role: "user", status: "inactive" },
  { id: 5, name: "Tom Harris", email: "tom@example.com", joined: "2025-09-25", role: "user", status: "active" },
]

export default function AdminUsersPage() {
  const { user, isAuthenticated } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredUsers, setFilteredUsers] = useState(ALL_USERS)

  React.useEffect(() => {
    const filtered = ALL_USERS.filter(
      (u) =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    setFilteredUsers(filtered)
  }, [searchQuery])

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Access Denied</h2>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background flex">
      <AdminSidebar />

      <div className="flex-1">
        <div className="p-8 space-y-6">
          {/* Header */}
          <h1 className="text-3xl font-bold">Manage Users</h1>

          {/* Search */}
          <Input placeholder="Search users..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />

          {/* Table */}
          <AdminTable
            title=""
            columns={[
              { key: "name", label: "Name" },
              { key: "email", label: "Email" },
              { key: "joined", label: "Joined" },
              {
                key: "role",
                label: "Role",
                render: (role) => <Badge variant="outline">{role}</Badge>,
              },
              {
                key: "status",
                label: "Status",
                render: (status) => <Badge variant={status === "active" ? "default" : "secondary"}>{status}</Badge>,
              },
            ]}
            data={filteredUsers}
            actions={(row) => (
              <Button size="sm" variant="outline" asChild>
                <Link href={`/admin/users/${row.id}`}>View</Link>
              </Button>
            )}
          />
        </div>
      </div>
    </main>
  )
}
