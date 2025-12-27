"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Code2, Trophy, Flame, Calendar, CheckCircle2, Circle } from "lucide-react"

// Animated counter hook
function useAnimatedCounter(end: number, duration = 2000, delay = 0) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)

  const animate = () => {
    if (hasAnimated) return

    setTimeout(() => {
      const startTime = Date.now()
      const timer = setInterval(() => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)

        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        setCount(Math.floor(easeOutQuart * end))

        if (progress === 1) {
          clearInterval(timer)
          setHasAnimated(true)
        }
      }, 16)
    }, delay)
  }

  return { count, animate }
}

const recentSubmissions = [
  { title: "Two Sum", difficulty: "Easy", status: "Accepted", date: "2 hours ago" },
  { title: "Longest Substring Without Repeating", difficulty: "Medium", status: "Accepted", date: "5 hours ago" },
  { title: "Median of Two Sorted Arrays", difficulty: "Hard", status: "Accepted", date: "1 day ago" },
  { title: "Container With Most Water", difficulty: "Medium", status: "Accepted", date: "1 day ago" },
  { title: "Regular Expression Matching", difficulty: "Hard", status: "Accepted", date: "2 days ago" },
]

export function LeetCodeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  const totalSolved = useAnimatedCounter(487, 2000, 200)
  const easySolved = useAnimatedCounter(178, 1800, 400)
  const mediumSolved = useAnimatedCounter(245, 1800, 600)
  const hardSolved = useAnimatedCounter(64, 1800, 800)
  const currentStreak = useAnimatedCounter(47, 1500, 1000)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true)
            entry.target.classList.add("animate-in")

            // Trigger counter animations
            totalSolved.animate()
            easySolved.animate()
            mediumSolved.animate()
            hardSolved.animate()
            currentStreak.animate()
          }
        })
      },
      { threshold: 0.1 },
    )

    const cards = sectionRef.current?.querySelectorAll(".leetcode-card")
    cards?.forEach((card) => observer.observe(card))

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  // Animated progress bar component
  const ProgressBar = ({ value, max, delay }: { value: number; max: number; delay: number }) => {
    const [width, setWidth] = useState(0)

    useEffect(() => {
      if (isVisible) {
        setTimeout(() => {
          setWidth((value / max) * 100)
        }, delay)
      }
    }, [isVisible, value, max, delay])

    return (
      <div className="w-full bg-secondary/30 rounded-full h-2 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    )
  }

  return (
    <section
      id="leetcode"
      ref={sectionRef}
      className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="space-y-4 mb-16 text-center opacity-100">
          <p className="text-sm text-primary uppercase tracking-wider font-semibold">{"Competitive Programming"}</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">{"LeetCode Statistics"}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {"Track record of consistent problem-solving and algorithm mastery"}
          </p>
        </div>

        <div className="space-y-6">
          {/* Main Stats Card */}
          <Card className="leetcode-card p-8 bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 opacity-100">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center mb-2">
                  <Code2 className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-primary tabular-nums">{totalSolved.count}</div>
                <p className="text-sm text-muted-foreground">{"Total Solved"}</p>
              </div>

              <div className="text-center space-y-2">
                <div className="flex items-center justify-center mb-2">
                  <Trophy className="w-8 h-8 text-yellow-500" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-yellow-500 tabular-nums">{currentStreak.count}</div>
                <p className="text-sm text-muted-foreground">{"Day Streak"}</p>
              </div>

              <div className="text-center space-y-2">
                <div className="flex items-center justify-center mb-2">
                  <Flame className="w-8 h-8 text-orange-500" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-orange-500 tabular-nums">{"1894"}</div>
                <p className="text-sm text-muted-foreground">{"Contest Rating"}</p>
              </div>

              <div className="text-center space-y-2">
                <div className="flex items-center justify-center mb-2">
                  <Calendar className="w-8 h-8 text-green-500" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-green-500 tabular-nums">{"156"}</div>
                <p className="text-sm text-muted-foreground">{"Days Active"}</p>
              </div>
            </div>
          </Card>

          {/* Difficulty Breakdown */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="leetcode-card p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-green-500/30 transition-all duration-300 opacity-100">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-green-500">{"Easy"}</h3>
                  <span className="text-2xl font-bold text-green-500 tabular-nums">{easySolved.count}</span>
                </div>
                <ProgressBar value={easySolved.count} max={200} delay={600} />
                <p className="text-sm text-muted-foreground">
                  {easySolved.count} {" / 200 problems"}
                </p>
              </div>
            </Card>

            <Card className="leetcode-card p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-yellow-500/30 transition-all duration-300 opacity-100">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-yellow-500">{"Medium"}</h3>
                  <span className="text-2xl font-bold text-yellow-500 tabular-nums">{mediumSolved.count}</span>
                </div>
                <ProgressBar value={mediumSolved.count} max={300} delay={800} />
                <p className="text-sm text-muted-foreground">
                  {mediumSolved.count} {" / 300 problems"}
                </p>
              </div>
            </Card>

            <Card className="leetcode-card p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-red-500/30 transition-all duration-300 opacity-100">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-red-500">{"Hard"}</h3>
                  <span className="text-2xl font-bold text-red-500 tabular-nums">{hardSolved.count}</span>
                </div>
                <ProgressBar value={hardSolved.count} max={100} delay={1000} />
                <p className="text-sm text-muted-foreground">
                  {hardSolved.count} {" / 100 problems"}
                </p>
              </div>
            </Card>
          </div>

          {/* Recent Submissions */}
          <Card className="leetcode-card p-6 bg-card/50 backdrop-blur-sm border-border/50 opacity-100">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              {"Recent Submissions"}
            </h3>
            <div className="space-y-3">
              {recentSubmissions.map((submission, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors duration-200"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <Circle className="w-4 h-4 fill-green-500 text-green-500" />
                    <div className="flex-1">
                      <p className="font-medium text-card-foreground">{submission.title}</p>
                      <p className="text-xs text-muted-foreground">{submission.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        submission.difficulty === "Easy"
                          ? "bg-green-500/10 text-green-500"
                          : submission.difficulty === "Medium"
                            ? "bg-yellow-500/10 text-yellow-500"
                            : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {submission.difficulty}
                    </span>
                    <span className="text-xs text-green-500 font-medium">{submission.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
