import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** "move" (default, fades + slides up) or "fade" (opacity only, prevents overlap during scroll) */
  animation?: "move" | "fade";
}

export default function AnimatedSection({ children, className, delay = 0, animation = "move" }: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all ease-out",
        animation === "fade"
          ? "duration-500"
          : "duration-700",
        isVisible
          ? animation === "fade"
            ? "opacity-100"
            : "opacity-100 translate-y-0"
          : animation === "fade"
            ? "opacity-0"
            : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
