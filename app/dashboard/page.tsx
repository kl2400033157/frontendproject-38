"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data
const REGISTERED_WEBINARS = [
  {
    id: "1",
    title: "Getting Started with React 19",
    instructor: "Sarah Chen",
    date: "2025-11-15",
    time: "2:00 PM",
    status: "upcoming",
  },
  {
    id: "5",
    title: "Leadership in Remote Teams",
    instructor: "Lisa Thompson",
    date: "2025-11-25",
    time: "11:00 AM",
    status: "upcoming",
  },
  {
    id: "7",
    title: "Web Performance Optimization",
    instructor: "James Wilson",
    date: "2025-10-20",
    time: "1:00 PM",
    status: "completed",
  },
]

const STATS = [
  { label: "Webinars Registered", value: "3" },
  { label: "Completed Sessions", value: "1" },
  { label: "Hours Learned", value: "2.5" },
  { label: "Certificates", value: "1" },
]

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Please sign in to access your dashboard</h2>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Here's what's happening with your learning journey</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {STATS.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="saved">Saved</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4 mt-6">
            <div className="space-y-3">
              {REGISTERED_WEBINARS.filter((w) => w.status === "upcoming").map((webinar) => (
                <Card key={webinar.id}>
                  <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{webinar.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{webinar.instructor}</p>
                        <div className="flex gap-4 text-sm">
                          <span>📅 {webinar.date}</span>
                          <span>🕐 {webinar.time}</span>
                        </div>
                      </div>
                      <Button asChild>
                        <Link href={`/webinars/${webinar.id}`}>Join Now</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {REGISTERED_WEBINARS.filter((w) => w.status === "upcoming").length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No upcoming webinars</p>
                <Button asChild>
                  <Link href="/webinars">Browse Webinars</Link>
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4 mt-6">
            <div className="space-y-3">
              {REGISTERED_WEBINARS.filter((w) => w.status === "completed").map((webinar) => (
                <Card key={webinar.id}>
                  <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{webinar.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{webinar.instructor}</p>
                        <div className="flex gap-2">
                          <Badge>Completed</Badge>
                        </div>
                      </div>
                      <Button variant="outline" asChild>
                        <Link href={`/webinars/${webinar.id}/resources`}>View Resources</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {REGISTERED_WEBINARS.filter((w) => w.status === "completed").length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No completed webinars yet</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="saved" className="space-y-4 mt-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground">You haven't saved any webinars yet</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
