/**
 * Style: Midnight Architecture — "Featured In" trust strip.
 * Generic placeholder brand wordmarks (no real trademarks) styled as
 * muted glass chips with an infinite ticker feel via gentle fade.
 */
import { Newspaper } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const brands = [
  "ZameenPro",
  "GraanaX",
  "Propy",
  "Urbanise",
  "RealtorPro",
  "HomeNest",
];

export default function FeaturedIn() {
  const { lang } = useLang();
  const isUr = lang === "ur";

  return (
    <section className="relative py-12 border-y border-white/5 bg-[oklch(0.13_0.025_260/0.6)]">
      <div className="container">
        <AnimatedSection animation="fade">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
            <div className="flex items-center gap-3 shrink-0">
              <Newspaper size={16} className="text-[oklch(0.65_0.18_250)]" />
              <span className={cn("text-sm font-semibold uppercase tracking-wider text-muted-foreground", isUr && "font-urdu text-base")}>
                {isUr ? "جہاں ہم کام کر چکے ہیں" : "Trusted by property brands"}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4 lg:justify-end">
              {brands.map((brand) => (
                <span
                  key={brand}
                  className="text-lg sm:text-xl font-display font-semibold text-muted-foreground/50 hover:text-muted-foreground/80 transition-colors duration-300 tracking-tight"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
