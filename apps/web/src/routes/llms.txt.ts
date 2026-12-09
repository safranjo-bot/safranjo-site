import type { Route } from './+types/llms.txt';
import { siteOrigin } from '@/lib/site-origin.server';
import { CONTACT } from '@/components/site-footer';
import { services, steps } from '@/data/services';

/**
 * `/llms.txt` (llmstxt.org): a plain Markdown summary of the site for AI
 * assistants, so they can describe the business accurately without parsing
 * the page layout. Built from the same data the page renders, so it stays in step.
 */
export function loader({ request }: Route.LoaderArgs) {
	const origin = siteOrigin(request);

	const lines = [
		'# Safranjo Consultoria',
		'',
		'> Consultoria de tecnologia e gestão de risco para o mercado financeiro brasileiro: bancos, financeiras, fintechs e correspondentes bancários. Atua em prevenção a fraudes, PLD, análise documental, automação de processos, governança e capacitação de equipes.',
		'',
		'A Safranjo Consultoria (CNPJ 26.358.822/0001-32, São Paulo, Brasil) atua na interseção entre tecnologia, processos e gestão de risco. O foco são empresas que concedem crédito e lidam com fraude, análise documental e formalização de contratos. O diagnóstico inicial, de 1 hora, é sem custo.',
		'',
		'## Soluções',
		'',
		...services.map(service => `- **${service.title}**: ${service.description}`),
		'',
		'## Abordagem',
		'',
		...steps.map(step => `- **${step.title}**: ${step.text}`),
		'',
		'## Especialistas',
		'',
		'- **Josinaldo Santos** (Tecnologia e Processos): tecnologia, automação de processos e integração de sistemas; projetos no Brasil, América Latina e Europa. MBA em Gestão Estratégica e Econômica de Negócios (FGV).',
		'- **Aline Barros** (Risco e Compliance): mais de 20 anos no mercado financeiro em prevenção a fraudes, PLD, análise de crédito e compliance. Pós-graduação em Riscos de Fraudes e Compliance (FIA).',
		'',
		'## Contato',
		'',
		`- Site: ${origin}/`,
		`- E-mail: ${CONTACT.email}`,
		`- Telefone e WhatsApp: ${CONTACT.phoneLabel}`,
		`- Formulário de contato: ${origin}/#contato`,
		'',
	];

	return new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
