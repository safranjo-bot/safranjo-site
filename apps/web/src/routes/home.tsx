import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Hero, heroImage } from '@/components/home/hero';
import { About } from '@/components/home/about';
import { People } from '@/components/home/people';
import { Solutions } from '@/components/home/solutions';
import { Approach } from '@/components/home/approach';
import { Contact } from '@/components/home/contact';

export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, {
    title: 'Safranjo Consultoria | Tecnologia e Gestão de Risco',
    description: 'Consultoria de tecnologia e gestão de risco para bancos, financeiras, fintechs e correspondentes bancários: prevenção a fraudes, análise documental, automação, governança e capacitação de equipes.',
    image: heroImage,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Safranjo Consultoria', inLanguage: 'pt-BR' },
      { '@context': 'https://schema.org', '@type': 'Organization', name: 'Safranjo Consultoria', description: 'Consultoria de tecnologia e gestão de risco para o mercado financeiro.' },
    ],
  });
}

export default function HomePage() {
  return <main><Hero/><About/><People/><Solutions/><Approach/><Contact/></main>;
}
