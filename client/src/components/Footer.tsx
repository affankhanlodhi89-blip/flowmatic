import { ArrowRight, Linkedin } from "lucide-react";

const footerLinks = [
  { label: "Solutions", href: "#solutions" },
  { label: "Workflows", href: "#workflows" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "ROI Calculator", href: "#roi" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="py-16 border-t border-white/5 bg-[oklch(0.10_0.02_260)]">
      <div className="container">
        <div className="grid lg:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/assets/flowmatic-logo.png"
                alt="Flowmatic"
                className="w-8 h-8"
              />
              <span className="font-display text-xl font-bold tracking-tight text-foreground">
                Flowmatic
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              AI automation infrastructure for real estate agencies. Automate Everything. Close More Deals.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-4">
            {footerLinks.slice(0, 8).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="lg:text-right">
            <p className="text-sm text-muted-foreground mb-4">
              Ready to transform your agency's operations?
            </p>
            <a
              href="#contact"
              className="btn-serif inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white btn-primary"
            >
              Book a Free Demo
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2024 Flowmatic. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <a
              href="https://www.linkedin.com/in/affankhan20/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#6CB4EE] transition-colors duration-200"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
            <span>Privacy Policy</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
            <span>Terms of Service</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
            <span>Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
