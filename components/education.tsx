"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";
import { GraduationCap, BookOpen, Award } from "lucide-react";

const educationData = [
  {
    period: "Aug 2022 - Jul 2026",
    title: "B.Tech - Computer Science & Engineering",
    institution: "Parul University (PIT)",
    location: "Vadodara, Gujarat, India",
    icon: GraduationCap,
    current: true,
  },
  {
    period: "Apr 2019 - Mar 2021",
    title: "12th Standard",
    institution: "Gurukul Montessori School",
    location: "Allahabad, Uttar Pradesh, India",
    icon: BookOpen,
    current: false,
  },
  {
    period: "Apr 2017 - Mar 2019",
    title: "10th Standard",
    institution: "LDC Public School",
    location: "Allahabad, Uttar Pradesh, India",
    icon: BookOpen,
    current: false,
  },
];

const certifications = [
  {
    title: "Decode DSA in C++ with PW",
    issuer: "Physics Wallah",
    icon: Award,
  },
];

export function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="bg-muted/50 px-6 py-24">
      <div ref={ref} className="mx-auto max-w-6xl">
        <div className={cn("opacity-0", isVisible && "animate-fade-up")}>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Education & Certifications
          </h2>
          <p className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            My academic journey
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-0 h-full w-px bg-border" />

              <div className="flex flex-col gap-8">
                {educationData.map((edu, idx) => {
                  const Icon = edu.icon;
                  return (
                    <div
                      key={edu.title}
                      className={cn(
                        "relative flex gap-6 opacity-0",
                        isVisible && "animate-slide-in-left"
                      )}
                      style={{ animationDelay: `${0.15 * (idx + 1)}s` }}
                    >
                      {/* Circle */}
                      <div
                        className={cn(
                          "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2",
                          edu.current
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card text-muted-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 rounded-xl border bg-card p-5 transition-all hover:shadow-lg hover:shadow-primary/5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-card-foreground">
                              {edu.title}
                            </h3>
                            <p className="mt-0.5 text-sm text-primary">
                              {edu.institution}
                            </p>
                          </div>
                          {edu.current && (
                            <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {edu.period} | {edu.location}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3
              className={cn(
                "mb-4 text-lg font-semibold text-foreground opacity-0",
                isVisible && "animate-fade-up"
              )}
              style={{ animationDelay: "0.3s" }}
            >
              Certifications
            </h3>
            <div className="flex flex-col gap-4">
              {certifications.map((cert, idx) => {
                const Icon = cert.icon;
                return (
                  <div
                    key={cert.title}
                    className={cn(
                      "flex items-start gap-4 rounded-xl border bg-card p-5 opacity-0 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5",
                      isVisible && "animate-slide-in-right"
                    )}
                    style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-card-foreground">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Courses note */}
              <div className="rounded-xl border border-dashed bg-card/50 p-5">
                <p className="text-sm text-muted-foreground">
                  Additional certifications and courses will be added here as
                  they are completed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
