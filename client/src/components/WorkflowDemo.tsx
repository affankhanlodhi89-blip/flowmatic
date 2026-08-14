import { useState, useEffect } from "react";
import {
  Facebook,
  Sparkles,
  Database,
  Search,
  MessageCircle,
  CalendarCheck,
  BarChart3,
  ChevronRight,
  Play,
  Pause,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const workflowSteps = [
  {
    id: "lead",
    icon: Facebook,
    label: "Facebook Lead",
    description: "New lead captured from ad campaign",
    color: "oklch(0.65 0.18 250)",
  },
  {
    id: "qualify",
    icon: Sparkles,
    label: "AI Qualification",
    description: "Lead scored and enriched with AI",
    color: "oklch(0.70 0.16 250)",
  },
  {
    id: "crm",
    icon: Database,
    label: "CRM Update",
    description: "Data synced to your CRM automatically",
    color: "oklch(0.72 0.15 240)",
  },
  {
    id: "match",
    icon: Search,
    label: "Property Matching",
    description: "AI finds best property matches",
    color: "oklch(0.73 0.14 220)",
  },
  {
    id: "whatsapp",
    icon: MessageCircle,
    label: "WhatsApp Follow-up",
    description: "Personalized message sent via WhatsApp",
    color: "oklch(0.75 0.14 200)",
  },
  {
    id: "schedule",
    icon: CalendarCheck,
    label: "Viewing Scheduled",
    description: "Appointment booked in calendar",
    color: "oklch(0.74 0.13 180)",
  },
  {
    id: "dashboard",
    icon: BarChart3,
    label: "Dashboard Updated",
    description: "Real-time metrics refreshed",
    color: "oklch(0.72 0.14 160)",
  },
];

export default function WorkflowDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflowSteps.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section className="py-24 lg:py-32 relative" id="workflows">
      {/* Background orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[oklch(0.65_0.18_250/0.04)] blur-[150px]" />

      <div className="container relative z-10">
        {/* Asymmetric header */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-4 block font-mono">
                04 — Live Demo
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                Watch automation{" "}
                <span className="text-gradient-blue">in action</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                From lead capture to closed deal — every step automated, every second optimized.
              </p>
            </div>
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-sm font-medium hover:border-[oklch(0.65_0.18_250/0.3)] transition-colors"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                {isPlaying ? "Pause" : "Play"}
              </button>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="max-w-5xl mx-auto">
            {/* Workflow Pipeline */}
            <div className="glass-strong rounded-2xl p-6 sm:p-8 border border-[oklch(0.65_0.18_250/0.15)]">
              {/* Desktop: Horizontal flow */}
              <div className="hidden lg:flex items-center justify-between relative">
                {workflowSteps.map((step, i) => (
                  <div key={step.id} className="flex items-center">
                    <div
                      className="flex flex-col items-center gap-2 transition-all duration-500"
                      style={{
                        opacity: i <= activeStep ? 1 : 0.3,
                        transform: i === activeStep ? "scale(1.1)" : "scale(1)",
                      }}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                          i === activeStep
                            ? "glow-blue-strong"
                            : i < activeStep
                            ? "glow-blue"
                            : ""
                        }`}
                        style={{
                          backgroundColor:
                            i <= activeStep
                              ? `${step.color}/0.2`
                              : "oklch(0.25 0.02 260 / 0.3)",
                          border: `1px solid ${
                            i <= activeStep
                              ? `${step.color}/0.4`
                              : "oklch(0.35 0.03 260 / 0.2)"
                          }`,
                        }}
                      >
                        <step.icon
                          size={20}
                          style={{
                            color: i <= activeStep ? step.color : "oklch(0.5 0.03 260)",
                          }}
                        />
                      </div>
                      <span
                        className="text-xs font-medium text-center max-w-[80px]"
                        style={{
                          color: i <= activeStep ? step.color : "oklch(0.5 0.03 260)",
                        }}
                      >
                        {step.label}
                      </span>
                    </div>
                    {i < workflowSteps.length - 1 && (
                      <div className="mx-2 flex items-center">
                        <ChevronRight
                          size={16}
                          className="transition-all duration-300"
                          style={{
                            color:
                              i < activeStep
                                ? "oklch(0.70 0.14 220)"
                                : "oklch(0.35 0.03 260 / 0.3)",
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Mobile: Vertical flow */}
              <div className="lg:hidden flex flex-col gap-4">
                {workflowSteps.map((step, i) => (
                  <div
                    key={step.id}
                    className="flex items-center gap-4 transition-all duration-500"
                    style={{
                      opacity: i <= activeStep ? 1 : 0.3,
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-500"
                      style={{
                        backgroundColor:
                          i <= activeStep
                            ? `${step.color}/0.2`
                            : "oklch(0.25 0.02 260 / 0.3)",
                        border: `1px solid ${
                          i <= activeStep
                            ? `${step.color}/0.4`
                            : "oklch(0.35 0.03 260 / 0.2)"
                        }`,
                      }}
                    >
                      <step.icon
                        size={16}
                        style={{
                          color: i <= activeStep ? step.color : "oklch(0.5 0.03 260)",
                        }}
                      />
                    </div>
                    <div>
                      <span
                        className="text-sm font-semibold block"
                        style={{
                          color: i <= activeStep ? step.color : "oklch(0.5 0.03 260)",
                        }}
                      >
                        {step.label}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {step.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Status bar */}
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isPlaying ? "bg-green-400 pulse-dot" : "bg-muted-foreground"
                    }`}
                  />
                  <span className="text-xs text-muted-foreground font-mono">
                    {isPlaying ? "SIMULATING — LEAD PIPELINE ACTIVE" : "PAUSED"}
                  </span>
                </div>
                <div className="flex lg:hidden">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors font-mono"
                  >
                    {isPlaying ? "Pause" : "Resume"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
