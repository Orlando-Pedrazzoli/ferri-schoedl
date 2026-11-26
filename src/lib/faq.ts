import { faqItems as fallbackFaqItems } from '@/lib/data';
import { getPageContent } from '@/lib/content-helpers';

export interface FaqItem {
  question: string;
  answer: string;
}

/** Accepts the CMS shape (`question`/`answer` or `pergunta`/`resposta`). */
export function normalizeFaqItems(input: unknown): FaqItem[] {
  if (!Array.isArray(input)) return [];

  const items: FaqItem[] = [];
  for (const raw of input) {
    if (!raw || typeof raw !== 'object') continue;
    const row = raw as Record<string, unknown>;
    const question = String(row.question ?? row.pergunta ?? '').trim();
    const answer = String(row.answer ?? row.resposta ?? '').trim();
    if (!question || !answer) continue;
    items.push({ question, answer });
  }
  return items;
}

/**
 * Single source for the FAQ shown on the site and in FAQPage JSON-LD.
 * CMS (`faq.items`) wins when it parses to at least one valid pair.
 */
export async function getFaqItems(): Promise<FaqItem[]> {
  const content = await getPageContent('faq');
  const dbFaqJson = content['faq.items'];

  if (dbFaqJson) {
    try {
      const normalized = normalizeFaqItems(JSON.parse(dbFaqJson));
      if (normalized.length > 0) return normalized;
    } catch {
      // Invalid JSON in the CMS — use the typed fallback.
    }
  }

  return normalizeFaqItems(fallbackFaqItems);
}
