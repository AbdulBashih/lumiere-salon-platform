import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CalendarCheck, Sparkles, Star } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter.jsx';
import PageShell from '../components/PageShell.jsx';
import ParallaxBand from '../components/ParallaxBand.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { services, testimonials } from '../data/salonData.js';
import { fadeUp, staggerParent } from '../utils/motion.js';

export default function Home() {
  return (
    <PageShell>
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-dark-radial text-pearl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/35 via-obsidian/70 to-obsidian" />
        <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <motion.div variants={staggerParent} initial="hidden" animate="visible">
            <motion.p variants={fadeUp} className="text-xs font-bold uppercase tracking-[0.45em] text-gold">Luxury hair booking atelier</motion.p>
            <motion.h1 variants={fadeUp} className="mt-5 font-display text-5xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
              Cinematic beauty, booked in minutes.
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-champagne/76">
              Discover premium color, couture cuts, restorative rituals, and a booking experience that keeps every chair beautifully organized.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link to="/booking" className="rounded-full bg-gold-gradient px-7 py-4 text-center text-sm font-extrabold uppercase tracking-[0.22em] text-obsidian shadow-glow transition hover:scale-105">
                Book Appointment
              </Link>
              <Link to="/gallery" className="rounded-full border border-champagne/25 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.22em] text-champagne transition hover:border-gold hover:text-gold">
                View Transformations
              </Link>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="hidden lg:block">
            <div className="relative rounded-[3rem] border border-gold/25 bg-white/10 p-4 shadow-glow backdrop-blur">
              <img className="h-[34rem] w-full rounded-[2.4rem] object-cover" src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=85" alt="Luxury salon styling" />
              <div className="absolute -bottom-8 -left-8 rounded-[2rem] bg-pearl p-6 text-obsidian shadow-luxury">
                <p className="font-display text-3xl font-bold">4.9/5</p>
                <p className="text-sm font-semibold text-clay">Guest experience rating</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Featured rituals" title="Services with atelier-level detail" text="Every service includes consultation, product pairing, and a finish tailored to your schedule." />
          <motion.div variants={staggerParent} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service) => <ServiceCard key={service.id} service={service} />)}
          </motion.div>
        </div>
      </section>

      <ParallaxBand image="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1800&q=85">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.45em] text-gold">Salon intelligence</p>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-6xl">A calm front desk, even on fully booked days.</h2>
          <p className="mt-5 text-lg leading-8 text-champagne/75">Customers can see real slot availability, while owners approve, reject, cancel, and tune services from one elegant dashboard.</p>
        </div>
      </ParallaxBand>

      <section className="bg-obsidian px-4 py-20 text-pearl sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-4">
            <AnimatedCounter value={12} suffix="k+" label="Appointments styled" />
            <AnimatedCounter value={96} suffix="%" label="Return clients" />
            <AnimatedCounter value={38} label="Luxury services" />
            <AnimatedCounter value={8} label="Master stylists" />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Reviews" title="Loved by discerning guests" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <motion.article key={item.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-[2rem] bg-white p-7 shadow-luxury">
                <div className="flex gap-1 text-gold">{Array.from({ length: item.rating }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}</div>
                <p className="mt-5 leading-8 text-espresso/75">“{item.quote}”</p>
                <p className="mt-5 font-bold text-obsidian">{item.name}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-[2.5rem] bg-gold-gradient p-8 text-center text-obsidian shadow-luxury md:flex-row md:text-left">
          <div>
            <p className="flex items-center justify-center gap-2 text-sm font-extrabold uppercase tracking-[0.25em] md:justify-start"><Sparkles size={18} /> New guest welcome</p>
            <h2 className="mt-2 font-display text-4xl font-bold">Reserve your glow ritual today.</h2>
          </div>
          <Link to="/booking" className="inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-pearl transition hover:scale-105">
            <CalendarCheck size={18} /> Start Booking
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
