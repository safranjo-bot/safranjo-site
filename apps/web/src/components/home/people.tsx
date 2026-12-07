const people = [
  { name: 'Josinaldo Santos', role: 'Tecnologia e Processos', photo: '/foto-josinaldo.jpg', text: ['Tecnologia, automação de processos e integração de sistemas em arquiteturas robustas.', 'Implantação de projetos no Brasil, América Latina e Europa.'], education: ['MBA em Gestão Estratégica e Econômica de Negócios (FGV)', 'Tecnologia em Gestão da Produção Industrial (IFSP)', 'Técnico em Mecatrônica (ETEC)'] },
  { name: 'Aline Barros', role: 'Risco e compliance', photo: '/foto-aline.jpg', text: ['Mais de 20 anos no mercado financeiro: prevenção a fraudes, PLD, análise de crédito e compliance.', 'Experiência em crédito automotivo, capital de giro e cartão.'], education: ['Pós em Riscos de Fraudes e Compliance (FIA)', 'Ciências Contábeis (Sumaré)', 'Gestão Financeira de Empresas (UNIP)'] },
];
const differentials = [
  { number: '01', title: 'Tecnologia e risco na mesma mesa', text: 'Quem entende de fraude, PLD e crédito desenha a regra junto com quem constrói a automação. Assim ela já nasce pronta com a necessidade do negócio da sua empresa.' },
  { number: '02', title: 'Vivência em ambientes regulados', text: 'Mais de 20 anos em crédito, fraude e compliance, somados a projetos de implantação e integração de sistemas no Brasil, América Latina e Europa.' },
  { number: '03', title: 'Entrega prática', text: 'Da análise ao treinamento da equipe, com resultado que o time consegue sustentar depois.' },
];
export function People() {
  return <section className="people-section" aria-labelledby="people-title"><p className="eyebrow">CONHEÇA NOSSOS ESPECIALISTAS</p><h2 id="people-title" className="visually-hidden">Conheça nossos especialistas</h2>
    <div className="people-grid">{people.map(p => <article key={p.name} className="person"><div className="person-head"><img src={p.photo} alt={p.name} width={92} height={92} loading="lazy"/><div><p className="person-role">{p.role.toUpperCase()}</p><h3>{p.name}</h3></div></div>{p.text.map(t => <p key={t} className="person-text">{t}</p>)}<p className="person-edu">FORMAÇÃO</p><ul>{p.education.map(e => <li key={e}>{e}</li>)}</ul></article>)}</div>
    <div className="differentials">{differentials.map(d => <article key={d.number}><span>{d.number}</span><h3>{d.title}</h3><p>{d.text}</p></article>)}</div>
  </section>;
}
