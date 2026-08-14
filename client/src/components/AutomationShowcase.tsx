import { Code2, Zap, Layers, GitBranch, Shield, Gauge } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    icon: Code2,
    title: "Custom Workflows",
    description: "Every automation is built specifically for your agency — not a one-size-fits-all template.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Sub-second response times. Your leads never wait, never go cold, never fall through.",
  },
  {
    icon: Layers,
    title: "Seamless Integration",
    description: "Connects with your existing CRM, WhatsApp, Facebook, Google Workspace, and 50+ platforms.",
  },
  {
    icon: GitBranch,
    title: "Version Controlled",
    description: "Every change is tracked, testable, and reversible. Rollback in seconds if needed.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 compliant infrastructure with encrypted data at rest and in transit.",
  },
  {
    icon: Gauge,
    title: "Performance Monitoring",
    description: "Real-time dashboards show every metric. Know exactly how your automations perform.",
  },
];

export default function AutomationShowcase() {
  return (
    <section className="py-24 lg:py-32 bg-[oklch(0.14_0.025_260/0.3)] relative overflow-hidden">
      {/* Dashboard mockup background */}
      <div className="absolute inset-0 opacity-30">
        <img
          src="/assets/dashboard-mockup.png"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.14_0.025_260)] via-[oklch(0.14_0.025_260/0.7)] to-[oklch(0.14_0.025_260)]" />
      </div>

      <div className="container relative z-10">
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-4 block font-mono">
              05 — Platform
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              Built like{" "}
              <span className="text-gradient-blue">infrastructure</span>,
              <br />
              not like software
            </h2>
            <p className="text-lg text-muted-foreground">
              Flowmatic systems are engineered with the same rigor as mission-critical infrastructure. Reliable, scalable, and monitored 24/7.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, i) => (
                <div
                  key={feature.title}
                  className="glass rounded-xl p-5 hover:border-[oklch(0.65_0.18_250/0.2)] transition-all duration-300 group"
                >
                  <feature.icon size={18} className="text-[oklch(0.65_0.18_250)] mb-3 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-sm font-semibold mb-2 font-display">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Workflow illustration */}
        <AnimatedSection delay={200}>
          <div className="max-w-3xl mx-auto mt-16">
            <div className="glass-strong rounded-2xl p-6 border border-[oklch(0.65_0.18_250/0.15)]">
              <img
                src="/assets/workflow-illustration.png"
                alt="Flowmatic Automation Architecture"
                className="w-full rounded-lg opacity-80"
              />
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground font-mono">
                <Zap size={12} className="text-[oklch(0.65_0.18_250)]" />
                <span>Automated lead pipeline — 7 stages, 0 manual intervention</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
