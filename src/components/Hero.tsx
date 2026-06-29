import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-white via-primary-50 to-white dark:from-dark-900 dark:via-primary-900/10 dark:to-dark-900 overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 360],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-20 -right-40 w-80 h-80 bg-primary-400 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 0, 360],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute bottom-20 -left-40 w-80 h-80 bg-secondary rounded-full blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Content */}
          <div>
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6 inline-block">
              <div className="glass px-4 py-2 rounded-full flex items-center space-x-2">
                <Sparkles size={16} className="text-primary-600" />
                <span className="text-sm font-semibold bg-gradient-to-r from-primary-600 to-secondary bg-clip-text text-transparent">
                  AI-Powered Career Assistant
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
            >
              AI-Powered{' '}
              <span className="gradient-text">Resume Analyzer</span> &{' '}
              <span className="gradient-text">Career Coach</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-2xl"
            >
              Harness the power of Natural Language Processing, Machine Learning, and Retrieval-Augmented Generation with Open Source LLMs to transform your career journey.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/resume-analyzer"
                  className="btn-primary inline-flex items-center justify-center"
                >
                  Get Started
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/about"
                  className="btn-secondary inline-flex items-center justify-center"
                >
                  Explore Features
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Illustration Side */}
          <motion.div
            variants={itemVariants}
            className="relative h-[400px] sm:h-[500px]"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-secondary/20 rounded-3xl blur-2xl"
            />
            <motion.div
              animate={{
                y: [0, 20, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute inset-0 glass rounded-3xl border-2 border-white/20 dark:border-gray-700/20 flex items-center justify-center"
            >
              <div className="text-6xl">🚀</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

