import { motion } from 'framer-motion';
import PageShell from '../components/PageShell.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { openingHours, stylists } from '../data/salonData.js';
import { fadeUp, staggerParent } from '../utils/motion.js';

export default function About() {
  return (
    <PageShell>
      <section className="bg-dark-radial px-4 py-20 text-pearl sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-gold">Our story</p>
            <h1 className="mt-4 font-display text-5xl font-bold sm:text-6xl">A salon built around quiet luxury and exacting craft.</h1>
            <p className="mt-6 text-lg leading-8 text-champagne/75">Founder Amara Vale created Lumiere as a private-feeling atelier where every appointment is considered, never rushed, and supported by intelligent scheduling.</p>
          </div>
          <img className="h-[30rem] rounded-[2.5rem] object-cover shadow-glow" src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1000&q=85" alt="Salon owner profile" />
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Team" title="Meet the stylists" text="Specialists in color, texture, precision, and occasion styling." />
          <motion.div variants={staggerParent} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12 grid gap-6 md:grid-cols-3">
            {stylists.map((stylist) => (
              <motion.article key={stylist.name} variants={fadeUp} className="group overflow-hidden rounded-[2rem] bg-white shadow-luxury">
                <div className="h-80 overflow-hidden">
                  <img src={stylist.image} alt={stylist.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-clay">{stylist.role}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold">{stylist.name}</h3>
                  <p className="mt-2 text-sm text-espresso/70">{stylist.specialty}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-[2.5rem] bg-champagne p-8 md:grid-cols-4">
          {openingHours.map((item) => (
            <div key={item.day} className="rounded-[1.5rem] bg-white p-5 shadow-luxury">
              <p className="font-bold text-obsidian">{item.day}</p>
              <p className="mt-2 text-sm text-clay">{item.hours}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
