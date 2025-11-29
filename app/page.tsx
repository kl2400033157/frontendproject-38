"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"

export default function Home() {
  const { isAuthenticated, user } = useAuth()

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section with background image */}
      <section
        className="relative"
        style={{
          backgroundImage: "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url('/react-programming-workshop.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container max-w-7xl mx-auto px-4 py-20 md:py-32 text-center space-y-6 text-white">
          <h1 className="text-4xl md:text-6xl font-bold text-balance">Live Webinars, Real Learning</h1>
          <p className="text-xl text-balance max-w-2xl mx-auto opacity-90">
            Join thousands of professionals for interactive webinars from industry experts. Learn, connect, and grow
            your skills.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            {!isAuthenticated ? (
              <>
                <Button size="lg" asChild>
                  <Link href="/signup">Get Started</Link>
                </Button>
                
              </>
            ) : (
              <Button size="lg" asChild>
                <Link href="/webinars">Browse Webinars</Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container max-w-7xl mx-auto px-4 py-20 border-t border-border">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xl">
              🎥
            </div>
            <h3 className="text-lg font-semibold">Live Sessions</h3>
            <p className="text-muted-foreground">Interact with experts in real-time with Q&A and chat features</p>
          </div>
          <div className="space-y-3">
            <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xl">
              📚
            </div>
            <h3 className="text-lg font-semibold">Resources</h3>
            <p className="text-muted-foreground">Access slides, recordings, and materials after each session</p>
          </div>
          <div className="space-y-3">
            <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xl">
              👥
            </div>
            <h3 className="text-lg font-semibold">Community</h3>
            <p className="text-muted-foreground">Network with professionals and build lasting connections</p>
          </div>
        </div>
      </section>
    </main>
  )
}
