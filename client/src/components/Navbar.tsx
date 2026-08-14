/**
 * Style: Midnight Architecture — sticky nav with glass blur.
 * Includes EN/UR language toggle (Noto Nastaliq Urdu for Urdu).
 */
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang, t } from "@/lib/i18n";

const navKeys = [
  { key: "nav_solutions", href: "#solutions" },
  { key: "nav_lead_qualification", href: "#lead-qualification" },
  { key: "nav_workflows", href: "#workflows" },
  { key: "nav_case_studies", href: "#case-studies" },
  { key: "nav_demos", href: "#demos" },
  { key: "nav_roi", href: "#roi" },
  { key: "nav_pricing", href: "#pricing" },
  { key: "nav_faq", href: "#faq" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLang();
  const isUr = lang === "ur";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLang = () => setLang(isUr ? "en" : "ur");

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[oklch(0.12_0.025_260/0.85)] backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      )}
      dir={isUr ? "rtl" : "ltr"}
    >
      <div className="container flex items-center justify-between h-16 lg:h-20">
        <a href="#" className="flex items-center gap-2.5">
          <img
            src="/assets/flowmatic-logo.png"
            alt="Flowmatic"
            className="w-8 h-8"
          />
          <span className="font-display text-xl font-bold tracking-tight text-foreground">
            Flowmatic
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {navKeys.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm text-muted-foreground hover:text-foreground transition-colors duration-200",
                isUr && "font-urdu text-[15px]"
              )}
            >
              {t(link.key, lang)}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          {/* Language toggle */}
          <button
            onClick={toggleLang}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-colors duration-200",
              isUr
                ? "font-urdu border-[oklch(0.65_0.18_250/0.4)] text-[oklch(0.75_0.14_200)] bg-[oklch(0.65_0.18_250/0.08)]"
                : "border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20"
            )}
            aria-label="Switch language"
          >
            <span className="font-display">EN</span>
            <span className="opacity-40">/</span>
            <span className="font-urdu">اردو</span>
          </button>
          <a
            href="#contact"
            className="btn-primary btn-serif px-5 py-2.5 rounded-lg text-sm font-semibold text-white"
          >
            {t("nav_cta", lang)}
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden glass-strong border-t border-white/5" dir={isUr ? "rtl" : "ltr"}>
          <div className="container py-6 flex flex-col gap-4">
            {navKeys.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "text-base text-muted-foreground hover:text-foreground transition-colors py-2",
                  isUr && "font-urdu text-right"
                )}
              >
                {t(link.key, lang)}
              </a>
            ))}
            <div className="flex items-center gap-3 py-2">
              <button
                onClick={toggleLang}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border",
                  isUr
                    ? "font-urdu border-[oklch(0.65_0.18_250/0.4)] text-[oklch(0.75_0.14_200)] bg-[oklch(0.65_0.18_250/0.08)]"
                    : "border-white/10 text-muted-foreground"
                )}
              >
                <span className="font-display">EN</span>
                <span className="opacity-40">/</span>
                <span className="font-urdu">اردو</span>
              </button>
            </div>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary btn-serif mt-2 px-5 py-3 rounded-lg text-sm font-semibold text-white text-center"
            >
              {t("nav_cta", lang)}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
