/**
 * Style: Midnight Architecture — hero with translated copy.
 * CTA buttons use .btn-serif for editorial consistency; Urdu uses RTL + Noto Nastaliq.
 */
import { ArrowRight, Zap } from "lucide-react";
import { useLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const heroStats = [
  { value: "87%", key: "hero_stat_1_label" as const },
  { value: "3x", key: "hero_stat_2_label" as const },
  { value: "40hrs", key: "hero_stat_3_label" as const },
];

export default function Hero() {
  const { lang } = useLang();
  const isUr = lang === "ur";

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/assets/hero-bg.png"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.12_0.025_260/0.3)] via-[oklch(0.12_0.025_260/0.6)] to-[oklch(0.12_0.025_260)]" />
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[oklch(0.65_0.18_250/0.08)] blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[oklch(0.75_0.14_200/0.06)] blur-[100px]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container relative z-10" dir={isUr ? "rtl" : "ltr"}>
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
            <Zap size={14} className="text-[oklch(0.75_0.14_200)]" />
            <span className={cn("text-sm font-medium text-muted-foreground", isUr && "font-urdu text-[15px]")}>
              {t("hero_badge", lang)}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight mb-6 animate-fade-up" style={{ animationDelay: "100ms" }}>
            {t("hero_title_1", lang)}{" "}
            <span className="text-gradient-blue">{t("hero_title_2", lang)}</span>
          </h1>

          {/* Subheadline */}
          <p className={cn("text-lg sm:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed animate-fade-up", isUr && "font-urdu text-xl leading-[2.2]")} style={{ animationDelay: "200ms" }}>
            {t("hero_subtitle", lang)}
          </p>

          {/* CTAs — serif editorial font on all buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "300ms" }}>
            <a
              href="#contact"
              className="btn-primary btn-serif inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-base font-semibold text-white glow-blue"
            >
              {t("hero_cta_primary", lang)}
              <ArrowRight size={18} />
            </a>
            <a
              href="#workflows"
              className="btn-serif inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-base font-medium text-muted-foreground glass hover:text-foreground transition-colors duration-200"
            >
              {t("hero_cta_secondary", lang)}
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-14 animate-fade-up" style={{ animationDelay: "400ms" }}>
            {heroStats.map((stat) => (
              <div key={stat.value} className="flex flex-col">
                <span className="text-2xl font-bold text-foreground font-display">
                  {stat.value}
                </span>
                <span className={cn("text-sm text-muted-foreground mt-1", isUr && "font-urdu")}>
                  {t(stat.key, lang)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
