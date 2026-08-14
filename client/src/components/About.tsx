/**
 * Style: Midnight Architecture — personal founder story About section.
 * Clean structured layout: founder identity card (photo + name + contact) at top,
 * full-width bio below, then practice examples and tech stack in separated blocks.
 * No sticky rail, no cramped overlaps.
 */
import { MapPin, Gift, MessageSquareText, UserPlus, Bot, Mail, Linkedin, ExternalLink } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const practicalExamples = [
  {
    icon: MessageSquareText,
    title: "24/7 WhatsApp Bot",
    description: "Answers customer questions around the clock — even at 2am.",
  },
  {
    icon: UserPlus,
    title: "Instant Lead Capture",
    description: "Leads are saved the moment someone fills your form.",
  },
  {
    icon: Bot,
    title: "Zero-Touch Follow-Ups",
    description: "Follow-up messages sent without you touching anything.",
  },
  {
    icon: Mail,
    title: "Full AI Assistant",
    description: "Handles Gmail, calendar, and research for you.",
  },
];

const techStack = [
  "n8n",
  "OpenAI",
  "WhatsApp API",
  "Google AI",
  "Multi-Agent Systems",
  "Custom APIs",
  "CRMs",
];

export default function About() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" id="about">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/assets/about-visual.png"
          alt=""
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="container relative z-10">
        {/* Section label */}
        <AnimatedSection className="mb-10">
          <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-3 block font-mono">
            10 — The Founder
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Meet <span className="text-gradient-blue">Affan Khan</span>
          </h2>
        </AnimatedSection>

        {/* Founder identity card — photo, name, location, LinkedIn in one row */}
        <AnimatedSection delay={80} animation="fade">
          <div className="glass rounded-2xl p-6 sm:p-8 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
              {/* Headshot */}
              <div className="relative shrink-0 w-36 h-36 sm:w-44 sm:h-44">
                <img
                  src="/assets/founder-hq.png"
                  alt="Affan Khan — Founder of Flowmatic"
                  className="w-full h-full object-cover rounded-2xl ring-2 ring-[oklch(0.65_0.18_250/0.4)] shadow-[0_0_40px_oklch(0.65_0.18_250/0.2)]"
                />
                <div className="absolute -bottom-2 -right-2 bg-[oklch(0.65_0.18_250)] text-white text-[10px] sm:text-xs font-semibold font-mono px-3 py-1.5 rounded-full">
                  FOUNDER
                </div>
              </div>

              {/* Name + contact */}
              <div className="flex-1 min-w-0">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 font-display">
                  Affan Khan
                </h3>
                <p className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <MapPin size={14} className="text-[oklch(0.65_0.18_250)] shrink-0" />
                  Karachi, Pakistan — working with businesses across Pakistan
                </p>
                <a
                  href="https://www.linkedin.com/in/affankhan20/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A66C2]/15 border border-[#0A66C2]/30 text-sm font-semibold text-[#6CB4EE] hover:bg-[#0A66C2]/25 transition-colors duration-200"
                >
                  <Linkedin size={16} />
                  Connect on LinkedIn
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Bio — full width, clearly readable */}
        <AnimatedSection delay={120} animation="fade">
          <div className="max-w-3xl space-y-5 text-muted-foreground leading-relaxed text-base mb-16">
            <p>
              I'm 20, based in Karachi, and I build AI systems that save businesses
              hours every week. I run{" "}
              <span className="text-foreground font-semibold">Flowmatic</span> — we
              automate the repetitive work that's quietly killing your team's time.
              No complex setups. No developers needed. Just clean automations built
              on <span className="font-mono text-[oklch(0.75_0.14_200)]">n8n</span> that
              actually work.
            </p>
            <p>
              I recently built a multi-agent AI system from scratch in 5 days. I
              figure things out by building them — not waiting until everything is
              perfect. My background: AI Agents &amp; WhatsApp Bots for small
              businesses in Pakistan. I help businesses save{" "}
              <span className="text-foreground font-semibold">10+ hours per week</span>{" "}
              — founder @ Flowmatic.
            </p>
          </div>
        </AnimatedSection>

        {/* What that looks like in practice */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <AnimatedSection>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-6 font-display">
                What that looks like{" "}
                <span className="text-gradient-blue">in practice</span>
              </h3>
            </AnimatedSection>
            <div className="grid sm:grid-cols-2 gap-4">
              {practicalExamples.map((item, i) => (
                <AnimatedSection
                  key={item.title}
                  delay={120 + i * 60}
                  animation="fade"
                >
                  <div className="glass rounded-xl p-5 h-full hover:border-[oklch(0.65_0.18_250/0.3)] transition-all duration-300 hover:-translate-y-0.5 group">
                    <div className="w-10 h-10 rounded-lg bg-[oklch(0.65_0.18_250/0.1)] border border-[oklch(0.65_0.18_250/0.2)] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <item.icon
                        size={18}
                        className="text-[oklch(0.65_0.18_250)]"
                      />
                    </div>
                    <h4 className="text-sm font-semibold mb-1.5 font-display">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Right: offer banner + how I build */}
          <div className="lg:col-span-5 space-y-5">
            {/* Offer banner */}
            <AnimatedSection delay={150} animation="fade">
              <div className="rounded-xl p-5 bg-[oklch(0.65_0.18_250/0.1)] border border-[oklch(0.65_0.18_250/0.3)] border-l-4 border-l-[oklch(0.65_0.18_250)]">
                <div className="flex items-center gap-3 mb-2">
                  <Gift size={18} className="text-[oklch(0.65_0.18_250)]" />
                  <span className="text-sm font-semibold font-display">
                    This month's offer
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Offering{" "}
                  <span className="text-foreground font-semibold">
                    2 FREE automation setups
                  </span>{" "}
                  this month to build case studies. Running a business and tired of
                  doing things manually?{" "}
                  <a
                    href="#contact"
                    className="text-[oklch(0.75_0.14_200)] font-medium hover:underline"
                  >
                    Send me a message →
                  </a>
                </p>
              </div>
            </AnimatedSection>

            {/* How I build */}
            <AnimatedSection delay={200} animation="fade">
              <div className="glass-strong rounded-2xl p-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  How I build
                </h4>
                <div className="grid grid-cols-2 gap-4 mb-5">
                  <div className="rounded-xl p-4 bg-[oklch(0.15_0.025_260/0.5)] border border-white/5">
                    <div className="text-2xl font-bold font-mono text-[oklch(0.65_0.18_250)] mb-1">
                      5 days
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Multi-agent AI system, built from scratch
                    </div>
                  </div>
                  <div className="rounded-xl p-4 bg-[oklch(0.15_0.025_260/0.5)] border border-white/5">
                    <div className="text-2xl font-bold font-mono text-[oklch(0.75_0.14_200)] mb-1">
                      n8n
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Clean automations that actually work
                    </div>
                  </div>
                </div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Technology Stack
                </h5>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-md text-xs font-mono font-medium bg-[oklch(0.20_0.03_260)] text-muted-foreground border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
