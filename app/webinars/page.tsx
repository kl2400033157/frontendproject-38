"use client"

import React, { useState, useEffect } from "react"
import { WebinarCard } from "@/components/webinar-card"
import { WebinarFilter } from "@/components/webinar-filter"
import { useAuth } from "@/contexts/auth-context"
import { getWebinars, type Webinar } from "@/lib/webinar-storage"

export default function WebinarsPage() {
  const { isAuthenticated } = useAuth()
  const [filteredWebinars, setFilteredWebinars] = useState<Webinar[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("Upcoming")

  useEffect(() => {
    const allWebinars = getWebinars()
    // Only show published and scheduled webinars on public page
    const publicWebinars = allWebinars.filter(
      (w) => w.status === "published" || w.status === "scheduled"
    )
    setFilteredWebinars(publicWebinars)
  }, [])

  React.useEffect(() => {
    const allWebinars = getWebinars()
    let filtered = allWebinars.filter(
      (w) => w.status === "published" || w.status === "scheduled"
    )

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (w) =>
          w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.instructor.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter((w) => w.category === selectedCategory)
    }

    // Sort
    if (sortBy === "Popular") {
      filtered = filtered.sort((a, b) => b.attendees - a.attendees)
    } else if (sortBy === "Most Attended") {
      filtered = filtered.sort((a, b) => b.attendees - a.attendees)
    }

    setFilteredWebinars(filtered)
  }, [searchQuery, selectedCategory, sortBy])

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Please sign in to view webinars</h2>
          <p className="text-muted-foreground">Create an account or log in to browse and register for webinars</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-3xl font-bold mb-2">Upcoming Webinars</h1>
          <p className="text-muted-foreground">Discover and register for world-class learning experiences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1">
            <WebinarFilter onSearch={setSearchQuery} onCategoryChange={setSelectedCategory} onSortChange={setSortBy} />
          </div>

          {/* Webinar Grid */}
          <div className="lg:col-span-3">
            {filteredWebinars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredWebinars.map((webinar) => (
                  <WebinarCard
                    key={webinar.id}
                    id={webinar.id}
                    title={webinar.title}
                    description={webinar.description}
                    instructor={webinar.instructor}
                    date={webinar.date}
                    time={webinar.time}
                    category={webinar.category}
                    attendees={webinar.attendees}
                    imageUrl={webinar.imageUrl}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No webinars found matching your criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
