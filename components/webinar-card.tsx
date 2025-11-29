"use client"

import type React from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"

interface WebinarCardProps {
  id: string
  title: string
  description: string
  instructor: string
  date: string
  time: string
  category: string
  attendees: number
  imageUrl?: string
  isRegistered?: boolean
}

export const WebinarCard: React.FC<WebinarCardProps> = ({
  id,
  title,
  description,
  instructor,
  date,
  time,
  category,
  attendees,
  imageUrl,
  isRegistered = false,
}) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {imageUrl ? (
        <div className="h-40 overflow-hidden">
          <img src={imageUrl} alt={title} className="h-full w-full object-cover" />
        </div>
      ) : (
        <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <div className="text-4xl">📚</div>
        </div>
      )}
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge variant="secondary">{category}</Badge>
          {isRegistered && <Badge className="bg-green-600">Registered</Badge>}
        </div>
        <h3 className="text-lg font-semibold line-clamp-2">{title}</h3>
        <CardDescription className="text-sm">{instructor}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>

        <div className="flex flex-col gap-2 text-xs text-muted-foreground">
          <div>
            📅 {date} at {time}
          </div>
          <div>👥 {attendees} attending</div>
        </div>

        <Button className="w-full" asChild>
          <Link href={`/webinars/${id}`}>{isRegistered ? "View Details" : "Register"}</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
