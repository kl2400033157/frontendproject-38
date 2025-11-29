"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

const ADMIN_MENU = [
  { href: "/admin", label: "Overview", icon: "📊" },
  { href: "/admin/webinars", label: "Webinars", icon: "🎥" },
  { href: "/admin/users", label: "Users", icon: "👥" },
  { href: "/admin/analytics", label: "Analytics", icon: "📈" },
  { href: "/admin/settings", label: "Settings", icon: "⚙️" },
]

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex w-64 border-r border-border bg-muted/30 flex-col">
      <div className="p-6">
        <h2 className="font-bold text-lg">Admin Panel</h2>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {ADMIN_MENU.map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant={pathname === item.href ? "default" : "ghost"}
              className="w-full justify-start gap-3"
              asChild
            >
              <span>
                <span>{item.icon}</span>
                {item.label}
              </span>
            </Button>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
