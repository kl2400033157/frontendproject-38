"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ChatMessage {
  id: string
  author: string
  message: string
  timestamp: string
}

interface LiveChatProps {
  webinarTitle: string
}

export const LiveChat: React.FC<LiveChatProps> = ({ webinarTitle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      author: "Sarah Chen",
      message: "Welcome everyone to the webinar!",
      timestamp: "2:00 PM",
    },
    {
      id: "2",
      author: "John Doe",
      message: "Thanks for hosting this!",
      timestamp: "2:01 PM",
    },
    {
      id: "3",
      author: "Jane Smith",
      message: "Looking forward to learning about React 19",
      timestamp: "2:02 PM",
    },
  ])
  const [newMessage, setNewMessage] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    const message: ChatMessage = {
      id: Date.now().toString(),
      author: "You",
      message: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages([...messages, message])
    setNewMessage("")
  }

  return (
    <Card className="flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold">Live Chat</h3>
        <p className="text-xs text-muted-foreground">{messages.length} messages</p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className="text-sm">
              <div className="flex justify-between items-start gap-2 mb-1">
                <p className="font-medium">{msg.author}</p>
                <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
              </div>
              <p className="text-muted-foreground break-words">{msg.message}</p>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      <form onSubmit={handleSendMessage} className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Input
            placeholder="Send a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="text-sm"
          />
          <Button size="sm" type="submit">
            Send
          </Button>
        </div>
      </form>
    </Card>
  )
}
