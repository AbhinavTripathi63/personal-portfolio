"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";
import { ExternalLink, Github, X, Calendar, MapPin } from "lucide-react";

type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techStack: string[];
  date: string;
  location: string;
  category: "MERN" | "Frontend" | "Other";
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "Ecive",
    subtitle: "Smart Waste Management Platform",
    description:
      "A full-stack application with user, recycler, and admin panels built on the MERN stack. Successfully delivered a waste management platform that streamlined pickup scheduling, improved user-recycler coordination, and enhanced overall efficiency.",
    highlights: [
      "Built full-stack application with user, recycler, and admin panels",
      "Implemented live chat using Socket.io & secure JWT auth",
      "Integrated waste categorization, pickup scheduling, and order tracking",
      "Streamlined pickup scheduling and improved user-recycler coordination",
    ],
    techStack: ["React", "Node.js", "MongoDB", "Express", "Socket.io", "JWT"],
    date: "Jan 2025 - Apr 2025",
    location: "Vadodara, India",
    category: "MERN",
  },
  {
    title: "TrackIt",
    subtitle: "Habit Tracker App",
    description:
      "A MERN-based habit tracker that helped users monitor daily goals and improve productivity through reminders and progress insights. Features a daily goal tracker with reminders and an analytics dashboard.",
    highlights: [
      "Designed daily goal tracker with reminders and analytics dashboard",
      "Built progress tracking with visual insights",
      "MERN stack with responsive design",
      "Helped users monitor daily goals and improve productivity",
    ],
    techStack: ["React", "Node.js", "MongoDB", "Express"],
    date: "Dec 2025 - Present",
    location: "Vadodara, India",
    category: "MERN",
  },
];

const filters = ["All", "MERN", "Frontend", "Other"] as const;

export function Projects() {
  const { ref, isVisible } = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="px-6 py-24">
      <div ref={ref} className="mx-auto max-w-6xl">
        <div className={cn("opacity-0", isVisible && "animate-fade-up")}>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Projects
          </h2>
          <p className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            What I have built
          </p>
        </div>

        {/* Filters */}
        <div
          className={cn(
            "mt-8 flex flex-wrap gap-2 opacity-0",
            isVisible && "animate-fade-up"
          )}
          style={{ animationDelay: "0.15s" }}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-all",
                activeFilter === filter
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <div
              key={project.title}
              className={cn(
                "group flex flex-col rounded-xl border bg-card p-6 opacity-0 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1",
                isVisible && "animate-fade-up"
              )}
              style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-card-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-primary">
                    {project.subtitle}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {project.category}
                </span>
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {/* Tech stack badges */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                {project.date}
                <span className="mx-1">|</span>
                <MapPin className="h-3.5 w-3.5" />
                {project.location}
              </div>

              {/* Actions */}
              <div className="mt-5 flex items-center gap-3 border-t pt-5">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:shadow-md hover:shadow-primary/25"
                >
                  View Details
                </button>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border bg-transparent px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                ) : (
                  <span className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium text-muted-foreground opacity-50">
                    <Github className="h-4 w-4" />
                    GitHub
                  </span>
                )}
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex cursor-not-allowed items-center gap-1.5 text-sm font-medium text-muted-foreground opacity-50">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Details for ${selectedProject.title}`}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border bg-card p-6 shadow-2xl animate-scale-in sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {selectedProject.category}
            </span>

            <h3 className="mt-4 text-2xl font-bold text-card-foreground">
              {selectedProject.title}
            </h3>
            <p className="mt-1 text-sm text-primary">
              {selectedProject.subtitle}
            </p>

            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              {selectedProject.date}
              <span className="mx-1">|</span>
              <MapPin className="h-3.5 w-3.5" />
              {selectedProject.location}
            </div>

            <p className="mt-4 leading-relaxed text-muted-foreground">
              {selectedProject.description}
            </p>

            <h4 className="mt-6 font-semibold text-card-foreground">
              Key Highlights
            </h4>
            <ul className="mt-2 flex flex-col gap-2">
              {selectedProject.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {h}
                </li>
              ))}
            </ul>

            <h4 className="mt-6 font-semibold text-card-foreground">
              Tech Stack
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {selectedProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              {selectedProject.github ? (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-md"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-muted px-5 py-2.5 text-sm font-medium text-muted-foreground">
                  <Github className="h-4 w-4" />
                  GitHub (Coming soon)
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
