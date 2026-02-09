"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";
import { MapPin, GraduationCap, Code2, Music, Dribbble } from "lucide-react";

export function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="px-6 py-24">
      <div ref={ref} className="mx-auto max-w-6xl">
        <div
          className={cn(
            "opacity-0",
            isVisible && "animate-fade-up"
          )}
        >
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            About Me
          </h2>
          <p className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            Get to know me
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Left: Bio */}
          <div
            className={cn(
              "opacity-0",
              isVisible && "animate-slide-in-left"
            )}
            style={{ animationDelay: "0.2s" }}
          >
            <p className="leading-relaxed text-muted-foreground">
              I am a motivated and enthusiastic Computer Science student with a
              keen interest in full stack web development. I possess a strong
              foundation in Data Structures and Algorithms using C++. My
              technical proficiency includes JavaScript, React.js, Node.js, and
              MongoDB, supported by hands-on experience in personal projects.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              I am eager to expand my technical skills in a real-world
              development environment while actively contributing to a team. I
              am currently pursuing my B.Tech in Computer Science and Engineering
              from Parul University, Vadodara.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="text-sm font-medium text-card-foreground">Vadodara, Gujarat</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
                <GraduationCap className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Degree</p>
                  <p className="text-sm font-medium text-card-foreground">B.Tech CSE</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
                <Code2 className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Focus</p>
                  <p className="text-sm font-medium text-card-foreground">MERN Stack</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
                <Music className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Interests</p>
                  <p className="text-sm font-medium text-card-foreground">Music & Football</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick stats */}
          <div
            className={cn(
              "opacity-0",
              isVisible && "animate-slide-in-right"
            )}
            style={{ animationDelay: "0.3s" }}
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "2+", label: "Projects Built", icon: Code2 },
                { value: "8+", label: "Technologies", icon: Code2 },
                { value: "2026", label: "Graduating", icon: GraduationCap },
                { value: "500+", label: "DSA Problems", icon: Dribbble },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="group flex flex-col items-center rounded-xl border bg-card p-6 text-center transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
                >
                  <span className="text-3xl font-bold text-primary">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border bg-card p-6">
              <h3 className="font-semibold text-card-foreground">Currently Learning</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Advanced React Patterns",
                  "System Design",
                  "TypeScript",
                  "Cloud Deployment",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
