import { motion } from 'framer-motion';
import { Scissors } from 'lucide-react';
import { fadeUp } from '../utils/motion.js';

export default function ServiceCard({ service }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      className="group rounded-[2rem] border border-gold/20 bg-white p-6 shadow-luxury transition"
    >
      <div className="flex items-start justify-between gap-5">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-obsidian text-gold transition group-hover:rotate-6">
          <Scissors size={20} />
        </span>
        <span className="rounded-full bg-champagne px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-clay">{service.category}</span>
      </div>
      <h3 className="mt-6 font-display text-2xl font-bold text-obsidian">{service.name}</h3>
      <p className="mt-3 text-sm leading-7 text-espresso/70">{service.description}</p>
      <div className="mt-6 flex items-center justify-between border-t border-gold/15 pt-5">
        <span className="text-sm font-semibold text-clay">{service.duration}</span>
        <span className="font-display text-2xl font-bold text-obsidian">${service.price}</span>
      </div>
    </motion.article>
  );
}
