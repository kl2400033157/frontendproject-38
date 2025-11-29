"use client"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { VideoPlayer } from "@/components/video-player"
import { LiveChat } from "@/components/live-chat"
import { SessionSidebar } from "@/components/session-sidebar"
import { useAuth } from "@/contexts/auth-context"

export default function LiveSessionPage() {
  const { isAuthenticated } = useAuth()
  const params = useParams()
  const router = useRouter()
  const webinarId = params.id as string

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Please sign in to join</h2>
          <Button onClick={() => router.push("/login")}>Sign In</Button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background py-6">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Live Session</h1>
          <Button variant="outline" onClick={() => router.back()}>
            ← Back
          </Button>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video & Chat */}
          <div className="lg:col-span-2 space-y-6">
            <VideoPlayer title="Getting Started with React 19" isLive={true} viewerCount={342} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LiveChat webinarTitle="Getting Started with React 19" />

              {/* Resources Panel */}
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-3">Resources</h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="text-sm text-primary hover:underline">
                        📄 Presentation Slides
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-sm text-primary hover:underline">
                        💻 Code Examples
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-sm text-primary hover:underline">
                        📚 Reading Materials
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-3">Attendees (342)</h3>
                  <div className="flex -space-x-2">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full bg-primary/30 border border-background flex items-center justify-center text-xs font-medium"
                      >
                        {String.fromCharCode(65 + i)}
                      </div>
                    ))}
                    <div className="h-8 w-8 rounded-full bg-muted border border-background flex items-center justify-center text-xs text-muted-foreground">
                      +337
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <SessionSidebar
            instructorName="Sarah Chen"
            instructorBio="Senior React Engineer with 10+ years of experience"
            sessionDuration="90 minutes"
            remainingTime="45:32"
          />
        </div>
      </div>
    </main>
  )
}
