/**
 * Style: Midnight Architecture — durable workflow demo library.
 */
import { Bot, Clock, FileSearch, Film, Loader2, LockKeyhole, MessageSquareText, Play, Upload, Zap } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import { isStaticDeployment } from "@/lib/deployment";
import { prepareDemoVideoUpload } from "@/lib/demoVideoUpload";
import { trpc } from "@/lib/trpc";
import AnimatedSection from "./AnimatedSection";

const videos = [
  {
    slot: "whatsapp-lead-bot" as const,
    icon: MessageSquareText,
    title: "24/7 WhatsApp Lead Bot",
    description: "Watch how a lead is captured, qualified, and replied to automatically — even at 2am.",
    duration: "2:34",
    tag: "WhatsApp Automation",
    staticVideoUrl: "/assets/whatsapp-lead-bot-pages.mp4",
  },
  {
    slot: "form-to-crm-routing" as const,
    icon: Zap,
    title: "Instant Form-to-CRM Routing",
    description: "New inquiry hits your form and lands in your CRM in under 3 seconds. Zero manual entry.",
    duration: "1:52",
    tag: "Lead Routing",
    staticVideoUrl: "/assets/form-to-crm-routing-pages.mp4",
  },
  {
    slot: "multi-agent-ai-system" as const,
    icon: Bot,
    title: "Multi-Agent AI System",
    description: "My multi-agent system researching, drafting, and executing tasks autonomously.",
    duration: "3:18",
    tag: "AI Agents",
    staticVideoUrl: "/assets/multi-agent-ai-system-pages.mp4",
  },
  {
    slot: "property-matching" as const,
    icon: FileSearch,
    title: "AI Property Matching",
    description: "Buyer preferences analyzed and matching properties surfaced in seconds.",
    duration: "2:10",
    tag: "Real Estate",
    staticVideoUrl: "/assets/property-matching-pages.mp4",
  },
] as const;

type DemoSlot = (typeof videos)[number]["slot"];
type StoredVideo = { slot: string; storageUrl: string; fileName: string };

