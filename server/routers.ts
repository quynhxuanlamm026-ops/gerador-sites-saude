import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { scrapeCNPJBiz } from "./cnpjScraper";
import { generateSiteZip } from "./zipGenerator";
import { createGeneratedSite, getUserGeneratedSites, getAllGeneratedSites } from "./db";
import { storagePut } from "./storage";

export const appRouter = router({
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

  sites: router({
    generate: protectedProcedure
      .input(z.object({
        cnpjUrl: z.string().min(1),
        whatsapp: z.string().optional()
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          // Validar formato (aceita link do cnpj.biz ou CNPJ direto)
          const hasValidFormat = input.cnpjUrl.includes('cnpj.biz') || /\d{14}/.test(input.cnpjUrl.replace(/\D/g, ''));
          if (!hasValidFormat) {
            throw new Error('Formato inválido. Use um link do cnpj.biz ou 14 dígitos do CNPJ');
          }

          // Extrair dados do CNPJ
          const cnpjData = await scrapeCNPJBiz(input.cnpjUrl);

          // Gerar ZIP
          const zipBuffer = await generateSiteZip(cnpjData, input.whatsapp);

          // Upload do ZIP para S3
          const timestamp = Date.now();
          const fileName = `site-${cnpjData.cnpj.replace(/\D/g, '')}-${timestamp}.zip`;
          const { url: zipUrl } = await storagePut(
            `generated-sites/${ctx.user.id}/${fileName}`,
            zipBuffer,
            'application/zip'
          );

          // Salvar no banco de dados
          await createGeneratedSite({
            userId: ctx.user.id,
            cnpjUrl: input.cnpjUrl,
            cnpj: cnpjData.cnpj,
            razaoSocial: cnpjData.razaoSocial,
            nomeFantasia: cnpjData.nomeFantasia,
            whatsapp: input.whatsapp,
            zipUrl: zipUrl
          });

          return {
            success: true,
            zipUrl,
            cnpjData
          };
        } catch (error) {
          console.error('Erro ao gerar site:', error);
          throw new Error(error instanceof Error ? error.message : 'Erro ao gerar site');
        }
      }),

    list: protectedProcedure
      .query(async ({ ctx }) => {
        return getUserGeneratedSites(ctx.user.id);
      }),

    listAll: protectedProcedure
      .query(async ({ ctx }) => {
        // Apenas admin pode ver todos os sites
        if (ctx.user.role !== 'admin') {
          throw new Error('Acesso negado');
        }
        return getAllGeneratedSites();
      })
  })
});

export type AppRouter = typeof appRouter;

