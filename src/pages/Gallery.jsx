import { motion } from 'framer-motion';
import PageShell from '../components/PageShell.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { galleryItems } from '../data/salonData.js';

export default function Gallery() {
  return (
    <PageShell className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Transformations" title="Before, after, and every luminous moment" text="A masonry gallery with hover previews for color stories, polished finishes, and salon atmosphere." />
        <div className="masonry mt-12">
          {galleryItems.map((item) => (
            <motion.article key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.015 }} className="masonry-item group overflow-hidden rounded-[2rem] bg-obsidian shadow-luxury">
              <div className={`${item.height} overflow-hidden`}>
                <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <div className="p-5 text-pearl">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{item.type}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">{item.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
