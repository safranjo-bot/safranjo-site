import { ArrowUpRight } from 'lucide-react';
import { mailtoHref, telHref } from '@/lib/contact-links';
export const CONTACT = { email: 'contato@safranjo.com.br', phone: '+55 11 98025-8154', phoneLabel: '+55 (11) 98025-8154' };
export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-main"><a className="brand" href="/" aria-label="Safranjo Consultoria — início"><img src="/logo-escuro.svg" alt="Safranjo Consultoria" width={155} height={46} loading="lazy" decoding="async"/></a><p>Tecnologia e gestão de risco<br/>para o mercado financeiro.</p><p className="footer-contact"><a href={mailtoHref({ email: CONTACT.email })}>{CONTACT.email}</a><br/><a href={telHref(CONTACT.phone)}>{CONTACT.phoneLabel}</a></p><a href="#contato">Fale com a Safranjo <ArrowUpRight size={18}/></a></div><div className="footer-bottom"><span>© 2026 Safranjo Consultoria · CNPJ 26.358.822/0001-32. Todos os direitos reservados.</span><a href="#contato">Contato e privacidade</a><span>INTELIGÊNCIA PARA DECIDIR.</span></div></footer>;
}
