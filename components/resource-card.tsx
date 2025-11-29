"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ResourceCardProps {
  title: string
  description: string
  type: "slides" | "video" | "document" | "code"
  uploadedDate: string
  downloadCount: number
  fileSize?: string
}

const RESOURCE_ICONS: Record<string, string> = {
  slides: "📊",
  video: "🎥",
  document: "📄",
  code: "💻",
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  title,
  description,
  type,
  uploadedDate,
  downloadCount,
  fileSize,
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">{RESOURCE_ICONS[type]}</span>
              {title}
            </CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <Badge variant="outline" className="capitalize">
            {type}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Uploaded {uploadedDate}</span>
          <span>{downloadCount} downloads</span>
        </div>
        {fileSize && <div className="text-xs text-muted-foreground">Size: {fileSize}</div>}
        <Button className="w-full bg-transparent" variant="outline">
          Download
        </Button>
      </CardContent>
    </Card>
  )
}
