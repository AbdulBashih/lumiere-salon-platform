import { motion } from 'framer-motion';
import { fadeUp } from '../utils/motion.js';

export default function SectionHeading({ eyebrow, title, text, light = false, align = 'center' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl`}
    >
      {eyebrow && <p className={`text-xs font-bold uppercase tracking-[0.35em] ${light ? 'text-gold' : 'text-clay'}`}>{eyebrow}</p>}
      <h2 className={`mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl ${light ? 'text-pearl' : 'text-obsidian'}`}>{title}</h2>
      {text && <p className={`mt-4 text-base leading-8 ${light ? 'text-champagne/72' : 'text-espresso/70'}`}>{text}</p>}
    </motion.div>
  );
}
