import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      '支柱指南',
      '品牌评测',
      '对比与选购',
      '机场选购',
      '线路与协议',
      '客户端教程',
      '故障排查',
      '梯子与VPN',
    ]),
    cluster: z.enum(['A', 'B', 'C', 'D', 'E', 'F']).optional(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    verifiedAt: z.string().optional(),
    readingTime: z.string(),
    answerFirst: z.string(),
    isHowTo: z.boolean().optional(),
    keywords: z.array(z.string()),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
    relatedHub: z.object({
      label: z.string(),
      href: z.string(),
    }),
  }),
});

export const collections = { articles };
