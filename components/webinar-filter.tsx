"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"

interface WebinarFilterProps {
  onSearch: (query: string) => void
  onCategoryChange: (category: string) => void
  onSortChange: (sort: string) => void
}

const CATEGORIES = ["All", "Technology", "Business", "Marketing", "Design", "Leadership"]
const SORT_OPTIONS = ["Upcoming", "Popular", "Most Attended"]

export const WebinarFilter: React.FC<WebinarFilterProps> = ({ onSearch, onCategoryChange, onSortChange }) => {
  return (
    <div className="space-y-4">
      <Input placeholder="Search webinars..." onChange={(e) => onSearch(e.target.value)} className="w-full" />

      <div className="flex flex-col sm:flex-row gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Category</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {CATEGORIES.map((cat) => (
              <DropdownMenuItem key={cat} onClick={() => onCategoryChange(cat)}>
                {cat}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Sort</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {SORT_OPTIONS.map((sort) => (
              <DropdownMenuItem key={sort} onClick={() => onSortChange(sort)}>
                {sort}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
