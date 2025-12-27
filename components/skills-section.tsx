"use client"

import { useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Code2, Database, Blocks, Smartphone } from "lucide-react"

const skills = [
  {
    icon: Code2,
    title: "DSA & Competitive Programming",
    description:
      "Expert in data structures and algorithms. Active on LeetCode, Codeforces, and other competitive programming platforms.",
    technologies: ["C++", "Python", "Algorithm Design", "Problem Solving"],
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Building scalable server-side applications with modern frameworks and databases.",
    technologies: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    icon: Blocks,
    title: "Web3 & Blockchain",
    description: "Exploring decentralized applications and smart contract development.",
    technologies: ["Solidity", "Ethereum", "Web3.js", "Smart Contracts"],
  },
  {
    icon: Smartphone,
    title: "Full Stack Development",
    description: "Creating end-to-end web and mobile applications with modern tech stacks.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
]

export function SkillsSection() {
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

    const cards = sectionRef.current?.querySelectorAll(".skill-card")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="space-y-4 mb-16 text-center">
          <p className="text-sm text-primary uppercase tracking-wider font-semibold">{"Expertise"}</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">{"Skills & Technologies"}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {"A comprehensive overview of my technical skills and areas of expertise"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="skill-card fade-in-up p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 hover:border-primary/30 transition-all duration-300"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <skill.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-xl font-semibold text-card-foreground">{skill.title}</h3>

                <p className="text-muted-foreground leading-relaxed">{skill.description}</p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {skill.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
