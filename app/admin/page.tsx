"use client"

import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatsCard } from "@/components/stats-card"
import { AdminSidebar } from "@/components/admin-sidebar"
import { AdminTable } from "@/components/admin-table"
import { useAuth } from "@/contexts/auth-context"

// Mock data
const STATS = [
  { title: "Total Webinars", value: "24", icon: "🎥", change: 12, trend: "up" as const },
  { title: "Total Users", value: "1,250", icon: "👥", change: 8, trend: "up" as const },
  { title: "Total Registrations", value: "3,847", icon: "📋", change: -3, trend: "down" as const },
  { title: "Revenue", value: "$12,450", icon: "💰", change: 25, trend: "up" as const },
]

const RECENT_WEBINARS = [
  {
    id: 1,
    title: "Getting Started with React 19",
    instructor: "Sarah Chen",
    date: "2025-11-15",
    attendees: 342,
    status: "scheduled",
  },
  {
    id: 2,
    title: "Scaling Your SaaS Business",
    instructor: "Mike Johnson",
    date: "2025-11-18",
    attendees: 216,
    status: "scheduled",
  },
  {
    id: 3,
    title: "AI-Powered Content Marketing",
    instructor: "Emily Rodriguez",
    date: "2025-11-20",
    attendees: 428,
    status: "published",
  },
  {
    id: 4,
    title: "Web Performance Optimization",
    instructor: "James Wilson",
    date: "2025-10-20",
    attendees: 287,
    status: "completed",
  },
]

const RECENT_USERS = [
  { id: 1, name: "John Doe", email: "john@example.com", joined: "2025-11-01", role: "user" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", joined: "2025-10-28", role: "user" },
  { id: 3, name: "Mike Brown", email: "mike@example.com", joined: "2025-10-15", role: "instructor" },
  { id: 4, name: "Sarah Wilson", email: "sarah@example.com", joined: "2025-10-10", role: "user" },
]

export default function AdminPage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Access Denied</h2>
          <p className="text-muted-foreground">Only administrators can access this page</p>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background flex">
      <AdminSidebar />

      <div className="flex-1">
        <div className="p-8 space-y-8">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, {user?.name}!</p>
            </div>
            <Button asChild>
              <Link href="/admin/webinars/new">Create Webinar</Link>
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <StatsCard key={stat.title} {...stat} />
            ))}
          </div>

          {/* Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Recent Webinars</CardTitle>
              </CardHeader>
              <CardContent>
                <AdminTable
                  title=""
                  columns={[
                    { key: "title", label: "Title" },
                    { key: "instructor", label: "Instructor" },
                    {
                      key: "status",
                      label: "Status",
                      render: (status) => (
                        <Badge variant={status === "completed" ? "secondary" : "default"}>{status}</Badge>
                      ),
                    },
                    { key: "attendees", label: "Attendees" },
                  ]}
                  data={RECENT_WEBINARS}
                  actions={(row) => (
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/admin/webinars/${row.id}`}>Edit</Link>
                    </Button>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Users</CardTitle>
              </CardHeader>
              <CardContent>
                <AdminTable
                  title=""
                  columns={[
                    { key: "name", label: "Name" },
                    { key: "email", label: "Email" },
                    {
                      key: "role",
                      label: "Role",
                      render: (role) => <Badge variant="outline">{role}</Badge>,
                    },
                  ]}
                  data={RECENT_USERS}
                  actions={(row) => (
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/admin/users/${row.id}`}>View</Link>
                    </Button>
                  )}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
