/**
 * Style: Midnight Architecture — a product-like lead-scoring workflow.
 * Anchors Flowmatic's real n8n workflow video with a concise routing simulation.
 */
import { useRef, useState } from "react";
import { BadgeCheck, CircleDot, Clock3, Film, Loader2, LockKeyhole, Play, Route, Sparkles, Upload, UserRoundCheck } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { cn } from "@/lib/utils";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import { isStaticDeployment } from "@/lib/deployment";
import { trpc } from "@/lib/trpc";
import { prepareDemoVideoUpload } from "@/lib/demoVideoUpload";
import { toast } from "sonner";

const leads = [
  { initials: "AK", name: "Ayesha Khan", source: "Zameen listing", score: 91, status: "Hot lead", route: "Senior closer", response: "WhatsApp in 18 sec" },
  { initials: "HM", name: "Hassan Malik", source: "Website form", score: 74, status: "Qualified", route: "Sales team", response: "CRM + calendar" },
  { initials: "SF", name: "Sara Farooq", source: "Meta lead form", score: 48, status: "Nurture", route: "Follow-up flow", response: "3-day sequence" },
];

const staticWorkflowVideoUrl = import.meta.env.VITE_WORKFLOW_VIDEO_URL || "/assets/lead-qualification-workflow-pages.mp4";

function scoreTone(score: number) {
  if (score >= 80) return "text-emerald-300 border-emerald-400/25 bg-emerald-400/10";
  if (score >= 60) return "text-[oklch(0.80_0.13_220)] border-[oklch(0.65_0.18_250/0.3)] bg-[oklch(0.65_0.18_250/0.10)]";
  return "text-amber-200 border-amber-300/25 bg-amber-300/10";
}

