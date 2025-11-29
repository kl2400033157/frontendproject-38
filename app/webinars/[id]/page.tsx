"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RegistrationForm } from "@/components/registration-form"
import { InstructorInfo } from "@/components/instructor-info"
import { useAuth } from "@/contexts/auth-context"
import { useParams } from "next/navigation"
import { getWebinarById, getVideos, type Webinar, type WebinarVideo } from "@/lib/webinar-storage"
import { useMemo, useState, useEffect } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Load webinar details from storage so dynamic IDs work

export default function WebinarDetailsPage() {
  const { isAuthenticated, user } = useAuth()
  const params = useParams()
  const webinarId = params.id as string
  const webinar = useMemo(() => getWebinarById(webinarId) as (Webinar & any) | undefined, [webinarId])
  const [videos, setVideos] = useState<WebinarVideo[]>([])
  const [selectedVideoId, setSelectedVideoId] = useState<string>("")
  const [isRegistered, setIsRegistered] = useState(false)

  useEffect(() => {
    if (webinarId) {
      const webinarVideos = getVideos(webinarId)
      setVideos(webinarVideos)
      // Auto-select first video if available
      if (webinarVideos.length > 0 && !selectedVideoId) {
        setSelectedVideoId(webinarVideos[0].id)
      }
      // Check if user is registered
      if (user?.id && typeof window !== "undefined") {
        try {
          const stored = localStorage.getItem("webinarhub_registrations")
          if (stored) {
            const map = JSON.parse(stored) as Record<string, any>
            setIsRegistered(Boolean(map[webinarId]))
          }
        } catch {
          setIsRegistered(false)
        }
      }
    }
  }, [webinarId, user, selectedVideoId])

  if (!webinar) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Webinar not found</h2>
          <Button asChild>
            <Link href="/webinars">Back to Webinars</Link>
          </Button>
        </div>
      </main>
    )
  }
  const registrationProgress = Math.round((webinar.attendees / webinar.maxAttendees) * 100)

  // Convert YouTube URL to embed URL
  const getYoutubeEmbedUrl = (url: string): string => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    const videoId = match && match[2].length === 11 ? match[2] : null
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`
    }
    return url
  }

  const selectedVideo = videos.find((v) => v.id === selectedVideoId)

  const handleRegistration = async (data: any) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Registration data:", data)
        resolve(data)
      }, 1000)
    })
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Please sign in to register</h2>
          <p className="text-muted-foreground mb-4">You need to be logged in to register for webinars</p>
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
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm">
          <Link href="/webinars" className="text-primary hover:underline">
            Webinars
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-muted-foreground">{webinar.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{webinar.title}</h1>
                  <div className="flex flex-wrap gap-2">
                    <Badge>{webinar.category}</Badge>
                    <Badge variant="outline">{webinar.level}</Badge>
                  </div>
                </div>
              </div>
              <p className="text-lg text-muted-foreground">{webinar.description}</p>
            </div>

            {/* Details Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6 text-center">
                  <p className="text-2xl font-bold">📅</p>
                  <p className="text-sm font-medium mt-2">{webinar.date}</p>
                  <p className="text-xs text-muted-foreground">{webinar.time}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <p className="text-2xl font-bold">⏱️</p>
                  <p className="text-sm font-medium mt-2">{webinar.duration}</p>
                  <p className="text-xs text-muted-foreground">Duration</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <p className="text-2xl font-bold">👥</p>
                  <p className="text-sm font-medium mt-2">{webinar.attendees}</p>
                  <p className="text-xs text-muted-foreground">Attending</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <p className="text-2xl font-bold">🌍</p>
                  <p className="text-sm font-medium mt-2">{webinar.timezone}</p>
                  <p className="text-xs text-muted-foreground">Timezone</p>
                </CardContent>
              </Card>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className={`grid w-full ${isRegistered && videos.length > 0 ? "grid-cols-4" : "grid-cols-3"}`}>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="instructor">Instructor</TabsTrigger>
                {isRegistered && videos.length > 0 && <TabsTrigger value="videos">Videos</TabsTrigger>}
                <TabsTrigger value="qa">Q&A</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>About this Webinar</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground whitespace-pre-line">{webinar.longDescription}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>What You'll Learn</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      <li className="flex gap-3">
                        <span>✓</span>
                        <span>Understand the fundamentals and best practices</span>
                      </li>
                      <li className="flex gap-3">
                        <span>✓</span>
                        <span>Learn from industry experts with real-world experience</span>
                      </li>
                      <li className="flex gap-3">
                        <span>✓</span>
                        <span>Get hands-on with practical examples and code</span>
                      </li>
                      <li className="flex gap-3">
                        <span>✓</span>
                        <span>Access resources and slides after the session</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="instructor" className="mt-6">
                <InstructorInfo
                  name={webinar.instructor}
                  bio={webinar.instructorBio || "Instructor bio coming soon."}
                  expertise={webinar.instructorExpertise || []}
                />
              </TabsContent>

              {isRegistered && videos.length > 0 && (
                <TabsContent value="videos" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Webinar Videos</CardTitle>
                      <CardDescription>Watch recorded videos from this webinar</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Select Video</label>
                        <Select value={selectedVideoId} onValueChange={setSelectedVideoId}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a video to watch" />
                          </SelectTrigger>
                          <SelectContent>
                            {videos.map((video) => (
                              <SelectItem key={video.id} value={video.id}>
                                {video.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {selectedVideo && (
                        <div className="space-y-4">
                          <div className="relative w-full aspect-video rounded-lg overflow-hidden border">
                            <iframe
                              src={getYoutubeEmbedUrl(selectedVideo.youtubeUrl)}
                              title={selectedVideo.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="absolute inset-0 w-full h-full"
                            />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-2">{selectedVideo.title}</h3>
                            {selectedVideo.description && (
                              <p className="text-muted-foreground">{selectedVideo.description}</p>
                            )}
                          </div>
                        </div>
                      )}

                      {!selectedVideo && videos.length > 0 && (
                        <p className="text-muted-foreground text-center py-8">
                          Please select a video from the dropdown above
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              )}

              <TabsContent value="qa" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Questions & Answers</CardTitle>
                    <CardDescription>Register to submit and see questions from other attendees</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8 text-muted-foreground">
                      Questions will appear here during and after the webinar
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {webinar.isRegistered ? (
              <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <p className="text-lg font-semibold text-green-900">You're Registered!</p>
                    <p className="text-sm text-green-700">
                      You'll receive a reminder email 30 minutes before the webinar starts.
                    </p>
                    <Button className="w-full bg-transparent" variant="outline">
                      Add to Calendar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <RegistrationForm webinarId={webinar.id} onSubmit={handleRegistration} />
            )}

            {/* Capacity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Capacity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{webinar.attendees} registered</span>
                    <span>{webinar.maxAttendees} spots</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div className="bg-primary h-full" style={{ width: `${registrationProgress}%` }} />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  {webinar.maxAttendees - webinar.attendees} spots remaining
                </p>
              </CardContent>
            </Card>

            {/* Share */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Share</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    Twitter
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    LinkedIn
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
