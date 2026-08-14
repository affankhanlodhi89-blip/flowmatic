import { Check, ArrowRight, Sparkles } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const plans = [
  {
    name: "Starter",
    subtitle: "For agencies ready to automate",
    price: "$2,500",
    period: "one-time setup + $499/mo",
    features: [
      "AI Lead Qualification",
      "WhatsApp Auto-Responses",
      "Basic CRM Integration",
      "1 Automation Workflow",
      "Monthly Performance Report",
      "Email Support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    subtitle: "For scaling agencies",
    price: "$5,000",
    period: "one-time setup + $999/mo",
    features: [
      "Everything in Starter",
      "AI Property Matching",
      "Appointment Scheduling",
      "Up to 5 Workflows",
      "Real-Time Dashboard",
      "Priority Support",
      "Bi-weekly Strategy Calls",
      "Custom Integrations",
    ],
    cta: "Scale Your Agency",
    popular: true,
  },
  {
    name: "Enterprise",
    subtitle: "For large brokerages",
    price: "Custom",
    period: "Tailored to your operations",
    features: [
      "Everything in Growth",
      "AI Sales Agent",
      "AI Receptionist",
      "Unlimited Workflows",
      "Custom Dashboard",
      "Dedicated Account Manager",
      "On-site Implementation",
      "White-label Solutions",
      "SLA Guarantee",
    ],
    cta: "Talk to Sales",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-24 lg:py-32 bg-[oklch(0.14_0.025_260/0.3)] relative" id="pricing">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[oklch(0.65_0.18_250/0.04)] blur-[150px]" />

      <div className="container relative z-10">
        {/* Asymmetric header */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-4 block font-mono">
                08 — Pricing
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                Invest in automation,{" "}
                <span className="text-gradient-blue">not admin</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Every plan pays for itself within the first month. Most agencies see 5-10x ROI.
              </p>
            </div>
            <div className="hidden lg:block text-right">
              <div className="text-3xl font-bold font-mono text-[oklch(0.65_0.18_250)] mb-1">90-day</div>
              <div className="text-sm text-muted-foreground">ROI guarantee on all plans</div>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <AnimatedSection key={plan.name} delay={i * 80} className={plan.popular ? "md:mt-4" : ""}>
              <div
                className={`rounded-2xl p-8 h-full flex flex-col relative ${
                  plan.popular
                    ? "glass-strong border-[oklch(0.65_0.18_250/0.4)] glow-blue lg:scale-105"
                    : "glass"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[oklch(0.65_0.18_250)] text-white">
                      <Sparkles size={12} />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold font-display mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{plan.subtitle}</p>
                </div>

                <div className="mb-6">
                  <div className="text-3xl font-bold font-display mb-1">
                    {plan.price}
                  </div>
                  <div className="text-sm text-muted-foreground">{plan.period}</div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className="text-[oklch(0.65_0.18_250)] mt-0.5 shrink-0"
                      />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    plan.popular
                      ? "btn-primary text-white"
                      : "glass text-foreground hover:border-[oklch(0.65_0.18_250/0.3)]"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={16} />
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
