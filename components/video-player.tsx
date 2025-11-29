"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface VideoPlayerProps {
  title: string
  isLive: boolean
  viewerCount: number
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ title, isLive, viewerCount }) => {
  const [isPlaying, setIsPlaying] = useState(true)

  return (
    <Card className="overflow-hidden">
      <div className="relative bg-black aspect-video flex items-center justify-center">
        {/* Video Player Area */}
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center relative">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition"
          >
            <span className="text-3xl">{isPlaying ? "⏸" : "▶"}</span>
          </button>

          {/* Live Badge */}
          {isLive && (
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              LIVE
            </div>
          )}

          {/* Viewer Count */}
          <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            👥 {viewerCount.toLocaleString()} watching
          </div>

          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
            <h2 className="text-white text-xl font-bold">{title}</h2>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="p-4 space-y-3 border-t border-border">
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
            📢 Ask Question
          </Button>
          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
            ⭐ React
          </Button>
          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
            🔗 Share
          </Button>
        </div>
      </div>
    </Card>
  )
}
