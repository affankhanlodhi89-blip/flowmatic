import { AlertCircle, Clock, FileX, Users, Search, TrendingDown } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const painPoints = [
  {
    icon: AlertCircle,
    title: "Leads Are Ignored",
    description: "78% of buyers go with the first agent who responds. Your team is losing deals before they even start the conversation.",
    stat: "78%",
  },
  {
    icon: Clock,
    title: "Slow WhatsApp Replies",
    description: "Average response time of 4+ hours means leads go cold. By the time your agent replies, they've already contacted your competitor.",
    stat: "4+ hrs",
  },
  {
    icon: FileX,
    title: "CRM Is Outdated",
    description: "Agents don't update records. Follow-ups get forgotten. Your pipeline is a black hole of missed opportunities and stale data.",
    stat: "$0",
  },
  {
    icon: Users,
    title: "Agents Waste Time on Unqualified Buyers",
    description: "Your best closers spend hours on tire-kickers instead of high-intent buyers. Manual qualification is killing productivity.",
    stat: "60%",
  },
  {
    icon: Search,
    title: "Property Matching Takes Forever",
    description: "Agents manually search listings for each lead. What takes hours should take seconds with intelligent AI matching.",
    stat: "3hrs",
  },
  {
    icon: TrendingDown,
    title: "Scaling Requires Hiring",
    description: "Growing your agency means hiring more agents and admin staff. The cost compounds faster than your revenue.",
    stat: "-35%",
  },
];

export default function PainPoints() {
  return (
    <section className="py-24 lg:py-32 relative" id="problems">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[oklch(0.55_0.2 20/0.04)] blur-[150px]" />

      <div className="container relative z-10">
        {/* Asymmetric header */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-4 block font-mono">
                01 — The Problem
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                Your agency is bleeding revenue{" "}
                <span className="text-gradient-blue">on autopilot</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Every hour of delay, every missed follow-up, every unqualified lead your team wastes time on — it adds up to six figures in lost deals per year.
              </p>
            </div>
            <div className="hidden lg:block text-right">
              <div className="text-3xl font-bold font-mono text-[oklch(0.55_0.2 20)] mb-1">$2.4M+</div>
              <div className="text-sm text-muted-foreground">Avg. annual revenue lost per agency</div>
            </div>
          </div>
        </AnimatedSection>

        {/* Asymmetric 3-col grid with stagger */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {painPoints.map((point, i) => (
            <AnimatedSection key={i} delay={i * 60} className={i % 3 === 1 ? "lg:mt-8" : ""}>
              <div className="glass rounded-xl p-6 h-full hover:border-[oklch(0.65_0.18_250/0.3)] transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[oklch(0.55_0.2_20/0.4)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[oklch(0.55_0.2_20/0.1)] flex items-center justify-center group-hover:bg-[oklch(0.55_0.2_20/0.15)] transition-colors">
                    <point.icon size={20} className="text-[oklch(0.65_0.2_20)]" />
                  </div>
                  <span className="text-2xl font-bold font-mono text-[oklch(0.55_0.2_20/0.6)]">
                    {point.stat}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-3 font-display">
                  {point.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {point.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
