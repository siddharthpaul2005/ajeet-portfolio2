"use client"

import { useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight } from "lucide-react"

const thoughts = [
  {
    title: "Understanding Time Complexity in Real-World Applications",
    excerpt:
      "Exploring how Big O notation impacts production systems and why choosing the right data structure matters more than you think.",
    date: "December 15, 2024",
    readTime: "5 min read",
    category: "DSA",
  },
  {
    title: "Building Scalable Backend APIs with Node.js",
    excerpt:
      "Best practices for designing RESTful APIs that can handle millions of requests while maintaining code quality.",
    date: "December 10, 2024",
    readTime: "8 min read",
    category: "Backend",
  },
  {
    title: "Getting Started with Smart Contracts",
    excerpt:
      "A beginner-friendly guide to understanding Solidity and deploying your first smart contract on Ethereum testnet.",
    date: "December 5, 2024",
    readTime: "10 min read",
    category: "Web3",
  },
  {
    title: "My Journey in Competitive Programming",
    excerpt:
      "Lessons learned from solving 500+ problems on LeetCode and Codeforces, and how it shaped my problem-solving approach.",
    date: "November 28, 2024",
    readTime: "6 min read",
    category: "Career",
  },
]

export function ThoughtsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    const cards = sectionRef.current?.querySelectorAll(".thought-card")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="thoughts"
      ref={sectionRef}
      className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="space-y-4 mb-16 text-center">
          <p className="text-sm text-primary uppercase tracking-wider font-semibold">{"Blog"}</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">{"Thoughts & Insights"}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {"Sharing my learnings and experiences in software development and technology"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {thoughts.map((thought, index) => (
            <Card
              key={index}
              className="thought-card fade-in-up p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 hover:border-primary/30 transition-all duration-300 cursor-pointer group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                    {thought.category}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                  {thought.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">{thought.excerpt}</p>

                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{thought.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{thought.readTime}</span>
                    </div>
                  </div>

                  <Button variant="ghost" size="sm" className="gap-2 group-hover:gap-3 transition-all">
                    {"Read More"}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
