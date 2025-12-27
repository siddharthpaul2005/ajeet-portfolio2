"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Download, Github, Linkedin, Code2 } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#leetcode", label: "LeetCode" },
    { href: "#contact", label: "Contact" },
  ]

  const handleDownloadResume = () => {
    // Placeholder for resume download
    window.open("/resume.pdf", "_blank")
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/50" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="#home" className="text-xl font-bold text-foreground hover:text-primary transition-colors">
            {"Ajeet Anand"}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <Button onClick={handleDownloadResume} variant="outline" size="sm" className="gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              {"Resume"}
            </Button>

            <div className="flex items-center gap-3">
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="https://github.com"
                target="_blank"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="https://leetcode.com"
                target="_blank"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Code2 className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-foreground">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-border/50">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <Button
              onClick={() => {
                handleDownloadResume()
                setIsOpen(false)
              }}
              variant="outline"
              size="sm"
              className="w-full gap-2"
            >
              <Download className="w-4 h-4" />
              {"Resume"}
            </Button>

            <div className="flex items-center gap-4 pt-2">
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="https://github.com"
                target="_blank"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="https://leetcode.com"
                target="_blank"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Code2 className="w-5 h-5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
