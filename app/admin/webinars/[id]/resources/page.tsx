"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { addResource, deleteResource, getResources, type WebinarResource } from "@/lib/webinar-storage"

const TYPES = [
  { value: "pdf", label: "PDF" },
  { value: "ppt", label: "PPT" },
  { value: "video", label: "Video" },
  { value: "code", label: "Code" },
  { value: "document", label: "Document" },
  { value: "link", label: "Link" },
]

export default function AdminWebinarResourcesPage() {
  const { user, isAuthenticated } = useAuth()
  const params = useParams()
  const router = useRouter()
  const webinarId = params.id as string

  const [items, setItems] = useState<WebinarResource[]>([])
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [type, setType] = useState<WebinarResource["type"]>("pdf")
  const [url, setUrl] = useState("")
  const [fileSize, setFileSize] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    setItems(getResources(webinarId))
  }, [webinarId])

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Access Denied</h2>
        </div>
      </main>
    )
  }

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!title.trim()) return setError("Title is required")
    if (!url.trim()) return setError("URL is required")
    setIsLoading(true)
    const res = addResource(webinarId, {
      title: title.trim(),
      description: description.trim() || undefined,
      type,
      url: url.trim(),
      fileSize: fileSize.trim() || undefined,
    })
    if (res) {
      setItems(getResources(webinarId))
      setTitle("")
      setDescription("")
      setUrl("")
      setFileSize("")
      setType("pdf")
    } else {
      setError("Failed to add resource")
    }
    setIsLoading(false)
  }

  const handleDelete = (id: string) => {
    if (confirm("Delete this resource?")) {
      const ok = deleteResource(webinarId, id)
      if (ok) setItems(getResources(webinarId))
    }
  }

  return (
    <main className="min-h-screen bg-background flex">
      <AdminSidebar />
      <div className="flex-1">
        <div className="p-8 max-w-5xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Manage Resources</h1>
              <p className="text-muted-foreground">Add links to PDFs, PPTs, code, videos and more</p>
            </div>
            <Button variant="outline" className="bg-transparent" onClick={() => router.push(`/admin/webinars`)}>
              Back
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Add Resource</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <Select value={type} onValueChange={(v) => setType(v as WebinarResource["type"]) }>
                    <SelectTrigger id="type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TYPES.map((t) => (
                        <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="url">Resource URL</Label>
                  <Input id="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://... or /files/..." required />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Optional short description" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="size">File Size</Label>
                  <Input id="size" value={fileSize} onChange={(e) => setFileSize(e.target.value)} placeholder="e.g., 12 MB (optional)" />
                </div>
                {error && <div className="md:col-span-2 p-3 rounded-md bg-destructive/10 text-destructive text-sm">{error}</div>}
                <div className="md:col-span-2">
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? "Adding..." : "Add Resource"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Existing Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {items.length === 0 && <p className="text-muted-foreground">No resources yet</p>}
              {items.map((res) => (
                <div key={res.id} className="flex items-center justify-between gap-4 border rounded-md p-3">
                  <div className="space-y-1">
                    <p className="font-medium">{res.title} <span className="text-xs text-muted-foreground">({res.type.toUpperCase()})</span></p>
                    {res.description && <p className="text-sm text-muted-foreground">{res.description}</p>}
                    <a href={res.url} target="_blank" className="text-sm text-primary hover:underline break-all">{res.url}</a>
                  </div>
                  <div className="flex items-center gap-2">
                    {res.fileSize && <span className="text-xs text-muted-foreground">{res.fileSize}</span>}
                    <Button size="sm" variant="outline" className="text-destructive bg-transparent" onClick={() => handleDelete(res.id)}>Delete</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}







