"use client";

import { useState, type FormEvent } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";
import {
  Send,
  Copy,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  CheckCircle2,
} from "lucide-react";

export function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email address";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleMailTo = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const mailtoLink = `mailto:kamabhi786@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Hi Abhinav,\n\nMy name is ${formData.name} (${formData.email}).\n\n${formData.message}`
    )}`;
    window.open(mailtoLink, "_blank");
    showToast("Opening your email client...");
  };

  const handleCopy = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const text = `From: ${formData.name} (${formData.email})\nSubject: ${formData.subject}\n\n${formData.message}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Message copied to clipboard!");
    } catch {
      showToast("Could not copy. Please try again.");
    }
  };

  return (
    <section id="contact" className="px-6 py-24">
      <div ref={ref} className="mx-auto max-w-6xl">
        <div className={cn("opacity-0", isVisible && "animate-fade-up")}>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Contact
          </h2>
          <p className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            {"Let's connect"}
          </p>
          <p className="mt-3 max-w-lg text-muted-foreground">
            I am open to internship opportunities, collaborations, or just a
            friendly chat about tech. Feel free to reach out!
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          {/* Contact info */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "kamabhi786@gmail.com",
                href: "mailto:kamabhi786@gmail.com",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+91-6388048108",
                href: "tel:+916388048108",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Vadodara, Gujarat, India",
              },
              {
                icon: Linkedin,
                label: "LinkedIn",
                value: "abhinav-tripathi-cse",
                href: "https://www.linkedin.com/in/abhinav-tripathi-cse",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              const Wrapper = item.href ? "a" : "div";
              return (
                <Wrapper
                  key={item.label}
                  {...(item.href
                    ? {
                        href: item.href,
                        target: item.href.startsWith("http")
                          ? "_blank"
                          : undefined,
                        rel: item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined,
                      }
                    : {})}
                  className={cn(
                    "group flex items-center gap-4 rounded-xl border bg-card p-4 opacity-0 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5",
                    isVisible && "animate-slide-in-left"
                  )}
                  style={{ animationDelay: `${0.15 * (idx + 1)}s` }}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-card-foreground">
                      {item.value}
                    </p>
                  </div>
                </Wrapper>
              );
            })}
          </div>

          {/* Contact form */}
          <form
            className={cn(
              "flex flex-col gap-4 rounded-xl border bg-card p-6 opacity-0 lg:col-span-3",
              isVisible && "animate-slide-in-right"
            )}
            style={{ animationDelay: "0.3s" }}
            onSubmit={handleMailTo}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-card-foreground"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={cn(
                    "w-full rounded-lg border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary",
                    errors.name && "border-destructive"
                  )}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-destructive">{errors.name}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-card-foreground"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={cn(
                    "w-full rounded-lg border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary",
                    errors.email && "border-destructive"
                  )}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-medium text-card-foreground"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className={cn(
                  "w-full rounded-lg border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary",
                  errors.subject && "border-destructive"
                )}
                placeholder="What is this about?"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-card-foreground"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className={cn(
                  "w-full resize-none rounded-lg border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary",
                  errors.message && "border-destructive"
                )}
                placeholder="Write your message here..."
              />
              {errors.message && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" />
                Send via Email
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-lg border bg-transparent px-6 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-primary hover:text-primary hover:-translate-y-0.5"
              >
                <Copy className="h-4 w-4" />
                Copy to Clipboard
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Toast notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-lg border bg-card px-5 py-3 shadow-2xl animate-fade-up">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          <p className="text-sm font-medium text-card-foreground">{toast}</p>
        </div>
      )}
    </section>
  );
}
