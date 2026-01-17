"use client"

import { Github, Linkedin, Mail } from "lucide-react"

export function ContactSection() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">{"Let's Work Together"}</h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto">
          {
            "I'm currently pursuing my B.Tech in Computer Science at Sharda University. Open to collaborations, internships, and exciting projects in AI/ML, Graphics Programming, or Backend Development."
          }
        </p>

        <a
          href="mailto:syedadeed@protonmail.com"
          className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-medium hover:bg-primary/90 transition-colors mb-12"
        >
          <Mail className="w-5 h-5" />
          Get in Touch
        </a>

        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/syedadeed"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="https://linkedin.com/in/s-adeed"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
        </div>

        <p className="mt-16 text-sm text-muted-foreground/60 font-mono">© 2026 Syed Fraah Adeed • Built with passion</p>
      </div>
    </section>
  )
}
