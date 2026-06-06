import { MapPin, MessageCircle, Phone } from 'lucide-react';
import PageShell from '../components/PageShell.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { openingHours } from '../data/salonData.js';

export default function Contact() {
  return (
    <PageShell className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Contact" title="Find us, message us, or reserve instantly" text="The salon team is available for new guest consultations, bridal enquiries, and same-week appointment support." />
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <div className="rounded-[2rem] bg-obsidian p-7 text-pearl shadow-luxury">
              <MapPin className="text-gold" />
              <h3 className="mt-4 font-display text-2xl font-bold">Lumiere Atelier</h3>
              <p className="mt-3 text-champagne/70">18 Velvet Row, Beverly Grove, Los Angeles, CA</p>
            </div>
            <a href="tel:+13105550148" className="flex items-center gap-4 rounded-[2rem] bg-white p-6 shadow-luxury transition hover:-translate-y-1">
              <Phone className="text-gold" />
              <span className="font-bold">+1 310 555 0148</span>
            </a>
            <a href="https://wa.me/13105550148" target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-[2rem] bg-[#25D366] p-6 font-bold text-white shadow-luxury transition hover:-translate-y-1">
              <MessageCircle />
              <span>Chat on WhatsApp</span>
            </a>
            <div className="rounded-[2rem] bg-champagne p-6">
              <p className="font-display text-2xl font-bold">Opening hours</p>
              <div className="mt-4 space-y-3">
                {openingHours.map((item) => (
                  <div key={item.day} className="flex justify-between gap-4 border-b border-gold/20 pb-2 text-sm">
                    <span className="font-semibold">{item.day}</span>
                    <span className="text-clay">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2.5rem] bg-obsidian p-3 shadow-luxury">
            <iframe
              title="Google Maps salon location"
              className="h-[34rem] w-full rounded-[2rem] border-0"
              loading="lazy"
              src="https://maps.google.com/maps?q=Beverly%20Grove%20Los%20Angeles&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
