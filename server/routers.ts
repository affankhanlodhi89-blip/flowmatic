import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { listDemoVideos, upsertDemoVideo } from "./db";
import { buildVideoStorageKey, decodeVideoBase64, DEMO_VIDEO_SLOTS } from "./demoVideoUpload";
import { storagePut } from "./storage";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  demoVideos: router({
    list: publicProcedure.query(() => listDemoVideos()),
    upload: adminProcedure
      .input(z.object({
        slot: z.enum(DEMO_VIDEO_SLOTS),
        title: z.string().min(1).max(255),
        fileName: z.string().min(1).max(255),
        mimeType: z.enum(["video/mp4", "video/webm", "video/quicktime"]),
        base64: z.string().min(4).max(42 * 1024 * 1024),
      }))
      .mutation(async ({ input }) => {
        const videoBytes = decodeVideoBase64(input.base64, input.mimeType);
        const { key, url } = await storagePut(
          buildVideoStorageKey(input.slot, input.fileName),
          videoBytes,
          input.mimeType,
        );

        await upsertDemoVideo({
          slot: input.slot,
          title: input.title,
          storageKey: key,
          storageUrl: url,
          fileName: input.fileName,
          mimeType: input.mimeType,
        });

        return { slot: input.slot, url, fileName: input.fileName };
      }),
  }),
});

export type AppRouter = typeof appRouter;
