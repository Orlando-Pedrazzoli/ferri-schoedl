import { FaqClient } from './FaqClient';
import { getFaqItems } from '@/lib/faq';
import {
  buildPageMetadata,
  buildFaqJsonLd,
  buildBreadcrumbJsonLd,
  SITE_URL,
} from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: 'Perguntas Frequentes',
  description:
    'Respostas para as principais dúvidas sobre os serviços jurídicos do escritório Ferri Schoedl Advocacia.',
  path: '/faq',
  keywords: [
    'perguntas frequentes advogado',
    'dúvidas advocacia criminal',
    'como funciona consulta advogado',
    'honorários advocacia',
    'atendimento online advogado',
  ],
});

export default async function FaqPage() {
  const faqItems = await getFaqItems();

  return (
    <>
      <JsonLd
        data={buildFaqJsonLd(faqItems, {
          path: '/faq',
          name: 'Perguntas frequentes | Ferri Schoedl Advocacia',
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Início', url: SITE_URL },
          { name: 'Perguntas Frequentes', url: `${SITE_URL}/faq` },
        ])}
      />
      <FaqClient faqItems={faqItems} />
    </>
  );
}
