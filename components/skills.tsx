"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "C++", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "SQL", level: 65 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", level: 80 },
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 75 },
      { name: "MongoDB", level: 70 },
      { name: "Express.js", level: 70 },
    ],
  },
  {
    title: "Tools & CS Fundamentals",
    skills: [
      { name: "Git & GitHub", level: 80 },
      { name: "Data Structures & Algorithms", level: 85 },
      { name: "DBMS", level: 70 },
      { name: "Operating Systems", level: 65 },
    ],
  },
];

export function Skills() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="bg-muted/50 px-6 py-24">
      <div ref={ref} className="mx-auto max-w-6xl">
        <div
          className={cn("opacity-0", isVisible && "animate-fade-up")}
        >
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Skills
          </h2>
          <p className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            My tech toolkit
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, catIdx) => (
            <div
              key={category.title}
              className={cn(
                "rounded-xl border bg-card p-6 opacity-0 transition-all hover:shadow-lg hover:shadow-primary/5",
                isVisible && "animate-fade-up"
              )}
              style={{ animationDelay: `${0.15 * (catIdx + 1)}s` }}
            >
              <h3 className="mb-5 text-lg font-semibold text-card-foreground">
                {category.title}
              </h3>

              <div className="flex flex-col gap-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-sm font-medium text-card-foreground">
                        {skill.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className={cn(
                          "h-full rounded-full bg-primary transition-all duration-1000 ease-out",
                          isVisible ? "opacity-100" : "opacity-0"
                        )}
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%",
                          transitionDelay: `${0.15 * (catIdx + 1)}s`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
