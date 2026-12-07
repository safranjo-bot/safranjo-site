import type { Route } from './+types/home';
import { seo, siteOriginFrom } from '@/lib/seo';
import { Hero, heroImage, heroSizes, heroSrcSet } from '@/components/home/hero';
import { About } from '@/components/home/about';
import { People } from '@/components/home/people';
import { Solutions } from '@/components/home/solutions';
import { Approach } from '@/components/home/approach';
import { Contact } from '@/components/home/contact';
import { CONTACT } from '@/components/site-footer';
import { services } from '@/data/services';

/** The hero photo is the largest element above the fold (LCP): fetch it with the HTML, not after the CSS. */
export const links: Route.LinksFunction = () => [
  { rel: 'preload', as: 'image', href: heroImage, imageSrcSet: heroSrcSet, imageSizes: heroSizes, fetchPriority: 'high' },
];

const DESCRIPTION = 'Consultoria de tecnologia e gestão de risco para bancos, financeiras, fintechs e correspondentes bancários: prevenção a fraudes, análise documental, automação, governança e capacitação de equipes.';

/**
 * Structured data is what search engines and AI assistants read to describe the
 * business: who it is, what it offers, to whom, and how to reach it.
 */
function structuredData(origin: string) {
  const orgId = `${origin}/#organization`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: `${origin}/`,
      name: 'Safranjo Consultoria',
      inLanguage: 'pt-BR',
      publisher: { '@id': orgId },
    },
    {
      '@context': 'https://schema.org',
      '@type': ['Organization', 'ProfessionalService'],
      '@id': orgId,
      name: 'Safranjo Consultoria',
      url: `${origin}/`,
      logo: `${origin}/logo-claro.svg`,
      image: heroImage,
      description: DESCRIPTION,
      slogan: 'Mais inteligência. Menos risco. Melhores decisões.',
      email: CONTACT.email,
      telephone: CONTACT.phone,
      taxID: '26.358.822/0001-32',
      address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressRegion: 'SP', addressCountry: 'BR' },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      knowsLanguage: 'pt-BR',
      knowsAbout: ['Prevenção a fraudes', 'Prevenção à lavagem de dinheiro (PLD)', 'Compliance', 'Análise de crédito', 'Análise documental', 'Automação de processos', 'Governança e auditoria'],
      audience: { '@type': 'BusinessAudience', audienceType: 'Bancos, financeiras, fintechs e correspondentes bancários' },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: CONTACT.email,
        telephone: CONTACT.phone,
        availableLanguage: 'Portuguese',
        areaServed: 'BR',
      },
      founder: [
        { '@type': 'Person', name: 'Josinaldo Santos', jobTitle: 'Tecnologia e Processos', image: `${origin}/foto-josinaldo.jpg` },
        { '@type': 'Person', name: 'Aline Barros', jobTitle: 'Risco e Compliance', image: `${origin}/foto-aline.jpg` },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Soluções Safranjo',
        itemListElement: services.map(service => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: service.title, description: service.description, provider: { '@id': orgId } },
        })),
      },
    },
  ];
}

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);

  return seo({ matches, location }, {
    title: 'Safranjo Consultoria | Tecnologia e Gestão de Risco',
    description: DESCRIPTION,
    image: heroImage,
    jsonLd: structuredData(origin),
  });
}

export default function HomePage() {
  return <main><Hero/><About/><People/><Solutions/><Approach/><Contact/></main>;
}
