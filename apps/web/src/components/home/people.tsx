const people = [
  { name: 'Josinaldo Santos', role: 'Tecnologia e Processos', photo: '/foto-josinaldo.jpg', competencies: ['Integração de sistemas e segurança da informação', 'Automação e melhoria de processos', 'Análise de dados e análise preditiva', 'Dashboards para gestão à vista', 'Liderança técnica e treinamento', 'Apoio às decisões do negócio'], education: ['MBA em Gestão Estratégica e Econômica de Negócios (FGV)', 'Tecnologia em Gestão da Produção Industrial (IFSP)', 'Técnico em Mecatrônica (ETEC)'] },
  { name: 'Aline Barros', role: 'Risco e compliance', photo: '/foto-aline.jpg', competencies: ['Revisão de processos e controles', 'Apoio à mesa de crédito', 'Análise investigativa de casos e dossiês', 'Desenvolvimento e apoio a fornecedores', 'Treinamento de equipes', 'Apoio à decisão para melhorar o negócio'], education: ['Pós-graduação em Riscos de Fraudes e Compliance (FIA)', 'Ciências Contábeis (Sumaré)', 'Gestão Financeira de Empresas (UNIP)'] },
];
const differentials = [
  { number: '01', title: 'Tecnologia e risco na mesma mesa', text: 'Quem entende de fraude, PLD e crédito desenha a regra junto com quem constrói a automação. Assim ela já nasce pronta com a necessidade do negócio da sua empresa.' },
  { number: '02', title: 'Vivência em ambientes regulados', text: 'Mais de 20 anos em crédito, fraude e compliance, somados a projetos de implantação e integração de sistemas no Brasil, América Latina e Europa.' },
  { number: '03', title: 'Entrega prática', text: 'Da análise ao treinamento da equipe, com resultados que a equipe consegue manter no dia a dia.' },
];
export function People() {
  return <section className="people-section" aria-labelledby="people-title"><p className="eyebrow">CONHEÇA NOSSOS ESPECIALISTAS</p><h2 id="people-title" className="visually-hidden">Conheça nossos especialistas</h2>
    <div className="people-grid">{people.map(p => <article key={p.name} className="person"><div className="person-head"><img src={p.photo} alt={p.name} width={92} height={92} loading="lazy"/><div><p className="person-role">{p.role.toUpperCase()}</p><h3>{p.name}</h3></div></div><p className="person-edu">COMPETÊNCIAS</p><ul>{p.competencies.map(c => <li key={c}>{c}</li>)}</ul><p className="person-edu">FORMAÇÃO</p><ul>{p.education.map(e => <li key={e}>{e}</li>)}</ul></article>)}</div>
    <div className="differentials">{differentials.map(d => <article key={d.number}><span>{d.number}</span><h3>{d.title}</h3><p>{d.text}</p></article>)}</div>
  </section>;
}
