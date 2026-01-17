"use client"

import { ChevronDown } from "lucide-react"

interface HeroSectionProps {
  onScrollDown: () => void
}

export function HeroSection({ onScrollDown }: HeroSectionProps) {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-6">
          Syed Fraah <span className="text-primary">Adeed</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
          Driven computer science student with strong problem-solving skills. Building projects in AI/ML, Graphics
          Programming, and Backend Development.
        </p>
        <p className="text-sm text-muted-foreground/70 font-mono">Python • C/C++ • Go • OpenGL • ML • Framer</p>

        <div className="flex justify-center gap-8 mt-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">792</div>
            <div className="text-xs text-muted-foreground font-mono">Codeforces</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">50+</div>
            <div className="text-xs text-muted-foreground font-mono">LeetCode</div>
          </div>
        </div>
      </div>

      <button
        onClick={onScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer group"
        aria-label="Scroll to projects"
      >
        <span className="text-sm font-medium">View Work</span>
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </button>
    </section>
  )
}
