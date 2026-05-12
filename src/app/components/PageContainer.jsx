import { motion } from 'motion/react';
import { pageTransition, staggerContainer } from '../lib/animations';

export default function PageContainer({ children }) {
  return (
    <motion.div
      className="space-y-6 p-4 sm:p-6 lg:p-8"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.div variants={pageTransition} className="space-y-6">
        {children}
      </motion.div>
    </motion.div>
  );
}