export default function LeadQualification() {
  const [activeLead, setActiveLead] = useState(0);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();
  const isAdmin = !isStaticDeployment && user?.role === "admin";
  const utils = trpc.useUtils();
  const { data: savedVideos = [] } = trpc.demoVideos.list.useQuery(undefined, { enabled: !isStaticDeployment });
  const uploadWorkflowVideo = trpc.demoVideos.upload.useMutation({
    onSuccess: async () => {
      await utils.demoVideos.list.invalidate();
    },
  });
  const lead = leads[activeLead];
  const workflowVideo = savedVideos.find((item) => item.slot === "lead-qualification");
  const workflowVideoUrl = workflowVideo?.storageUrl ?? (isStaticDeployment ? staticWorkflowVideoUrl : "/assets/lead-qualification-n8n-workflow.mp4");

  const handleWorkflowUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const payload = await prepareDemoVideoUpload(file);
      await uploadWorkflowVideo.mutateAsync({
        slot: "lead-qualification",
        title: "n8n Lead Qualification Workflow",
        ...payload,
      });
      toast.success("Lead Qualification workflow video is permanently saved.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The workflow video could not be uploaded.");
    }
    if (videoInputRef.current) videoInputRef.current.value = "";
  };

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" id="lead-qualification">
      <div className="absolute inset-0 grid-pattern-sm opacity-20" />
      <div className="absolute top-1/3 -left-36 h-96 w-96 rounded-full bg-[oklch(0.65_0.18_250/0.08)] blur-3xl" />
      <div className="absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[oklch(0.75_0.14_200/0.06)] blur-3xl" />

      <div className="container relative z-10">
        <AnimatedSection>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end mb-14">
            <div>
              <span className="font-mono text-sm font-semibold tracking-wider uppercase text-[oklch(0.65_0.18_250)]">02.5 — Lead Qualification</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Stop guessing which leads are <span className="text-gradient-blue">ready to buy.</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:justify-self-end">
              Flowmatic reads every inquiry, identifies intent and urgency, then routes the right prospect to the right person before the opportunity goes cold.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
          <AnimatedSection animation="fade">
            <div className="glass overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[oklch(0.65_0.18_250/0.15)] text-[oklch(0.78_0.13_220)]">
                    <Sparkles size={17} />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold">Flowmatic Lead Engine</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Live routing simulation</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                  <CircleDot size={10} /> Live
                </span>
              </div>

              <div className="grid border-b border-white/10 sm:grid-cols-[0.85fr_1.15fr]">
                <div className="border-b border-white/10 p-4 sm:border-b-0 sm:border-r sm:p-5">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Incoming leads</p>
                  <div className="space-y-2">
                    {leads.map((item, index) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setActiveLead(index)}
                        className={cn(
                          "w-full rounded-xl border p-3 text-left transition-all duration-200",
                          activeLead === index
                            ? "border-[oklch(0.65_0.18_250/0.45)] bg-[oklch(0.65_0.18_250/0.12)] shadow-lg shadow-[oklch(0.65_0.18_250/0.07)]"
                            : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                        )}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 font-mono text-[10px] text-[oklch(0.78_0.13_220)]">{item.initials}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-semibold text-foreground">{item.name}</span>
                            <span className="block truncate text-[11px] text-muted-foreground">{item.source}</span>
                          </span>
                          <span className={cn("rounded-md border px-1.5 py-1 font-mono text-[10px] font-semibold", scoreTone(item.score))}>{item.score}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">AI qualification result</p>
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[oklch(0.65_0.18_250/0.16)] text-[oklch(0.78_0.13_220)]"><UserRoundCheck size={20} /></span>
                      <div>
                        <p className="font-display text-lg font-semibold">{lead.name}</p>
                        <p className="text-xs text-muted-foreground">Intent, budget and timing analyzed</p>
                      </div>
                    </div>
                    <div className={cn("rounded-xl border px-3 py-2 text-center", scoreTone(lead.score))}>
                      <p className="font-mono text-xl font-semibold leading-none">{lead.score}</p>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-wider">Lead score</p>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between rounded-lg border border-white/7 bg-white/[0.025] px-3 py-2.5 text-xs"><span className="text-muted-foreground">Buying intent</span><span className="font-medium text-foreground">{lead.status}</span></div>
                    <div className="flex items-center justify-between rounded-lg border border-white/7 bg-white/[0.025] px-3 py-2.5 text-xs"><span className="text-muted-foreground">Route to</span><span className="font-medium text-foreground">{lead.route}</span></div>
                    <div className="flex items-center justify-between rounded-lg border border-white/7 bg-white/[0.025] px-3 py-2.5 text-xs"><span className="text-muted-foreground">First action</span><span className="font-medium text-[oklch(0.78_0.13_220)]">{lead.response}</span></div>
                  </div>
                  <div className="mt-5 flex items-center gap-2 border-t border-white/8 pt-4 text-[11px] text-muted-foreground"><Route size={13} className="text-[oklch(0.75_0.14_200)]" /> Captured → analyzed → scored → routed automatically</div>
                </div>
              </div>

              <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-5">
                {[
                  { icon: Clock3, label: "Response time", value: "< 60 sec" },
                  { icon: BadgeCheck, label: "Data captured", value: "100%" },
                  { icon: Route, label: "Manual work", value: "Zero" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg border border-white/7 bg-white/[0.025] p-3">
                    <stat.icon size={14} className="mb-2 text-[oklch(0.75_0.14_200)]" />
                    <p className="font-display text-base font-semibold">{stat.value}</p>
                    <p className="text-[11px] text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade" delay={100}>
            <div className="glass overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                <div>
                  <p className="font-display text-sm font-semibold">n8n Lead Qualification Workflow</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Your uploaded workflow demo</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[oklch(0.65_0.18_250/0.3)] bg-[oklch(0.65_0.18_250/0.1)] text-[oklch(0.78_0.13_220)]"><Play size={15} fill="currentColor" /></span>
              </div>
              <div className="relative aspect-video bg-[oklch(0.10_0.02_260)]">
                {workflowVideoUrl ? (
                  <video
                    controls
                    preload="metadata"
                    className="h-full w-full object-contain"
                    src={workflowVideoUrl}
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="grid h-full place-items-center px-8 text-center">
                    <div>
                      <Film size={28} className="mx-auto mb-3 text-[oklch(0.75_0.14_200)]" />
                      <p className="font-display text-sm font-semibold">Workflow video ready for your CDN</p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Set <code className="rounded bg-white/10 px-1.5 py-0.5 text-[10px]">VITE_WORKFLOW_VIDEO_URL</code> in Cloudflare Pages after uploading the supplied MP4 to R2, Stream, or another video host.</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="border-t border-white/10 p-5 sm:p-6">
                <p className="font-display text-lg font-semibold">From inquiry to qualified opportunity.</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">This workflow demonstrates how Flowmatic captures a property inquiry, enriches it with key buyer signals, assigns a score, and sends it to the right next step without waiting on your team.</p>
                <div className="mt-5 flex flex-col gap-3 border-t border-white/8 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-2 text-[11px] text-muted-foreground">
                    <Film size={13} className="shrink-0 text-[oklch(0.75_0.14_200)]" />
                    <span className="truncate">{workflowVideo?.fileName ?? "Lead qualification n8n workflow"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input ref={videoInputRef} type="file" accept="video/mp4,video/webm,video/quicktime" onChange={handleWorkflowUpload} className="sr-only" aria-label="Upload a replacement Lead Qualification workflow video" />
                    <button
                      type="button"
                      disabled={uploadWorkflowVideo.isPending || isStaticDeployment}
                      onClick={() => isAdmin ? videoInputRef.current?.click() : startLogin()}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[oklch(0.65_0.18_250/0.32)] bg-[oklch(0.65_0.18_250/0.10)] px-3 py-2 text-[11px] font-medium text-[oklch(0.80_0.13_220)] transition-colors hover:bg-[oklch(0.65_0.18_250/0.18)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {uploadWorkflowVideo.isPending ? <Loader2 size={12} className="animate-spin" /> : isAdmin ? <Upload size={12} /> : <LockKeyhole size={12} />}
                      {uploadWorkflowVideo.isPending ? "Saving…" : isStaticDeployment ? "Server-only upload" : isAdmin ? workflowVideo ? "Replace video" : "Upload video" : "Owner upload"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
