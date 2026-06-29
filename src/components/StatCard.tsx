import { motion } from 'framer-motion';

interface StatCardProps {
  value: string;
  label: string;
  delay?: number;
}

export default function StatCard({ value, label, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass p-8 rounded-2xl text-center backdrop-blur-xl border border-white/20 dark:border-gray-700/20"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.2 }}
        className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary-600 to-secondary bg-clip-text text-transparent mb-3"
      >
        {value}
      </motion.div>
      <p className="text-gray-600 dark:text-gray-400 font-medium">
        {label}
      </p>
    </motion.div>
  );
}
