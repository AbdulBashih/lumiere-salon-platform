import { motion } from 'framer-motion';
import { pageTransition } from '../utils/motion.js';

export default function PageShell({ children, className = '' }) {
  return (
    <motion.section {...pageTransition} className={className}>
      {children}
    </motion.section>
  );
}
