import { NavLink } from 'react-router-dom';
import { Menu, Scissors, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/gallery', 'Gallery'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
  ['/booking', 'Booking'],
  ['/admin', 'Admin']
];

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-pearl">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/15 bg-obsidian/85 text-champagne backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-gradient text-obsidian shadow-glow">
              <Scissors size={20} />
            </span>
            <span>
              <span className="block font-display text-xl font-bold tracking-wide">Lumiere</span>
              <span className="block text-[0.65rem] uppercase tracking-[0.35em] text-gold">Atelier Salon</span>
            </span>
          </NavLink>

          <div className="hidden items-center gap-6 lg:flex">
            {navItems.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `text-sm font-semibold uppercase tracking-[0.18em] transition hover:text-gold ${isActive ? 'text-gold' : 'text-champagne/78'}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          <NavLink to="/booking" className="hidden rounded-full bg-gold-gradient px-5 py-3 text-sm font-bold uppercase tracking-[0.18em] text-obsidian shadow-glow transition hover:scale-105 lg:inline-flex">
            Reserve
          </NavLink>

          <button className="lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
            {open ? <X /> : <Menu />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-gold/15 bg-obsidian px-4 py-4 lg:hidden">
            <div className="grid gap-3">
              {navItems.map(([to, label]) => (
                <NavLink key={to} to={to} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-champagne/80 hover:bg-white/5 hover:text-gold">
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="pt-20">{children}</main>

      <footer className="bg-obsidian px-4 py-12 text-champagne sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl font-bold">Lumiere Atelier</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-champagne/70">A premium salon booking experience crafted for glow-ups, seamless reservations, and calm appointment management.</p>
          </div>
          <div>
            <p className="font-semibold uppercase tracking-[0.25em] text-gold">Visit</p>
            <p className="mt-3 text-sm text-champagne/70">18 Velvet Row, Beverly Grove<br />Los Angeles, CA</p>
          </div>
          <div>
            <p className="font-semibold uppercase tracking-[0.25em] text-gold">Contact</p>
            <p className="mt-3 text-sm text-champagne/70">hello@lumiereatelier.com<br />+1 310 555 0148</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/13105550148"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-luxury transition hover:-translate-y-1"
      >
        WhatsApp
      </a>
    </div>
  );
}
