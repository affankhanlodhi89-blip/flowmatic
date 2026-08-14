import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedSection from "./AnimatedSection";

const faqs = [
  {
    question: "What exactly does Flowmatic do?",
    answer:
      "Flowmatic designs and implements complete AI automation systems for real estate agencies. We don't sell software — we build custom automation infrastructure that handles lead qualification, CRM updates, WhatsApp responses, appointment scheduling, property matching, and more. Everything runs 24/7 without human intervention.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Most implementations are completed in 4-8 weeks depending on complexity. We handle everything — from discovery and architecture design to development, testing, and deployment. Your team can continue normal operations throughout the process.",
  },
  {
    question: "What CRM systems do you integrate with?",
    answer:
      "We integrate with all major CRMs including HubSpot, Salesforce, Pipedrive, Zoho, and custom solutions. We also work with WhatsApp Business API, Facebook/Meta lead systems, Google Calendar, and dozens of other platforms your agency already uses.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. All systems are built with enterprise-grade security. Data is encrypted at rest and in transit. We comply with GDPR and local data protection regulations. All automations run on secure, isolated infrastructure with SOC 2 compliant hosting.",
  },
  {
    question: "What's the ROI?",
    answer:
      "Most agencies see 5-10x ROI within the first 3 months. This comes from faster lead response (78% of buyers go with the first agent to respond), reduced admin time (40+ hours/month saved), and higher conversion rates (2-3x improvement). Use our ROI calculator above to estimate your specific returns.",
  },
  {
    question: "Do I need a technical team?",
    answer:
      "No. Flowmatic handles the entire technical implementation, maintenance, and optimization. We provide a dashboard for monitoring and a dedicated support team. You focus on closing deals — we handle the automation infrastructure.",
  },
  {
    question: "Can this work for my specific agency?",
    answer:
      "Every Flowmatic system is custom-built for your specific operations, workflows, and goals. During our free discovery call, we analyze your current processes, identify automation opportunities, and design a solution tailored to your agency's needs.",
  },
  {
    question: "What happens if something breaks?",
    answer:
      "All systems include 24/7 monitoring and automated alerting. Most issues are resolved before you even notice them. Our support SLA guarantees response within 2 hours for critical issues and 24 hours for standard requests.",
  },
];

export default function FAQ() {
  return (
    <section className="py-24 lg:py-32 relative" id="faq">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container relative z-10">
        {/* Asymmetric header */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-4 block font-mono">
                09 — FAQ
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                Questions,{" "}
                <span className="text-gradient-blue">answered</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to know about Flowmatic automation systems.
              </p>
            </div>
            <div className="hidden lg:block text-right">
              <div className="text-3xl font-bold font-mono text-[oklch(0.65_0.18_250)] mb-1">2hr</div>
              <div className="text-sm text-muted-foreground">SLA response for critical issues</div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="glass rounded-xl border-0 px-6 data-[state=open]:border-[oklch(0.65_0.18_250/0.2)] data-[state=open]:glow-blue transition-all duration-300"
                >
                  <AccordionTrigger className="text-left text-base font-medium font-display py-5 no-underline hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
