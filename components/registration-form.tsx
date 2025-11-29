"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"

interface RegistrationFormProps {
  webinarId: string
  onSubmit: (data: RegistrationData) => Promise<void>
}

interface RegistrationData {
  fullName: string
  companyName: string
  jobTitle: string
  agreeTerms: boolean
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ webinarId, onSubmit }) => {
  const [formData, setFormData] = useState<RegistrationData>({
    fullName: "",
    companyName: "",
    jobTitle: "",
    agreeTerms: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState<boolean>(() => {
    if (typeof window === "undefined") return false
    try {
      const stored = localStorage.getItem("webinarhub_registrations")
      if (!stored) return false
      const map = JSON.parse(stored) as Record<string, any>
      return Boolean(map[webinarId])
    } catch {
      return false
    }
  })

  const saveRegistration = (data: RegistrationData) => {
    if (typeof window === "undefined") return
    const stored = localStorage.getItem("webinarhub_registrations")
    const map = stored ? (JSON.parse(stored) as Record<string, any>) : {}
    map[webinarId] = { ...data, registeredAt: Date.now() }
    localStorage.setItem("webinarhub_registrations", JSON.stringify(map))
  }

  const clearRegistration = () => {
    if (typeof window === "undefined") return
    const stored = localStorage.getItem("webinarhub_registrations")
    if (!stored) return
    const map = JSON.parse(stored) as Record<string, any>
    delete map[webinarId]
    localStorage.setItem("webinarhub_registrations", JSON.stringify(map))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.fullName.trim()) {
      setError("Please enter your name")
      return
    }

    if (!formData.agreeTerms) {
      setError("Please agree to the terms and conditions")
      return
    }

    setIsLoading(true)
    try {
      await onSubmit(formData)
      saveRegistration(formData)
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed")
    } finally {
      setIsLoading(false)
    }
  }

  const handleUnregister = () => {
    clearRegistration()
    setSuccess(false)
  }

  if (success) {
    return (
      <Card className="relative overflow-hidden border-green-200 bg-green-50">
        <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(400px_200px_at_50%_10%,black,transparent)]">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 size-64 rounded-full bg-green-400/20 blur-2xl animate-pulse" />
        </div>
        <CardContent className="pt-6">
          <div className="text-center space-y-3">
            <div className="mx-auto h-12 w-12 rounded-full bg-green-600 text-white flex items-center justify-center animate-bounce">
              ✓
            </div>
            <p className="text-lg font-semibold text-green-900">Registration Confirmed!</p>
            <p className="text-sm text-green-700">
              You’re all set. We’ll remind you 30 minutes before the webinar starts.
            </p>
            <Button variant="outline" className="bg-transparent" onClick={handleUnregister}>
              Unregister
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Register for this Webinar</CardTitle>
        <CardDescription>Complete your registration to secure your spot</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="full-name" className="text-sm font-medium">
              Person Name
            </label>
            <Input
              id="full-name"
              placeholder="Your full name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="company" className="text-sm font-medium">
              Company Name
            </label>
            <Input
              id="company"
              placeholder="Your company name"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="job-title" className="text-sm font-medium">
              Job Title
            </label>
            <Input
              id="job-title"
              placeholder="Your job title"
              value={formData.jobTitle}
              onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
              required
            />
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="terms"
              checked={formData.agreeTerms}
              onCheckedChange={(checked) => setFormData({ ...formData, agreeTerms: checked as boolean })}
            />
            <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
              I agree to the terms and conditions and the privacy policy
            </label>
          </div>

          {error && <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm">{error}</div>}

          <Button
            type="submit"
            className="w-full relative overflow-hidden transition-transform hover:scale-[1.01]"
            disabled={isLoading}
          >
            <span className="absolute inset-0 -z-10 bg-[radial-gradient(80px_40px_at_10%_-20%,theme(colors.primary/30),transparent),radial-gradient(100px_50px_at_90%_-10%,theme(colors.accent/30),transparent)]" />
            {isLoading ? "Registering..." : "Register Now"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
