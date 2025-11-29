"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { AdminSidebar } from "@/components/admin-sidebar"
import { AdminTable } from "@/components/admin-table"
import { useAuth } from "@/contexts/auth-context"
import { getWebinars, deleteWebinar, type Webinar } from "@/lib/webinar-storage"

export default function AdminWebinarsPage() {
  const { user, isAuthenticated } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [webinars, setWebinars] = useState<Webinar[]>([])
  const [filteredWebinars, setFilteredWebinars] = useState<Webinar[]>([])

  useEffect(() => {
    const allWebinars = getWebinars()
    setWebinars(allWebinars)
    setFilteredWebinars(allWebinars)
  }, [])

  useEffect(() => {
    const filtered = webinars.filter(
      (w) =>
        w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.instructor.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    setFilteredWebinars(filtered)
  }, [searchQuery, webinars])

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this webinar?")) {
      const success = deleteWebinar(id)
      if (success) {
        const updated = getWebinars()
        setWebinars(updated)
      }
    }
  }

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
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Manage Webinars</h1>
            <Button asChild>
              <Link href="/admin/webinars/new">Create Webinar</Link>
            </Button>
          </div>

          {/* Search */}
          <Input
            placeholder="Search webinars..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {/* Table */}
          <AdminTable
            title=""
            columns={[
              { key: "title", label: "Title" },
              { key: "instructor", label: "Instructor" },
              { key: "date", label: "Date" },
              {
                key: "attendees",
                label: "Attendees",
                render: (_attendees, row) => `${row.attendees}/${row.maxAttendees}`,
              },
              {
                key: "status",
                label: "Status",
                render: (status) => <Badge variant={status === "completed" ? "secondary" : "default"}>{status}</Badge>,
              },
            ]}
            data={filteredWebinars}
            actions={(row) => (
              <div className="flex gap-2">
                <Button size="sm" variant="outline" asChild>
                  <Link href={`/admin/webinars/${row.id}/resources`}>Resources</Link>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-destructive bg-transparent"
                  onClick={() => handleDelete(row.id)}
                >
                  Delete
                </Button>
              </div>
            )}
          />
        </div>
      </div>
    </main>
  )
}
