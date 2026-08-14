import { TrendingUp, Clock, DollarSign } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const caseStudies = [
  {
    company: "Meridian Properties",
    industry: "Residential Real Estate",
    teamSize: "15 Agents",
    problem:
      "Leading with 300+ leads/month but converting only 2%. Agents spending 60% of their time on admin. WhatsApp inquiries going unanswered for 6+ hours.",
    solution:
      "Implemented AI lead qualification, WhatsApp auto-responses, automated CRM updates, and property matching engine. Agents now focus only on high-intent buyers.",
    timeline: "6 weeks implementation",
    architecture: [
      "Facebook/Meta Lead Ads",
      "AI Qualification Layer",
      "CRM Sync (HubSpot)",
      "WhatsApp Business API",
      "Property Matching AI",
      "Calendar Automation",
    ],
    results: [
      { metric: "Conversion Rate", value: "+310%", icon: TrendingUp },
      { metric: "Response Time", value: "45s avg", icon: Clock },
      { metric: "Revenue Increase", value: "+$840K/yr", icon: DollarSign },
    ],
    accent: "oklch(0.65 0.18 250)",
  },
  {
    company: "Atlas Development Group",
    industry: "Property Development",
    teamSize: "35 Sales Team",
    problem:
      "Launching new developments with 1000+ inquiries. Sales team overwhelmed. Manual property matching taking days. CRM data consistently outdated.",
    solution:
      "Built a complete AI sales infrastructure: automated inquiry handling, intelligent property recommendation engine, automated follow-up sequences, and real-time pipeline dashboard.",
    timeline: "8 weeks implementation",
    architecture: [
      "Multi-channel Lead Capture",
      "AI Intent Classification",
      "Property Recommendation Engine",
      "Automated Follow-up Sequences",
      "Real-time Dashboard",
      "Voice AI Receptionist",
    ],
    results: [
      { metric: "Inquiries Handled", value: "1000+/mo", icon: TrendingUp },
      { metric: "Admin Time Cut", value: "-73%", icon: Clock },
      { metric: "Pipeline Value", value: "+$2.1M", icon: DollarSign },
    ],
    accent: "oklch(0.70 0.16 250)",
  },
  {
    company: "Pinnacle Realty",
    industry: "Commercial Real Estate",
    teamSize: "8 Agents",
    problem:
      "Small team struggling to compete with larger agencies. Missing leads during after-hours. No system for nurturing long-cycle commercial deals.",
    solution:
      "Deployed 24/7 AI receptionist, automated lead nurturing sequences for 6-12 month sales cycles, AI-powered market insights, and automated proposal generation.",
    timeline: "4 weeks implementation",
    architecture: [
      "24/7 AI Receptionist",
      "Long-cycle Nurturing",
      "Market Data Automation",
      "Proposal Generator",
      "Pipeline Dashboard",
      "WhatsApp Automation",
    ],
    results: [
      { metric: "After-hours Leads", value: "+420%", icon: TrendingUp },
      { metric: "Deal Cycle", value: "-35%", icon: Clock },
      { metric: "Closed Deals", value: "+8/quarter", icon: DollarSign },
    ],
    accent: "oklch(0.72 0.14 160)",
  },
];

export default function CaseStudies() {
  return (
    <section className="py-24 lg:py-32 bg-[oklch(0.14_0.025_260/0.3)] relative" id="case-studies">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container relative z-10">
        {/* Asymmetric header */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-4 block font-mono">
                06 — Case Studies
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                Real results from{" "}
                <span className="text-gradient-blue">real agencies</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                See how agencies like yours transformed their operations with Flowmatic automation systems.
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="text-3xl font-bold font-mono text-[oklch(0.65_0.18_250)] mb-1">5-10x</div>
              <div className="text-sm text-muted-foreground">Average ROI within 90 days</div>
            </div>
          </div>
        </AnimatedSection>

        {/* Staggered cards */}
        <div className="space-y-8">
          {caseStudies.map((study, i) => (
            <AnimatedSection key={i} delay={i * 80}>
              <div
                className={`glass rounded-2xl p-8 lg:p-10 hover:border-[oklch(0.65_0.18_250/0.2)] transition-all duration-300 relative overflow-hidden ${
                  i % 2 === 1 ? "lg:ml-8" : "lg:mr-8"
                }`}
              >
                {/* Left accent bar */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-1"
                  style={{ backgroundColor: study.accent, opacity: 0.4 }}
                />

                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-xl lg:text-2xl font-bold font-display mb-1">
                      {study.company}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                      <span>{study.industry}</span>
                      <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                      <span>{study.teamSize}</span>
                      <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                      <span>{study.timeline}</span>
                    </div>
                  </div>
                </div>

                {/* Problem & Solution */}
                <div className="grid lg:grid-cols-2 gap-6 mb-8">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-red-400/80 mb-2 block">
                      The Problem
                    </span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {study.problem}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.65_0.18_250)] mb-2 block">
                      Our Solution
                    </span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Architecture */}
                <div className="mb-8">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
                    Automation Architecture
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {study.architecture.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-md text-xs font-medium bg-[oklch(0.20_0.03_260)] text-muted-foreground border border-white/5"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div className="grid grid-cols-3 gap-4">
                  {study.results.map((result) => (
                    <div
                      key={result.metric}
                      className="rounded-lg p-4 bg-[oklch(0.15_0.025_260/0.5)] border border-white/5"
                    >
                      <result.icon
                        size={14}
                        className="text-[oklch(0.65_0.18_250)] mb-2"
                      />
                      <div className="text-lg font-bold font-mono text-foreground mb-1">
                        {result.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {result.metric}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
