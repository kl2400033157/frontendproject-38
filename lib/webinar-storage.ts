export interface WebinarResource {
  id: string
  title: string
  description?: string
  type: "pdf" | "ppt" | "video" | "link" | "code" | "document"
  url: string
  fileSize?: string
  uploadedDate: string
  downloadCount?: number
}

export interface WebinarVideo {
  id: string
  title: string
  youtubeUrl: string
  description?: string
}

export interface NewWebinarResource {
  title: string
  description?: string
  type: "pdf" | "ppt" | "video" | "link" | "code" | "document"
  url: string
  fileSize?: string
}

export interface NewWebinarVideo {
  title: string
  youtubeUrl: string
  description?: string
}

export interface Webinar {
  id: string
  title: string
  description: string
  longDescription?: string
  instructor: string
  instructorBio?: string
  instructorExpertise?: string[]
  date: string
  time: string
  duration?: string
  timezone?: string
  category: string
  level?: string
  imageUrl?: string
  attendees: number
  maxAttendees: number
  status: "scheduled" | "published" | "completed" | "draft"
  createdAt?: string
  updatedAt?: string
  resources?: WebinarResource[]
  videos?: WebinarVideo[]
}

interface CreateWebinarData {
  title: string
  description: string
  longDescription?: string
  instructor: string
  instructorBio?: string
  instructorExpertise?: string[]
  date: string
  time: string
  duration?: string
  timezone?: string
  category: string
  level?: string
  imageUrl?: string
  maxAttendees: number
  status?: "scheduled" | "published" | "completed" | "draft"
  resources?: NewWebinarResource[]
  videos?: NewWebinarVideo[]
}

// Storage key
const STORAGE_KEY_WEBINARS = "webinarhub_webinars"

// Default webinars for initial setup
const DEFAULT_WEBINARS: Webinar[] = [
  {
    id: "1",
    title: "Getting Started with React 19",
    description: "Learn the latest features and best practices in React 19",
    longDescription: `React 19 introduces powerful new features that will transform how you build modern web applications. In this comprehensive webinar, we'll explore:

- New Server Components and their use cases
- Improved form handling and state management
- Performance optimizations and compiler support
- Migrating existing React projects to React 19
- Best practices and common pitfalls

Whether you're a beginner or an experienced React developer, you'll walk away with practical knowledge you can apply immediately to your projects.`,
    instructor: "Sarah Chen",
    instructorBio: "Senior React Engineer with 10+ years of experience",
    instructorExpertise: ["React", "Next.js", "TypeScript", "Performance Optimization"],
    date: "2025-11-15",
    time: "2:00 PM",
    duration: "90 minutes",
    timezone: "EST",
    category: "Technology",
    level: "Beginner to Intermediate",
    attendees: 342,
    maxAttendees: 500,
    status: "scheduled",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Scaling Your SaaS Business",
    description: "Strategies for sustainable growth and market expansion",
    longDescription: `Discover proven strategies to scale your SaaS business from startup to enterprise. Topics include:

- Market validation and product-market fit
- Building scalable infrastructure
- Sales and marketing strategies
- Team building and organizational growth
- Funding and financial management`,
    instructor: "Mike Johnson",
    instructorBio: "SaaS entrepreneur and growth advisor",
    instructorExpertise: ["Business Strategy", "Growth", "Sales", "Team Building"],
    date: "2025-11-18",
    time: "1:00 PM",
    duration: "60 minutes",
    timezone: "EST",
    category: "Business",
    level: "Intermediate to Advanced",
    attendees: 216,
    maxAttendees: 300,
    status: "scheduled",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "AI-Powered Content Marketing",
    description: "Leverage AI tools to create engaging content at scale",
    instructor: "Emily Rodriguez",
    date: "2025-11-20",
    time: "3:00 PM",
    category: "Marketing",
    attendees: 428,
    maxAttendees: 500,
    status: "published",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Design Systems 101",
    description: "Build scalable and maintainable design systems",
    instructor: "Alex Park",
    date: "2025-11-22",
    time: "10:00 AM",
    category: "Design",
    attendees: 287,
    maxAttendees: 400,
    status: "scheduled",
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Leadership in Remote Teams",
    description: "Effective strategies for managing distributed teams",
    instructor: "Lisa Thompson",
    date: "2025-11-25",
    time: "11:00 AM",
    category: "Leadership",
    attendees: 195,
    maxAttendees: 250,
    status: "scheduled",
    createdAt: new Date().toISOString(),
  },
  {
    id: "6",
    title: "Advanced Next.js Patterns",
    description: "Master advanced patterns and performance optimization",
    instructor: "David Kim",
    date: "2025-11-28",
    time: "2:00 PM",
    category: "Technology",
    attendees: 358,
    maxAttendees: 500,
    status: "scheduled",
    createdAt: new Date().toISOString(),
  },
]

