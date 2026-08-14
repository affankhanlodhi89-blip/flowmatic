import { Building2, Zap, Shield, BarChart3, Users, RefreshCw } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const trustItems = [
  { icon: Building2, text: "50+ Real Estate Agencies" },
  { icon: Zap, text: "Sub-60 Second Lead Response" },
  { icon: Shield, text: "Enterprise-Grade Security" },
  { icon: BarChart3, text: "Real-Time Performance Dashboard" },
  { icon: Users, text: "Dedicated Implementation Team" },
  { icon: RefreshCw, text: "24/7 System Monitoring" },
];

export default function TrustBar() {
  return (
    <section className="py-16 border-y border-white/5 bg-[oklch(0.14_0.025_260/0.5)]">
      <div className="container">
        <AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {trustItems.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center gap-2 py-4 group hover:bg-white/[0.02] rounded-xl transition-colors duration-300"
              >
                <item.icon size={20} className="text-[oklch(0.65_0.18_250)] group-hover:scale-110 transition-transform duration-300" />
                <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
