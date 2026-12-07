import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useDisclosure } from '@/hooks/use-disclosure';

export function SiteHeader() {
  const menu = useDisclosure();
  return <header className="site-header">
    <a href="/" className="brand" aria-label="Safranjo Consultoria — início"><img src="/logo-claro.svg" alt="Safranjo Consultoria" width={152} height={40}/></a>
    <nav className="desktop-nav" aria-label="Navegação principal"><a href="#sobre">Sobre nós</a><a href="#solucoes">Soluções</a><a href="#abordagem">Nossa abordagem</a></nav>
    <a className="header-cta" href="#contato">Vamos conversar <ArrowUpRight size={17}/></a>
    <button className="mobile-toggle" {...menu.triggerProps} aria-label={menu.isOpen ? 'Fechar menu' : 'Abrir menu'}>{menu.isOpen ? <X/> : <Menu/>}</button>
    {menu.isOpen && <nav className="mobile-nav" {...menu.panelProps} aria-label="Navegação móvel"><a onClick={menu.close} href="#sobre">Sobre nós</a><a onClick={menu.close} href="#solucoes">Soluções</a><a onClick={menu.close} href="#abordagem">Nossa abordagem</a><a onClick={menu.close} href="#contato">Vamos conversar</a></nav>}
  </header>;
}
