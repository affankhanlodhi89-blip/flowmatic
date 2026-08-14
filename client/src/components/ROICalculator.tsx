import { useState, useEffect, useRef } from "react";
import { Calculator, DollarSign, Clock, TrendingUp } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

/**
 * Live-updating display value that animates smoothly toward a target number
 * using requestAnimationFrame, so result cards update instantly while the
 * user drags any slider. Uses a simple spring-like lerp for fluid motion.
 */
function LiveValue({
  target,
  format,
  color,
}: {
  target: number;
  format: (v: number) => string;
  color?: string;
}) {
  const [display, setDisplay] = useState(target);
  const targetRef = useRef(target);
  const displayRef = useRef(target);

  useEffect(() => {
    targetRef.current = target;
  }, [target]);

  useEffect(() => {
    let raf: number;
    const tick = () => {
      const diff = targetRef.current - displayRef.current;
      if (Math.abs(diff) < 0.5) {
        displayRef.current = targetRef.current;
        setDisplay(targetRef.current);
        return; // settled until target changes
      }
      displayRef.current += diff * 0.15;
      setDisplay(displayRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span className={color}>
      {format(Math.round(display))}
    </span>
  );
}

export default function ROICalculator() {
  const [leads, setLeads] = useState(200);
  const [commission, setCommission] = useState(15000);
  const [lostLeads, setLostLeads] = useState(30);
  const [responseTime, setResponseTime] = useState(120);

  // Live calculations — recompute on every slider drag
  const recoveredDeals = (leads * (lostLeads / 100)) / 12; // deals lost per year from the % attrition
  const revenueSaved = Math.floor(lostLeads * commission * 0.35);
  const hoursSaved = Math.floor(leads * 0.5 * 12); // 30 min/lead manual work x 12 months
  const potentialGrowth = Math.floor(revenueSaved * 2.5);

  return (
    <section className="py-24 lg:py-32 relative" id="roi">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[oklch(0.65_0.18_250/0.04)] blur-[150px]" />

      <div className="container relative z-10" id="roi-calculator">
        {/* Asymmetric header */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <span className="text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)] mb-4 block font-mono">
                07 — ROI Calculator
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                Calculate your{" "}
                <span className="text-gradient-blue">lost revenue</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Drag the sliders to match your agency — every result number updates live in real time.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="max-w-5xl mx-auto">
            <div className="glass-strong rounded-2xl p-8 lg:p-10 border border-[oklch(0.65_0.18_250/0.15)]">
              <div className="grid lg:grid-cols-2 gap-10">
                {/* Inputs */}
                <div className="space-y-8">
                  <h3 className="text-lg font-semibold font-display flex items-center gap-2">
                    <Calculator size={20} className="text-[oklch(0.65_0.18_250)]" />
                    Your Agency Numbers
                  </h3>

                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-sm text-muted-foreground">Monthly Leads</label>
                      <span className="text-sm font-mono font-semibold text-foreground">{leads}</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="1000"
                      step="10"
                      value={leads}
                      onChange={(e) => setLeads(Number(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, oklch(0.65 0.18 250) ${((leads - 10) / 990) * 100}%, oklch(0.25 0.03 260) ${((leads - 10) / 990) * 100}%)`,
                      }}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>10</span><span>1,000</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-sm text-muted-foreground">Average Commission ($)</label>
                      <span className="text-sm font-mono font-semibold text-foreground">${commission.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="1000"
                      max="100000"
                      step="1000"
                      value={commission}
                      onChange={(e) => setCommission(Number(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, oklch(0.65 0.18 250) ${((commission - 1000) / 99000) * 100}%, oklch(0.25 0.03 260) ${((commission - 1000) / 99000) * 100}%)`,
                      }}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>$1K</span><span>$100K</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-sm text-muted-foreground">Estimated Lost Leads (%)</label>
                      <span className="text-sm font-mono font-semibold text-foreground">{lostLeads}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="60"
                      step="1"
                      value={lostLeads}
                      onChange={(e) => setLostLeads(Number(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, oklch(0.65 0.18 250) ${((lostLeads - 5) / 55) * 100}%, oklch(0.25 0.03 260) ${((lostLeads - 5) / 55) * 100}%)`,
                      }}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>5%</span><span>60%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-sm text-muted-foreground">Avg Response Time (minutes)</label>
                      <span className="text-sm font-mono font-semibold text-foreground">{responseTime} min</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="480"
                      step="5"
                      value={responseTime}
                      onChange={(e) => setResponseTime(Number(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, oklch(0.65 0.18 250) ${((responseTime - 5) / 475) * 100}%, oklch(0.25 0.03 260) ${((responseTime - 5) / 475) * 100}%)`,
                      }}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>5 min</span><span>8 hrs</span>
                    </div>
                  </div>
                </div>

                {/* Results — update live as sliders are dragged */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold font-display mb-6">
                    Your Estimated Impact
                  </h3>

                  <div className="rounded-xl p-6 bg-[oklch(0.15_0.025_260/0.5)] border border-[oklch(0.65_0.18_250/0.3)] border-l-4 border-l-[oklch(0.65_0.18_250)]">
                    <div className="flex items-center gap-3 mb-2">
                      <DollarSign size={20} className="text-[oklch(0.65_0.18_250)]" />
                      <span className="text-sm text-muted-foreground">Revenue Saved/Year</span>
                    </div>
                    <div className="text-3xl font-bold font-mono text-foreground">
                      <LiveValue
                        target={revenueSaved}
                        format={(v) => `$${v.toLocaleString()}`}
                        color="text-[oklch(0.65_0.18_250)]"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl p-6 bg-[oklch(0.15_0.025_260/0.5)] border border-[oklch(0.75_0.14_200/0.3)] border-l-4 border-l-[oklch(0.75_0.14_200)]">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock size={20} className="text-[oklch(0.75_0.14_200)]" />
                      <span className="text-sm text-muted-foreground">Hours Saved/Year</span>
                    </div>
                    <div className="text-3xl font-bold font-mono text-foreground">
                      <LiveValue
                        target={hoursSaved}
                        format={(v) => `${v.toLocaleString()} hrs`}
                        color="text-[oklch(0.75_0.14_200)]"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl p-6 bg-[oklch(0.15_0.025_260/0.5)] border border-[oklch(0.70_0.16_180/0.3)] border-l-4 border-l-[oklch(0.70_0.16_180)]">
                    <div className="flex items-center gap-3 mb-2">
                      <TrendingUp size={20} className="text-[oklch(0.70_0.16_180)]" />
                      <span className="text-sm text-muted-foreground">Potential Growth/Year</span>
                    </div>
                    <div className="text-3xl font-bold font-mono text-foreground">
                      <LiveValue
                        target={potentialGrowth}
                        format={(v) => `$${v.toLocaleString()}`}
                        color="text-[oklch(0.70_0.16_180)]"
                      />
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="btn-primary btn-serif block w-full text-center px-6 py-4 rounded-xl text-base font-semibold text-white mt-4"
                  >
                    Get a Custom ROI Analysis
                  </a>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
