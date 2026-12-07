import { ArrowUpRight, ArrowDown, ShieldCheck } from 'lucide-react';
export const heroImage = 'https://images.hostinger.com/8533a762-bd54-47ca-893c-2bb721f698af/6582c408-1a5a-4330-9a7f-3f17e94bdc71.png';
export const heroSrcSet = `${heroImage}?width=375 375w, ${heroImage}?width=768 768w, ${heroImage}?width=1024 1024w, ${heroImage}?width=1440 1440w, ${heroImage} 1472w`;
export const heroSizes = '100vw';

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <img className="hero-image" src={heroImage} srcSet={heroSrcSet} sizes={heroSizes} decoding="async" width={1472} height={704} alt="Fachadas geométricas de edifícios corporativos em São Paulo ao entardecer" fetchPriority="high"/>
    <div className="hero-shade"/>
    <div className="hero-content"><p className="eyebrow"><span/> TECNOLOGIA. CONTROLE. CONFIANÇA.</p><h1 id="hero-title">Mais inteligência.<br/>Menos risco.<br/><span>Melhores decisões.</span></h1><p className="hero-description">Conectamos tecnologia e gestão de risco para proteger e transformar operações no mercado financeiro.</p><div className="hero-actions"><a className="button button-copper" href="#contato">Vamos conversar <ArrowUpRight size={19}/></a><a className="text-link" href="#solucoes">Explore nossas soluções <ArrowDown size={17}/></a></div></div>
    <div className="hero-bottom"><span><ShieldCheck size={18}/> CONSULTORIA PARA O MERCADO FINANCEIRO</span><a href="#sobre" aria-label="Conheça a Safranjo"><ArrowDown size={19}/></a></div>
    <div className="hero-corner" aria-hidden="true"/>
  </section>;
}
