import { useState } from "react";
import { Send, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    leads: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 lg:py-32 relative" id="contact">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[oklch(0.65_0.18_250/0.05)] blur-[150px]" />

      <div className="container relative z-10">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-4 block font-mono">
              11 — Get Started
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Ready to{" "}
              <span className="text-gradient-blue">automate</span>?
            </h2>
            <p className="text-lg text-muted-foreground">
              Book a free discovery call. We'll analyze your agency's operations and show you exactly where automation can move the needle.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <div className="glass-strong rounded-2xl p-10 text-center">
                <CheckCircle2 size={48} className="text-[oklch(0.65_0.18_250)] mx-auto mb-4" />
                <h3 className="text-2xl font-bold font-display mb-3">
                  We received your message
                </h3>
                <p className="text-muted-foreground mb-6">
                  A Flowmatic automation architect will reach out within 24 hours to schedule your free discovery call.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm text-[oklch(0.65_0.18_250)] hover:underline"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8 lg:p-10 space-y-6 border border-[oklch(0.65_0.18_250/0.15)]">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[oklch(0.18_0.025_260/0.5)] border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:border-[oklch(0.65_0.18_250/0.5)] focus:ring-1 focus:ring-[oklch(0.65_0.18_250/0.3)] outline-none transition-all"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[oklch(0.18_0.025_260/0.5)] border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:border-[oklch(0.65_0.18_250/0.5)] focus:ring-1 focus:ring-[oklch(0.65_0.18_250/0.3)] outline-none transition-all"
                      placeholder="john@agency.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[oklch(0.18_0.025_260/0.5)] border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:border-[oklch(0.65_0.18_250/0.5)] focus:ring-1 focus:ring-[oklch(0.65_0.18_250/0.3)] outline-none transition-all"
                      placeholder="Your Agency Name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">
                      Monthly Leads (approx.)
                    </label>
                    <input
                      type="text"
                      value={formData.leads}
                      onChange={(e) => setFormData({ ...formData, leads: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[oklch(0.18_0.025_260/0.5)] border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:border-[oklch(0.65_0.18_250/0.5)] focus:ring-1 focus:ring-[oklch(0.65_0.18_250/0.3)] outline-none transition-all"
                      placeholder="e.g. 200"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">
                    What do you need help automating?
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[oklch(0.18_0.025_260/0.5)] border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:border-[oklch(0.65_0.18_250/0.5)] focus:ring-1 focus:ring-[oklch(0.65_0.18_250/0.3)] outline-none transition-all resize-none"
                    placeholder="Tell us about your biggest operational challenges..."
                  />
                </div>

                <Button
                  type="submit"
                  className="btn-primary btn-serif w-full py-4 text-base font-semibold text-white glow-blue"
                >
                  Book Free Discovery Call
                  <ArrowRight size={18} className="ml-2" />
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  No commitment required. We'll analyze your operations and show you the opportunity.
                </p>
              </form>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
