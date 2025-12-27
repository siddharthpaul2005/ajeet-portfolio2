"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function ContactSection() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: "Message sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    })

    setFormData({ name: "", email: "", subject: "", message: "" })
    setIsSubmitting(false)
  }

  return (
    <section
      id="contact"
      className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="space-y-4 mb-16 text-center">
          <p className="text-sm text-primary uppercase tracking-wider font-semibold">{"Get In Touch"}</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">{"Let's Work Together"}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {"Have a project in mind or just want to chat? Feel free to reach out!"}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-card-foreground">
                      {"Name"}
                    </label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-background/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-card-foreground">
                      {"Email"}
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-background/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-card-foreground">
                    {"Subject"}
                  </label>
                  <Input
                    id="subject"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="bg-background/50"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-card-foreground">
                    {"Message"}
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project or idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="bg-background/50 resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-card-foreground mb-1">{"Email"}</h3>
                  <p className="text-sm text-muted-foreground">{"ajeet.anand@example.com"}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-card-foreground mb-1">{"Location"}</h3>
                  <p className="text-sm text-muted-foreground">{"Chandigarh University, Punjab, India"}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
              <div className="space-y-4">
                <h3 className="font-semibold text-card-foreground">{"Quick Links"}</h3>
                <div className="space-y-2 text-sm">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    className="block text-muted-foreground hover:text-primary transition-colors"
                    rel="noreferrer"
                  >
                    {"LinkedIn →"}
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    className="block text-muted-foreground hover:text-primary transition-colors"
                    rel="noreferrer"
                  >
                    {"GitHub →"}
                  </a>
                  <a
                    href="https://leetcode.com"
                    target="_blank"
                    className="block text-muted-foreground hover:text-primary transition-colors"
                    rel="noreferrer"
                  >
                    {"LeetCode →"}
                  </a>
                  <a
                    href="https://codeforces.com"
                    target="_blank"
                    className="block text-muted-foreground hover:text-primary transition-colors"
                    rel="noreferrer"
                  >
                    {"Codeforces →"}
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-16 text-center text-sm text-muted-foreground">
          <p>{"© 2025 Ajeet Anand. Built with Next.js and Tailwind CSS."}</p>
        </div>
      </div>
    </section>
  )
}
