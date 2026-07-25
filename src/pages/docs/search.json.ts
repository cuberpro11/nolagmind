import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';

function stripMarkdown(md: string): string {
  return md
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[a-z]*\n?/gi, ' ')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/(\*\*|__|~~)/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^>\s?/gm, '')
    .replace(/^\s*[-*]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/\|/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const GET: APIRoute = async () => {
  const pages = (await getCollection('docs')).sort((a, b) => a.data.order - b.data.order);

  const index = await Promise.all(
    pages.map(async (p) => {
      const { headings } = await render(p);
      return {
        slug: p.id,
        title: p.data.title,
        description: p.data.description,
        category: p.data.category,
        headings: headings.filter((h) => h.depth <= 3).map((h) => ({ slug: h.slug, text: h.text })),
        text: stripMarkdown(p.body ?? ''),
      };
    })
  );

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
};
