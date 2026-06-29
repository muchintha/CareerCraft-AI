import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface TechnologyCardProps {
  name: string;
  icon: ReactNode;
  description?: string;
  delay?: number;
}

export default function TechnologyCard({ name, icon, description, delay = 0 }: TechnologyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.05 }}
      className="glass p-6 rounded-xl text-center hover:shadow-glass-lg transition-all group cursor-pointer"
    >
      <motion.div
        whileHover={{ scale: 1.2, rotate: 10 }}
        className="flex justify-center mb-3"
      >
        <div className="w-12 h-12 text-primary-600 dark:text-primary-400">
          {icon}
        </div>
      </motion.div>
      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
        {name}
      </h3>
      {description && (
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {description}
        </p>
      )}
    </motion.div>
  );
}
