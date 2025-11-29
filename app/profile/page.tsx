"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { changePassword, updateUserName } from "@/lib/auth-storage"

export default function ProfilePage() {
  const router = useRouter()
  const { user, isAuthenticated, updateProfile } = useAuth()

  const [displayName, setDisplayName] = useState(user?.name ?? "")
  const [savingName, setSavingName] = useState(false)
  const [nameMsg, setNameMsg] = useState("")

  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [savingPwd, setSavingPwd] = useState(false)
  const [pwdMsg, setPwdMsg] = useState("")

  if (!isAuthenticated || !user) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Please sign in to view your profile</h2>
          <Button onClick={() => router.push("/login")}>Sign In</Button>
        </div>
      </main>
    )
  }

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault()
    setNameMsg("")
    if (!displayName.trim()) {
      setNameMsg("Name cannot be empty")
      return
    }
    setSavingName(true)
    const updated = updateUserName(user.id, displayName.trim())
    if (updated) {
      updateProfile({ name: updated.name })
      setNameMsg("Name updated successfully")
    } else {
      setNameMsg("Failed to update name")
    }
    setSavingName(false)
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPwdMsg("")
    if (newPassword.length < 8) {
      setPwdMsg("New password must be at least 8 characters")
      return
    }
    if (newPassword !== confirmPassword) {
      setPwdMsg("Passwords do not match")
      return
    }
    setSavingPwd(true)
    const ok = changePassword(user.id, currentPassword, newPassword)
    if (!ok) {
      setPwdMsg("Current password is incorrect")
    } else {
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
      setPwdMsg("Password updated successfully")
    }
    setSavingPwd(false)
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container max-w-4xl mx-auto px-4 space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Your Profile</h1>
          <p className="text-muted-foreground">Manage your personal information and security</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Account Info */}
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" value={user.email} disabled />
              </div>

              <form onSubmit={handleSaveName} className="space-y-2">
                <Label htmlFor="name">Display Name</Label>
                <Input
                  id="name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your name"
                />
                {nameMsg && (
                  <div className="text-sm {nameMsg.includes('successfully') ? 'text-green-600' : 'text-destructive'}">
                    {nameMsg}
                  </div>
                )}
                <Button type="submit" disabled={savingName} className="mt-2">
                  {savingName ? "Saving..." : "Save Changes"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Security */}
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleChangePassword} className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input
                    id="current-password"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    required
                  />
                </div>
                {pwdMsg && (
                  <div className={`text-sm ${pwdMsg.includes("successfully") ? "text-green-600" : "text-destructive"}`}>
                    {pwdMsg}
                  </div>
                )}
                <Button type="submit" disabled={savingPwd} className="mt-2 w-full">
                  {savingPwd ? "Updating..." : "Update Password"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}







