"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { AdminSidebar } from "@/components/admin-sidebar"
import { useAuth } from "@/contexts/auth-context"
import { createWebinar, type NewWebinarResource, type NewWebinarVideo } from "@/lib/webinar-storage"

const CATEGORIES = [
  "Technology",
  "Business",
  "Marketing",
  "Design",
  "Leadership",
  "Finance",
  "Health",
  "Education",
]

const STATUS_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "scheduled", label: "Scheduled" },
  { value: "published", label: "Published" },
  { value: "completed", label: "Completed" },
]

export default function CreateWebinarPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  // Form state
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [longDescription, setLongDescription] = useState("")
  const [instructor, setInstructor] = useState("")
  const [instructorBio, setInstructorBio] = useState("")
  const [instructorExpertise, setInstructorExpertise] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [duration, setDuration] = useState("60 minutes")
  const [timezone, setTimezone] = useState("EST")
  const [category, setCategory] = useState("")
  const [level, setLevel] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [maxAttendees, setMaxAttendees] = useState("")
  const [status, setStatus] = useState<"scheduled" | "published" | "completed" | "draft">("scheduled")
  const [resources, setResources] = useState<NewWebinarResource[]>([])
  const [videos, setVideos] = useState<NewWebinarVideo[]>([])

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (!title.trim()) {
      setError("Title is required")
      return
    }
    if (!description.trim()) {
      setError("Description is required")
      return
    }
    if (!instructor.trim()) {
      setError("Instructor name is required")
      return
    }
    if (!date) {
      setError("Date is required")
      return
    }
    if (!time.trim()) {
      setError("Time is required")
      return
    }
    if (!category) {
      setError("Category is required")
      return
    }
    if (!maxAttendees || parseInt(maxAttendees) <= 0) {
      setError("Max attendees must be greater than 0")
      return
    }

    setIsLoading(true)

    try {
      const expertiseArray = instructorExpertise
        .split(",")
        .map((e) => e.trim())
        .filter((e) => e.length > 0)

      createWebinar({
        title: title.trim(),
        description: description.trim(),
        longDescription: longDescription.trim() || undefined,
        instructor: instructor.trim(),
        instructorBio: instructorBio.trim() || undefined,
        instructorExpertise: expertiseArray.length > 0 ? expertiseArray : undefined,
        date,
        time: time.trim(),
        duration: duration.trim() || "60 minutes",
        timezone: timezone.trim() || "EST",
        category,
        level: level.trim() || undefined,
        imageUrl: imageUrl.trim() || undefined,
        maxAttendees: parseInt(maxAttendees),
        status,
        resources,
        videos,
      })

      router.push("/admin/webinars")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create webinar")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex">
      <AdminSidebar />

      <div className="flex-1">
        <div className="p-8 max-w-4xl mx-auto">
          <div className="mb-6">
            <Button variant="outline" asChild className="mb-4">
              <Link href="/admin/webinars">← Back to Webinars</Link>
            </Button>
            <h1 className="text-3xl font-bold">Create New Webinar</h1>
            <p className="text-muted-foreground mt-2">Fill in the details to create a new webinar</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Webinar Details</CardTitle>
              <CardDescription>Enter the information for your webinar</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Basic Information</h3>

                  <div className="space-y-2">
                    <Label htmlFor="title">
                      Title <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="title"
                      placeholder="e.g., Getting Started with React 19"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">
                      Short Description <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Brief description of the webinar..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="longDescription">Detailed Description</Label>
                    <Textarea
                      id="longDescription"
                      placeholder="Full description with details, topics covered, etc..."
                      value={longDescription}
                      onChange={(e) => setLongDescription(e.target.value)}
                      rows={6}
                    />
                  </div>
                </div>

                {/* Instructor Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Instructor Information</h3>

                  <div className="space-y-2">
                    <Label htmlFor="instructor">
                      Instructor Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="instructor"
                      placeholder="e.g., Sarah Chen"
                      value={instructor}
                      onChange={(e) => setInstructor(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="instructorBio">Instructor Bio</Label>
                    <Textarea
                      id="instructorBio"
                      placeholder="Brief bio about the instructor..."
                      value={instructorBio}
                      onChange={(e) => setInstructorBio(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="instructorExpertise">Expertise Areas (comma-separated)</Label>
                    <Input
                      id="instructorExpertise"
                      placeholder="e.g., React, Next.js, TypeScript"
                      value={instructorExpertise}
                      onChange={(e) => setInstructorExpertise(e.target.value)}
                    />
                  </div>
                </div>

                {/* Schedule & Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Schedule & Details</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">
                        Date <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time">
                        Time <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="time"
                        placeholder="e.g., 2:00 PM"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration</Label>
                      <Input
                        id="duration"
                        placeholder="e.g., 60 minutes"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Input
                        id="timezone"
                        placeholder="e.g., EST"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">
                        Category <span className="text-destructive">*</span>
                      </Label>
                      <Select value={category} onValueChange={setCategory} required>
                        <SelectTrigger id="category">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="level">Level</Label>
                      <Input
                        id="level"
                        placeholder="e.g., Beginner to Intermediate"
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="maxAttendees">
                        Max Attendees <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="maxAttendees"
                        type="number"
                        min="1"
                        placeholder="e.g., 500"
                        value={maxAttendees}
                        onChange={(e) => setMaxAttendees(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
                        <SelectTrigger id="status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUS_OPTIONS.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

              {/* Media */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Media (optional)</h3>
                <div className="space-y-2">
                  <Label htmlFor="imageUpload">Upload Card Image</Label>
                  <Input
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0]
                      if (!file) return
                      const dataUrl = await (async () => {
                        const readFile = (f: File) =>
                          new Promise<string>((resolve, reject) => {
                            const r = new FileReader()
                            r.onload = () => resolve(r.result as string)
                            r.onerror = reject
                            r.readAsDataURL(f)
                          })
                        const base = await readFile(file)
                        // Compress via canvas
                        const img = new Image()
                        const asPromise = () =>
                          new Promise<HTMLImageElement>((resolve, reject) => {
                            img.onload = () => resolve(img)
                            img.onerror = reject
                            img.src = base
                          })
                        await asPromise()
                        const maxW = 1200
                        const maxH = 800
                        let { width, height } = img
                        const ratio = Math.min(maxW / width, maxH / height, 1)
                        const targetW = Math.round(width * ratio)
                        const targetH = Math.round(height * ratio)
                        const canvas = document.createElement("canvas")
                        canvas.width = targetW
                        canvas.height = targetH
                        const ctx = canvas.getContext("2d")
                        if (!ctx) return base
                        ctx.drawImage(img, 0, 0, targetW, targetH)
                        return canvas.toDataURL("image/jpeg", 0.8)
                      })()
                      setImageUrl(dataUrl)
                    }}
                  />
                  <p className="text-xs text-muted-foreground">Shown on the webinar card in listings.</p>
                  {imageUrl && (
                    <div className="mt-2 space-y-2">
                      <div className="h-40 w-full overflow-hidden rounded-md border">
                        {/* preview */}
                        <img src={imageUrl} alt="Preview" className="h-full w-full object-cover" />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setImageUrl("")}
                          className="bg-transparent"
                        >
                          Remove Image
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Resources */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Resources (optional)</h3>
                <p className="text-sm text-muted-foreground">Add links to PDFs, PPTs, code, videos, etc.</p>

                <div className="space-y-3">
                  {resources.map((res, idx) => (
                    <div key={idx} className="grid grid-cols-1 md:grid-cols-6 gap-3 border rounded-md p-3">
                      <div className="md:col-span-2 space-y-2">
                        <Label>Title</Label>
                        <Input
                          value={res.title}
                          onChange={(e) => {
                            const next = [...resources]
                            next[idx] = { ...next[idx], title: e.target.value }
                            setResources(next)
                          }}
                          placeholder="e.g., Presentation Slides"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Type</Label>
                        <Select
                          value={res.type}
                          onValueChange={(v) => {
                            const next = [...resources]
                            next[idx] = { ...next[idx], type: v as NewWebinarResource["type"] }
                            setResources(next)
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pdf">PDF</SelectItem>
                            <SelectItem value="ppt">PPT</SelectItem>
                            <SelectItem value="video">Video</SelectItem>
                            <SelectItem value="code">Code</SelectItem>
                            <SelectItem value="document">Document</SelectItem>
                            <SelectItem value="link">Link</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label>URL</Label>
                        <Input
                          value={res.url}
                          onChange={(e) => {
                            const next = [...resources]
                            next[idx] = { ...next[idx], url: e.target.value }
                            setResources(next)
                          }}
                          placeholder="https://... or /files/..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>File Size</Label>
                        <Input
                          value={res.fileSize || ""}
                          onChange={(e) => {
                            const next = [...resources]
                            next[idx] = { ...next[idx], fileSize: e.target.value }
                            setResources(next)
                          }}
                          placeholder="e.g., 12 MB"
                        />
                      </div>
                      <div className="md:col-span-6 space-y-2">
                        <Label>Description</Label>
                        <Input
                          value={res.description || ""}
                          onChange={(e) => {
                            const next = [...resources]
                            next[idx] = { ...next[idx], description: e.target.value }
                            setResources(next)
                          }}
                          placeholder="Optional short description"
                        />
                      </div>
                      <div className="md:col-span-6 flex justify-end">
                        <Button
                          type="button"
                          variant="outline"
                          className="text-destructive bg-transparent"
                          onClick={() => setResources(resources.filter((_, i) => i !== idx))}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      setResources([
                        ...resources,
                        { title: "", type: "pdf", url: "", fileSize: "", description: "" },
                      ])
                    }
                  >
                    + Add Resource
                  </Button>
                </div>
              </div>

              {/* Videos */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">YouTube Videos (optional)</h3>
                <p className="text-sm text-muted-foreground">Add YouTube video links that registered users can watch</p>

                <div className="space-y-3">
                  {videos.map((video, idx) => (
                    <div key={idx} className="grid grid-cols-1 md:grid-cols-4 gap-3 border rounded-md p-3">
                      <div className="space-y-2">
                        <Label>Video Title</Label>
                        <Input
                          value={video.title}
                          onChange={(e) => {
                            const next = [...videos]
                            next[idx] = { ...next[idx], title: e.target.value }
                            setVideos(next)
                          }}
                          placeholder="e.g., Introduction Video"
                        />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label>YouTube URL</Label>
                        <Input
                          value={video.youtubeUrl}
                          onChange={(e) => {
                            const next = [...videos]
                            next[idx] = { ...next[idx], youtubeUrl: e.target.value }
                            setVideos(next)
                          }}
                          placeholder="https://www.youtube.com/watch?v=..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Input
                          value={video.description || ""}
                          onChange={(e) => {
                            const next = [...videos]
                            next[idx] = { ...next[idx], description: e.target.value }
                            setVideos(next)
                          }}
                          placeholder="Optional description"
                        />
                      </div>
                      <div className="md:col-span-4 flex justify-end">
                        <Button
                          type="button"
                          variant="outline"
                          className="text-destructive bg-transparent"
                          onClick={() => setVideos(videos.filter((_, i) => i !== idx))}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      setVideos([
                        ...videos,
                        { title: "", youtubeUrl: "", description: "" },
                      ])
                    }
                  >
                    + Add Video
                  </Button>
                </div>
              </div>

                {error && (
                  <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm">{error}</div>
                )}

                <div className="flex gap-4">
                  <Button type="submit" disabled={isLoading} className="flex-1">
                    {isLoading ? "Creating..." : "Create Webinar"}
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <Link href="/admin/webinars">Cancel</Link>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}



