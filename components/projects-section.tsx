"use client"

import { useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application with payment integration, user authentication, and admin dashboard.",
    image: "/modern-ecommerce-dashboard.png",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "DeFi Dashboard",
    description: "Web3 application for tracking cryptocurrency portfolios and DeFi protocols with real-time data.",
    image: "/cryptocurrency-dashboard-web3.jpg",
    technologies: ["React", "Web3.js", "Solidity", "Ethereum"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "Algorithm Visualizer",
    description: "Interactive platform for visualizing sorting and pathfinding algorithms with step-by-step execution.",
    image: "/algorithm-visualization-interface.jpg",
    technologies: ["React", "TypeScript", "Canvas API", "Tailwind"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "Task Management API",
    description: "RESTful API for task management with user authentication, real-time updates, and role-based access.",
    image: "/api-documentation-interface.png",
    technologies: ["Express", "MongoDB", "JWT", "Socket.io"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
]

export function ProjectsSection() {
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

    const cards = sectionRef.current?.querySelectorAll(".project-card")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="space-y-4 mb-16 text-center">
          <p className="text-sm text-primary uppercase tracking-wider font-semibold">{"Portfolio"}</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">{"Featured Projects"}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {"A selection of projects showcasing my technical abilities and problem-solving skills"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="project-card fade-in-up group overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 hover:border-primary/30 transition-all duration-300"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-card-foreground">{project.title}</h3>

                <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-2 bg-transparent"
                    onClick={() => window.open(project.github, "_blank")}
                  >
                    <Github className="w-4 h-4" />
                    {"Code"}
                  </Button>
                  <Button size="sm" className="gap-2" onClick={() => window.open(project.demo, "_blank")}>
                    <ExternalLink className="w-4 h-4" />
                    {"Live Demo"}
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