export default function DemoVideos() {
  const { user } = useAuth();
  const isAdmin = !isStaticDeployment && user?.role === "admin";
  const utils = trpc.useUtils();
  const { data: savedVideos = [] } = trpc.demoVideos.list.useQuery(undefined, { enabled: !isStaticDeployment });
  const [savingSlot, setSavingSlot] = useState<DemoSlot | null>(null);
  const saveVideo = trpc.demoVideos.upload.useMutation({
    onSuccess: async () => {
      await utils.demoVideos.list.invalidate();
    },
  });

  const uploadVideo = async (slot: DemoSlot, title: string, file: File) => {
    try {
      setSavingSlot(slot);
      const payload = await prepareDemoVideoUpload(file);
      await saveVideo.mutateAsync({ slot, title, ...payload });
      toast.success(`${title} is permanently saved.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The video could not be uploaded.");
    } finally {
      setSavingSlot(null);
    }
  };

  return (
    <section className="relative overflow-hidden py-24 lg:py-32" id="demos">
      <div className="section-divider absolute left-0 right-0 top-0" />
      <div className="grid-pattern-sm absolute inset-0 opacity-30" />
      <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[oklch(0.65_0.18_250/0.08)] blur-3xl" />
      <div className="absolute -left-32 bottom-1/4 h-96 w-96 rounded-full bg-[oklch(0.75_0.14_200/0.06)] blur-3xl" />

      <div className="container relative z-10">
        <AnimatedSection>
          <div className="mb-14 max-w-2xl">
            <span className="mb-4 block font-mono text-sm font-semibold uppercase tracking-wider text-[oklch(0.65_0.18_250)]">06 — See It Working</span>
            <h2 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Watch the automations <span className="text-gradient-blue">in action</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              These are real demos of systems I&apos;ve built — from WhatsApp bots to multi-agent AI. Owner uploads are permanently stored and stay live after refreshes and future deployments.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, index) => (
            <AnimatedSection key={video.slot} delay={Math.min(index * 60, 240)} animation="fade">
              <VideoCard
                {...video}
                savedVideo={savedVideos.find((item) => item.slot === video.slot) as StoredVideo | undefined}
                staticVideoUrl={video.staticVideoUrl}
                isAdmin={isAdmin}
                isStaticDeployment={isStaticDeployment}
                isSaving={savingSlot === video.slot}
                onUpload={(file) => uploadVideo(video.slot, video.title, file)}
              />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={200}>
          <div className="glass mt-12 flex flex-col items-center justify-between gap-4 rounded-xl p-6 sm:flex-row">
            <div>
              <h3 className="mb-1 font-display font-semibold">Want a live walkthrough?</h3>
              <p className="text-sm text-muted-foreground">Book a call and I&apos;ll demo an automation built for your business.</p>
            </div>
            <a href="#contact" className="btn-primary btn-serif whitespace-nowrap rounded-lg px-6 py-3 text-sm font-semibold text-white">Book a Demo →</a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function VideoCard({
  slot,
  icon: Icon,
  title,
  description,
  duration,
  tag,
  savedVideo,
  staticVideoUrl,
  isAdmin,
  isStaticDeployment,
  isSaving,
  onUpload,
}: {
  slot: DemoSlot;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  duration: string;
  tag: string;
  savedVideo?: StoredVideo;
  staticVideoUrl: string;
  isAdmin: boolean;
  isStaticDeployment: boolean;
  isSaving: boolean;
  onUpload: (file: File) => Promise<void>;
}) {
  const [hovered, setHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const playbackUrl = savedVideo?.storageUrl ?? (isStaticDeployment ? staticVideoUrl : undefined);
  const playbackLabel = savedVideo?.fileName ?? (playbackUrl ? "Bundled Cloudflare Pages video" : undefined);

  const chooseVideo = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await onUpload(file);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <article
      data-demo-slot={slot}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass group w-full overflow-hidden rounded-xl text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[oklch(0.65_0.18_250/0.3)] focus-within:ring-2 focus-within:ring-ring"
    >
      <div className="relative aspect-video overflow-hidden bg-[oklch(0.15_0.025_260)]">
        {playbackUrl ? (
          <video controls preload="metadata" src={playbackUrl} className="h-full w-full object-cover" />
        ) : (
          <>
            <div className="grid-pattern-sm absolute inset-0 opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300" style={{ transform: hovered ? "scale(1.15)" : "scale(1)" }}>
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[oklch(0.65_0.18_250/0.4)] bg-[oklch(0.65_0.18_250/0.15)]"><Icon size={24} className="text-[oklch(0.70_0.16_220)]" /></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center"><div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-[oklch(0.65_0.18_250)] group-hover:bg-[oklch(0.65_0.18_250)]"><Play size={20} className="ml-0.5 text-white" fill="white" /></div></div>
          </>
        )}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-md border border-white/10 bg-black/60 px-2.5 py-1 backdrop-blur-sm"><Clock size={11} className="text-white/70" /><span className="font-mono text-[11px] font-medium text-white/90">{duration}</span></div>
        <div className="absolute left-3 top-3 rounded-md border border-[oklch(0.65_0.18_250/0.3)] bg-[oklch(0.65_0.18_250/0.2)] px-2.5 py-1 backdrop-blur-sm"><span className="font-mono text-[11px] font-medium text-[oklch(0.80_0.13_220)]">{tag}</span></div>
      </div>

      <div className="p-4">
        <h3 className="mb-1.5 font-display text-sm font-semibold transition-colors duration-200 group-hover:text-[oklch(0.75_0.14_200)]">{title}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/8 pt-3">
          <input ref={inputRef} type="file" accept="video/mp4,video/webm,video/quicktime" onChange={chooseVideo} className="sr-only" aria-label={`Upload ${title} video`} />
          {playbackLabel ? (
            <div className="flex min-w-0 items-center gap-2 text-[11px] text-emerald-300"><Film size={13} className="shrink-0" /><span className="truncate">{playbackLabel}</span></div>
          ) : (
            <span className="text-[11px] text-muted-foreground">MP4, WebM or MOV</span>
          )}
          {isStaticDeployment ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1.5 text-[11px] font-medium text-emerald-300"><Film size={12} />Playback live</span>
          ) : (
            <button type="button" disabled={isSaving} onClick={() => isAdmin ? inputRef.current?.click() : startLogin()} className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[oklch(0.65_0.18_250/0.32)] bg-[oklch(0.65_0.18_250/0.10)] px-2.5 py-1.5 text-[11px] font-medium text-[oklch(0.80_0.13_220)] transition-colors hover:bg-[oklch(0.65_0.18_250/0.18)] disabled:cursor-not-allowed disabled:opacity-60">
              {isSaving ? <Loader2 size={12} className="animate-spin" /> : isAdmin ? <Upload size={12} /> : <LockKeyhole size={12} />}
              {isSaving ? "Saving…" : isAdmin ? savedVideo ? "Replace video" : "Upload video" : "Owner upload"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
