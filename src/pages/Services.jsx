import { motion } from 'framer-motion';
import PageShell from '../components/PageShell.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { useBookings } from '../context/BookingContext.jsx';
import { staggerParent } from '../utils/motion.js';

export default function Services() {
  const { services } = useBookings();

  return (
    <PageShell className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Menu" title="Luxury services and transparent pricing" text="Curated appointments for color, cuts, wellness, bridal styling, and polished maintenance." />
        <motion.div variants={staggerParent} initial="hidden" animate="visible" className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.id} service={service} />)}
        </motion.div>
      </div>
    </PageShell>
  );
}
