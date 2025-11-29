"use client"

import type React from "react"
import { Card, CardContent } from "@/components/ui/card"

interface InstructorInfoProps {
  name: string
  bio: string
  expertise: string[]
  imageUrl?: string
}

export const InstructorInfo: React.FC<InstructorInfoProps> = ({ name, bio, expertise, imageUrl }) => {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-2xl">
            👤
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{name}</h3>
            <p className="text-sm text-muted-foreground mb-3">{bio}</p>
            <div className="space-y-2">
              <p className="text-xs font-medium text-foreground">Expertise:</p>
              <div className="flex flex-wrap gap-2">
                {expertise.map((skill) => (
                  <span key={skill} className="px-2 py-1 bg-secondary/20 text-secondary-foreground text-xs rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
