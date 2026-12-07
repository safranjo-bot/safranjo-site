import { ArrowUpRight } from 'lucide-react';
export function About() {
  return <section id="sobre" className="about-section">
    <div className="audience-band"><span>PARA QUEM<br/><strong>O risco faz parte.<br/>O controle também.</strong></span><div className="audience-list"><span>Bancos</span><span>Financeiras</span><span>Fintechs</span><span>Correspondentes<br/>bancários</span></div></div>
    <div className="about-body"><p className="eyebrow">01 / QUEM SOMOS</p><div><h2>Entre a complexidade<br/>e a decisão, <span>clareza.</span></h2><div className="about-copy"><p>A Safranjo Consultoria atua na interseção entre tecnologia, processos e gestão de risco. Nosso foco são empresas que concedem crédito e lidam com fraude, análise documental e formalização de contratos.</p><p>Traduzimos desafios operacionais em controles, automações e conhecimento aplicado. Porque uma operação mais eficiente precisa ser também mais segura.</p><a className="text-link dark-link" href="#abordagem">Conheça nossa abordagem <ArrowUpRight size={18}/></a></div></div></div>
  </section>;
}
