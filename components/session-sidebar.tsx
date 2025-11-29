"use client"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface SessionSidebarProps {
  instructorName: string
  instructorBio: string
  sessionDuration: string
  remainingTime: string
}

export const SessionSidebar: React.FC<SessionSidebarProps> = ({
  instructorName,
  instructorBio,
  sessionDuration,
  remainingTime,
}) => {
  return (
    <div className="space-y-4">
      {/* Remaining Time */}
      <Card className="bg-primary/10 border-primary/20">
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-sm font-medium text-muted-foreground mb-1">Remaining Time</p>
            <p className="text-3xl font-bold text-primary">{remainingTime}</p>
            <p className="text-xs text-muted-foreground mt-2">of {sessionDuration}</p>
          </div>
        </CardContent>
      </Card>

      {/* Instructor Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Instructor</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-xl">👤</div>
            <div>
              <p className="font-semibold text-sm">{instructorName}</p>
              <p className="text-xs text-muted-foreground">Instructor</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{instructorBio}</p>
        </CardContent>
      </Card>

      {/* Agenda */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Today's Agenda</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Introduction & Overview</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">●</span>
              <span className="font-medium">Core Concepts (Current)</span>
            </li>
            <li className="flex gap-2">
              <span>●</span>
              <span>Live Demo</span>
            </li>
            <li className="flex gap-2">
              <span>●</span>
              <span>Q&A Session</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Recording Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start gap-2">
            <span className="text-lg">🎥</span>
            <div>
              <p className="text-sm font-medium">Recording</p>
              <p className="text-xs text-muted-foreground">
                This session is being recorded. You'll receive access to the recording after it ends.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
