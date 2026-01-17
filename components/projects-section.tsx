"use client"

import { useRef, useEffect, useCallback } from "react"
import { ProjectCard } from "./project-card"

const projects = [
  {
    id: 1,
    title: "DAM",
    description: "Neural Network Library",
    longDescription:
      "A lightweight neural network library built from scratch in Python and NumPy, designed as both an educational resource and a practical implementation of deep learning fundamentals. Features modular layers to support flexible model construction with numerical stability and efficiency through vectorized NumPy operations.",
    image: "/neural-network-deep-learning-visualization-dark-th.jpg",
    technologies: ["Python", "NumPy", "Git"],
    link: "https://github.com/syedadeed",
  },
  {
    id: 2,
    title: "OpenGL Examples",
    description: "Graphics Programming",
    longDescription:
      "An educational resource built from scratch in C to illustrate core graphics concepts and provide reference implementations of rendering techniques for game development. Designed and implemented a platform-independent API layer to create windows and manage OpenGL contexts, ensuring portability across operating systems.",
    image: "/3d-graphics-rendering-opengl-shader-visualization-.jpg",
    technologies: ["C", "OpenGL", "GLM", "EGL", "Glad", "Git"],
    link: "https://github.com/syedadeed",
  },
  {
    id: 3,
    title: "Wayland Client",
    description: "Low-level Graphics",
    longDescription:
      "A comprehensive guide and implementation showcasing how to create a Wayland client from scratch using low-level APIs. Demonstrates the complete pipeline from establishing a Wayland connection to rendering graphics using OpenGL, providing deep insights into Linux display server architecture.",
    image: "/wayland-client-simple-window-ui.jpg",
    technologies: ["C", "Wayland", "OpenGL", "EGL", "Git"],
    link: "https://github.com/syedadeed",
  },
  {
    id: 4,
    title: "DSL",
    description: "Data Structures Library",
    longDescription:
      "A comprehensive data structures library written for C, implementing all common data structures with a modular design featuring separate header files for each data structure. Includes well-written unit tests with full code coverage, serving as both a practical utility and educational reference.",
    image: "/data-structures-algorithms-visualization-binary-tr.jpg",
    technologies: ["C", "Git"],
    link: "https://github.com/syedadeed",
  },
]

interface ProjectsSectionProps {
  onComplete: () => void
  onGoBack: () => void
  isActive: boolean
  controlledIndex: number
  onIndexChange: (index: number) => void
}

export function ProjectsSection({
  onComplete,
  onGoBack,
  isActive,
  controlledIndex,
  onIndexChange,
}: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const lastScrollTime = useRef(0)

  const currentProject = controlledIndex

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (!isActive) return

      const now = Date.now()
      if (now - lastScrollTime.current < 800) return

      if (e.deltaY > 0) {
        if (currentProject < projects.length - 1) {
          e.preventDefault()
          lastScrollTime.current = now
          onIndexChange(currentProject + 1)
        } else {
          e.preventDefault()
          lastScrollTime.current = now
          onComplete()
        }
      } else {
        if (currentProject > 0) {
          e.preventDefault()
          lastScrollTime.current = now
          onIndexChange(currentProject - 1)
        } else {
          e.preventDefault()
          lastScrollTime.current = now
          onGoBack()
        }
      }
    },
    [currentProject, isActive, onComplete, onGoBack, onIndexChange],
  )

  useEffect(() => {
    const container = containerRef.current
    if (!container || !isActive) return

    container.addEventListener("wheel", handleWheel, { passive: false })
    return () => container.removeEventListener("wheel", handleWheel)
  }, [handleWheel, isActive])

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden">
      <div className="relative z-10 h-full">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              index === currentProject
                ? "opacity-100 translate-y-0"
                : index < currentProject
                  ? "opacity-0 -translate-y-full"
                  : "opacity-0 translate-y-full"
            }`}
          >
            <ProjectCard project={project} isActive={index === currentProject} />
          </div>
        ))}
      </div>

      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => onIndexChange(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentProject ? "bg-primary scale-150" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            aria-label={`Go to project ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-8 left-8 z-20 font-mono text-sm text-muted-foreground">
        <span className="text-primary">{String(currentProject + 1).padStart(2, "0")}</span>
        <span className="mx-2">/</span>
        <span>{String(projects.length).padStart(2, "0")}</span>
      </div>
    </section>
  )
}
