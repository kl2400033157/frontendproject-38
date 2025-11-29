"use client"

import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  change?: number
  icon?: string
  trend?: "up" | "down"
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, icon = "📊", trend }) => {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-2">{value}</p>
            {change !== undefined && (
              <div
                className={`flex items-center gap-1 mt-2 text-sm ${trend === "up" ? "text-green-600" : "text-red-600"}`}
              >
                {trend === "up" ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span>{Math.abs(change)}% vs last month</span>
              </div>
            )}
          </div>
          <div className="text-3xl">{icon}</div>
        </div>
      </CardContent>
    </Card>
  )
}
