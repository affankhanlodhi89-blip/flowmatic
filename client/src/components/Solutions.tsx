/**
 * Style: Midnight Architecture - solutions section.
 * Layout: centered header on top, clean 2-column card grid below.
 * No sticky side rail on narrow viewports — cards never collide with headline text.
 */
import { Bot, MessageSquare, Database, Calendar, Phone, Brain, Workflow, BarChart3 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const solutions = [
  {
    icon: Bot,
    title: "AI Lead Qualification",
    description: "Automatically score and qualify every inbound lead in real-time. Route hot leads to your best closers instantly.",
    color: "oklch(0.65 0.18 250)",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Automation",
    description: "AI-powered WhatsApp responses in under 60 seconds. Natural conversation that feels human, never robotic.",
    color: "oklch(0.70 0.16 250)",
  },
  {
    icon: Database,
    title: "CRM Automation",
    description: "Zero manual data entry. Leads, interactions, and follow-ups sync automatically. Your CRM stays current without agent intervention.",
    color: "oklch(0.72 0.15 240)",
  },
  {
    icon: Calendar,
    title: "Appointment Scheduling",
    description: "AI books viewings directly into your team's calendar. No back-and-forth, no double-booking, no missed appointments.",
    color: "oklch(0.73 0.14 220)",
  },
  {
    icon: Phone,
    title: "AI Receptionist",
    description: "24/7 intelligent call handling. Routes inquiries, answers FAQs, and escalates high-value leads to your team.",
    color: "oklch(0.75 0.14 200)",
  },
  {
    icon: Brain,
    title: "Property Matching",
    description: "AI analyzes buyer preferences and automatically matches properties from your portfolio in seconds.",
    color: "oklch(0.74 0.13 180)",
  },
  {
    icon: Workflow,
    title: "Internal Workflow Automation",
    description: "Automate contracts, compliance checks, reporting, and internal processes. Reduce admin overhead by 70%.",
    color: "oklch(0.72 0.14 160)",
  },
  {
    icon: BarChart3,
    title: "Real-Time Dashboards",
    description: "Live visibility into pipeline health, agent performance, and conversion metrics. Make decisions with data, not guesswork.",
    color: "oklch(0.68 0.15 140)",
  },
];

export default function Solutions() {
  return (
    <section className="py-24 lg:py-32 bg-[oklch(0.14_0.025_260/0.3)] relative" id="solutions">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      <div className="container relative z-10">
        {/* Header block — full width, clearly separated from the cards */}
        <AnimatedSection className="mb-14 max-w-2xl">
          <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-4 block font-mono">
            02 — Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5">
            Complete automation{" "}
            <span className="text-gradient-blue">architecture</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            We don't sell software. We design and implement complete AI systems
            tailored to your agency's operations.
          </p>
        </AnimatedSection>

        {/* Cards — clean 2-column grid, no overlap with header */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {solutions.map((solution, i) => (
            <AnimatedSection
              key={solution.title}
              delay={Math.min(i * 60, 300)}
              animation="fade"
            >
              <div className="glass rounded-xl p-6 h-full hover:border-[oklch(0.65_0.18_250/0.3)] transition-all duration-300 hover:-translate-y-0.5 group relative overflow-hidden">
                {/* Flow line at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[oklch(0.65_0.18_250)] to-[oklch(0.75_0.14_200)] opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
                <div className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${solution.color}/0.1`,
                      border: `1px solid ${solution.color}/0.3`,
                    }}
                  >
                    <solution.icon size={20} style={{ color: solution.color }} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold mb-2 font-display">
                      {solution.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
