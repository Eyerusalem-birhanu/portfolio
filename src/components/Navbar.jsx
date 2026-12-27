import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Projects' },
  { href: '#journey', label: 'Journey' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="top" className={scrolled ? 'scrolled' : ''}>
      <div className="wrap">
        <nav>
          <a href="#top" className="brand">
            Eyerusalem<span> Birhanu</span>
          </a>

          <div className={`nav-links${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href="#contact" className="nav-cta">
              Let's talk
            </a>
          </div>

          <div className="nav-right">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              className="menu-btn"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
