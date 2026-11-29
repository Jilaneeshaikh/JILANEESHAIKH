import { useState, type ReactNode } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigation, siteConfig } from '../config/site';
import './shared.css';

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="/"><span className="brand-mark">{siteConfig.initials}</span><span>JILANEE<span className="accent">.</span></span></a>
      <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        <a className="nav-cta" href="/contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
      </nav>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
    <main>{children}</main>
    <footer className="footer container"><a className="brand" href="/"><span className="brand-mark">{siteConfig.initials}</span><span>JILANEE<span className="accent">.</span></span></a><p>A living archive of projects, learning and ideas.</p><span>© {new Date().getFullYear()} {siteConfig.name}</span></footer>
  </div>;
}