// Initialize storage with default webinars
const initializeStorage = (): Webinar[] => {
  if (typeof window === "undefined") return DEFAULT_WEBINARS

  const stored = localStorage.getItem(STORAGE_KEY_WEBINARS)
  if (stored) {
    try {
      return JSON.parse(stored) as Webinar[]
    } catch {
      return DEFAULT_WEBINARS
    }
  }

  // Initialize with default webinars
  localStorage.setItem(STORAGE_KEY_WEBINARS, JSON.stringify(DEFAULT_WEBINARS))
  return DEFAULT_WEBINARS
}

// Get all webinars
export const getWebinars = (): Webinar[] => {
  return initializeStorage()
}

// Get webinar by ID
export const getWebinarById = (id: string): Webinar | undefined => {
  const webinars = getWebinars()
  return webinars.find((w) => w.id === id)
}

// Create new webinar
export const createWebinar = (data: CreateWebinarData): Webinar => {
  const webinars = getWebinars()

  const newWebinar: Webinar = {
    id: `webinar-${Date.now()}`,
    title: data.title,
    description: data.description,
    longDescription: data.longDescription,
    instructor: data.instructor,
    instructorBio: data.instructorBio,
    instructorExpertise: data.instructorExpertise,
    date: data.date,
    time: data.time,
    duration: data.duration || "60 minutes",
    timezone: data.timezone || "EST",
    category: data.category,
    level: data.level,
    imageUrl: data.imageUrl,
    attendees: 0,
    maxAttendees: data.maxAttendees,
    status: data.status || "draft",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    resources: (data.resources || []).map((r) => ({
      id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: r.title,
      description: r.description,
      type: r.type,
      url: r.url,
      fileSize: r.fileSize,
      uploadedDate: new Date().toISOString(),
      downloadCount: 0,
    })),
    videos: (data.videos || []).map((v) => ({
      id: `video-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: v.title,
      youtubeUrl: v.youtubeUrl,
      description: v.description,
    })),
  }

  webinars.push(newWebinar)
  localStorage.setItem(STORAGE_KEY_WEBINARS, JSON.stringify(webinars))
  return newWebinar
}

// Update webinar
export const updateWebinar = (id: string, data: Partial<CreateWebinarData>): Webinar | null => {
  const webinars = getWebinars()
  const index = webinars.findIndex((w) => w.id === id)

  if (index === -1) return null

  webinars[index] = {
    ...webinars[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }

  localStorage.setItem(STORAGE_KEY_WEBINARS, JSON.stringify(webinars))
  return webinars[index]
}

// Delete webinar
export const deleteWebinar = (id: string): boolean => {
  const webinars = getWebinars()
  const filtered = webinars.filter((w) => w.id !== id)

  if (filtered.length === webinars.length) return false

  localStorage.setItem(STORAGE_KEY_WEBINARS, JSON.stringify(filtered))
  return true
}

// Resources helpers
export const getResources = (webinarId: string): WebinarResource[] => {
  const webinar = getWebinarById(webinarId)
  return webinar?.resources ?? []
}

export const addResource = (
  webinarId: string,
  resource: Omit<WebinarResource, "id" | "uploadedDate" | "downloadCount">,
): WebinarResource | null => {
  const webinars = getWebinars()
  const index = webinars.findIndex((w) => w.id === webinarId)
  if (index === -1) return null
  const newRes: WebinarResource = {
    id: `res-${Date.now()}`,
    uploadedDate: new Date().toISOString(),
    downloadCount: 0,
    ...resource,
  }
  webinars[index].resources = webinars[index].resources || []
  webinars[index].resources!.push(newRes)
  localStorage.setItem(STORAGE_KEY_WEBINARS, JSON.stringify(webinars))
  return newRes
}

export const deleteResource = (webinarId: string, resourceId: string): boolean => {
  const webinars = getWebinars()
  const index = webinars.findIndex((w) => w.id === webinarId)
  if (index === -1) return false
  const before = webinars[index].resources?.length ?? 0
  webinars[index].resources = (webinars[index].resources ?? []).filter((r) => r.id !== resourceId)
  const after = webinars[index].resources.length
  if (after === before) return false
  localStorage.setItem(STORAGE_KEY_WEBINARS, JSON.stringify(webinars))
  return true
}

export const incrementResourceDownload = (webinarId: string, resourceId: string): void => {
  const webinars = getWebinars()
  const wi = webinars.findIndex((w) => w.id === webinarId)
  if (wi === -1) return
  const ri = (webinars[wi].resources ?? []).findIndex((r) => r.id === resourceId)
  if (ri === -1) return
  const current = webinars[wi].resources![ri].downloadCount ?? 0
  webinars[wi].resources![ri].downloadCount = current + 1
  localStorage.setItem(STORAGE_KEY_WEBINARS, JSON.stringify(webinars))
}

// Videos helpers
export const getVideos = (webinarId: string): WebinarVideo[] => {
  const webinar = getWebinarById(webinarId)
  return webinar?.videos ?? []
}

// Initialize on import
if (typeof window !== "undefined") {
  initializeStorage()
}
