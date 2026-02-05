import { z } from 'zod';

export const FooterLinkSchema = z.object( {
  id: z.number().optional(),
  text: z.string().nullish(),
  href: z.string().nullish(),
  icon: z.string().optional(),
  prevIcon: z.string().optional(),
});

export const FooterBlockSchema = z.object ({
  id: z.number().optional(),
  text: z.string().optional(),
  href: z.string().optional(),
  icon: z.string().optional(),
  prevIcon: z.string().optional(),
  blockLinks: z.array(FooterLinkSchema).optional(),
});

export const FooterBlockListSchema = z.array(FooterBlockSchema);

export const FooterResponseSchema = z.object ({
  result: FooterBlockListSchema,
});

export type FooterLink = z.infer<typeof FooterLinkSchema>;
export type FooterBlock = z.infer<typeof FooterBlockSchema>;
export type FooterBlockList = z.infer<typeof FooterBlockListSchema>;
export type FooterResponse = z.infer<typeof FooterResponseSchema>;
