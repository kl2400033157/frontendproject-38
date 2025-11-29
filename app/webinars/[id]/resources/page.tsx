"use client"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getResources, getWebinarById, type WebinarResource, incrementResourceDownload } from "@/lib/webinar-storage"
import { useAuth } from "@/contexts/auth-context"

// resources are loaded from storage per webinar id

const Q_AND_A = [
  {
    question: "What browsers support the new React 19 features?",
    answer:
      "All modern browsers support React 19. For older browser support, you may need polyfills for certain features.",
    askedBy: "John Doe",
    votes: 24,
  },
  {
    question: "Can I use React 19 with Next.js 15?",
    answer: "Yes, Next.js 15 is fully compatible with React 19 and includes optimizations for the new features.",
    askedBy: "Jane Smith",
    votes: 18,
  },
  {
    question: "How do Server Components impact performance?",
    answer:
      "Server Components significantly reduce bundle size and improve initial page load times by running on the server.",
    askedBy: "Mike Brown",
    votes: 31,
  },
]

export default function ResourcesPage() {
  const { isAuthenticated } = useAuth()
  const params = useParams()
  const router = useRouter()
  const webinarId = params.id as string

  // Check registration status from localStorage
  let isRegistered = false
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("webinarhub_registrations")
      if (stored) {
        const map = JSON.parse(stored) as Record<string, any>
        isRegistered = Boolean(map[webinarId])
      }
    } catch {}
  }

  const webinar = getWebinarById(webinarId)
  const resources: WebinarResource[] = getResources(webinarId)

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Please sign in to access resources</h2>
          <Button asChild>
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Button variant="outline" className="mb-4 bg-transparent" onClick={() => router.back()}>
            ← Back
          </Button>
          <h1 className="text-3xl font-bold mb-2">Resources & Materials</h1>
          <p className="text-muted-foreground">Download slides, recordings, and code from this webinar</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="resources" className="w-full">
          <TabsList>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="qa">Q&A</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>

          {/* Resources Tab */}
          <TabsContent value="resources" className="mt-8">
            <div className="space-y-6">
              {!isRegistered ? (
                <Card>
                  <CardHeader>
                    <CardTitle>Register to Access Resources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Resources are available to registered attendees. Please register for this webinar to download
                      materials.
                    </p>
                    <Button asChild>
                      <Link href={`/webinars/${webinarId}`}>Go to Webinar</Link>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div>
                  <h2 className="text-2xl font-semibold mb-4">Downloadable Resources</h2>
                  {resources.length === 0 ? (
                    <p className="text-muted-foreground">No resources uploaded yet.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {resources.map((resource) => (
                        <div key={resource.id} className="flex flex-col gap-3 border rounded-md p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-medium">{resource.title}</p>
                              {resource.description && (
                                <p className="text-sm text-muted-foreground">{resource.description}</p>
                              )}
                            </div>
                            <span className="text-xs px-2 py-1 rounded bg-secondary/20 capitalize">{resource.type}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{resource.fileSize || ""}</span>
                            <span>{(resource.downloadCount ?? 0)} downloads</span>
                          </div>
                          <div className="flex justify-end">
                            <Button size="sm" onClick={() => incrementResourceDownload(webinarId, resource.id)} asChild>
                              <a href={resource.url} target="_blank" rel="noreferrer">Download</a>
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* External Links */}
              <Card>
                <CardHeader>
                  <CardTitle>Useful Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <a href="#" className="flex items-center gap-2 text-primary hover:underline">
                    🔗 React 19 Official Documentation
                  </a>
                  <a href="#" className="flex items-center gap-2 text-primary hover:underline">
                    🔗 Next.js 15 Release Notes
                  </a>
                  <a href="#" className="flex items-center gap-2 text-primary hover:underline">
                    🔗 GitHub Repository with Examples
                  </a>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Q&A Tab */}
          <TabsContent value="qa" className="mt-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold mb-4">Questions & Answers</h2>
              {Q_AND_A.map((item, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="text-lg">{item.question}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{item.answer}</p>
                    <div className="flex justify-between items-center pt-4 border-t border-border">
                      <span className="text-sm text-muted-foreground">Answered by {item.askedBy}</span>
                      <Button size="sm" variant="outline">
                        👍 {item.votes} Helpful
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes" className="mt-8">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-12 text-muted-foreground">
                  <p>No notes available yet</p>
                  <p className="text-sm">Share your notes with other attendees (coming soon)</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
