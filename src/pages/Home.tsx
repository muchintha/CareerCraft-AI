import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FileText,
  Brain,
  Zap,
  MessageSquare,
  Briefcase,
  TrendingUp,
  CheckCircle,
  Sparkles,
} from 'lucide-react';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import TechnologyCard from '../components/TechnologyCard';
import StatCard from '../components/StatCard';
import AnimatedSection from '../components/AnimatedSection';

export default function Home() {
  const features = [
    {
      icon: <FileText size={24} />,
      title: 'Resume Analysis',
      description: 'AI-powered analysis extracts key information and provides detailed insights for improvement.',
    },
    {
      icon: <Brain size={24} />,
      title: 'Skill Extraction',
      description: 'Automatically identify and categorize your technical and soft skills with precision.',
    },
    {
      icon: <Briefcase size={24} />,
      title: 'AI Career Recommendation',
      description: 'Get personalized career path recommendations based on your profile and market trends.',
    },
    {
      icon: <Zap size={24} />,
      title: 'Interview Preparation',
      description: 'Practice with AI-generated questions across HR, technical, coding, and behavioral categories.',
    },
    {
      icon: <MessageSquare size={24} />,
      title: 'AI Chatbot',
      description: 'Conversational AI assistant for instant career guidance and personalized support.',
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Resume Score Prediction',
      description: 'Get a comprehensive score and actionable recommendations to optimize your resume.',
    },
  ];

  const technologies = [
    { name: 'Python', icon: '🐍', description: 'Backend processing' },
    { name: 'Flask', icon: '⚡', description: 'Web framework' },
    { name: 'React', icon: '⚛️', description: 'Frontend UI' },
    { name: 'TypeScript', icon: '📘', description: 'Type safety' },
    { name: 'NLP', icon: '🧠', description: 'Text analysis' },
    { name: 'Machine Learning', icon: '🤖', description: 'Predictions' },
    { name: 'LangChain', icon: '🔗', description: 'LLM integration' },
    { name: 'Ollama', icon: '🦙', description: 'LLM runtime' },
    { name: 'FAISS', icon: '🔍', description: 'Vector search' },
    { name: 'Llama 3', icon: '🚀', description: 'Open Source LLM' },
  ];

  const stats = [
    { value: '10,000+', label: 'Resumes Analyzed' },
    { value: '95%', label: 'Resume Accuracy' },
    { value: '5000+', label: 'Career Recommendations' },
    { value: '24/7', label: 'AI Powered' },
  ];

  return (
    <div>
      <Hero />

      {/* Statistics Section */}
      <AnimatedSection
        title="Our Impact"
        subtitle="Empowering careers worldwide with AI intelligence"
        className="bg-gradient-to-b from-primary-50/30 to-transparent dark:from-primary-900/10 dark:to-transparent"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <StatCard key={idx} {...stat} delay={idx * 0.1} />
          ))}
        </div>
      </AnimatedSection>

      {/* Features Section */}
      <AnimatedSection
        title="Powerful Features"
        subtitle="Everything you need to excel in your career journey"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <FeatureCard
              key={idx}
              {...feature}
              delay={idx * 0.1}
            />
          ))}
        </div>
      </AnimatedSection>

      {/* Technologies Section */}
      <AnimatedSection
        title="Technology Stack"
        subtitle="Built with cutting-edge technologies"
        className="bg-gradient-to-b from-primary-50/30 to-transparent dark:from-primary-900/10 dark:to-transparent"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {technologies.map((tech, idx) => (
            <TechnologyCard
              key={idx}
              name={tech.name}
              icon={<span className="text-3xl">{tech.icon}</span>}
              description={tech.description}
              delay={idx * 0.05}
            />
          ))}
        </div>
      </AnimatedSection>

      {/* Features Highlight Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Features List */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                Why Choose <span className="gradient-text">CareerCraft AI?</span>
              </h2>

              <div className="space-y-6">
                {[
                  'AI-powered resume analysis with actionable insights',
                  'Personalized career path recommendations',
                  'Comprehensive interview preparation system',
                  'Real-time AI chatbot support',
                  'ATS compatibility checker',
                  'Open source and transparent technology',
                ].map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="flex-shrink-0 w-6 h-6 mt-1 text-primary-600 dark:text-primary-400"
                    >
                      <CheckCircle size={24} />
                    </motion.div>
                    <p className="text-lg text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {feature}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Side - Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative h-[400px]"
            >
              <motion.div
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 glass-lg rounded-3xl flex flex-col items-center justify-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="w-32 h-32 rounded-full bg-gradient-to-r from-primary-400 to-secondary blur-2xl opacity-50"
                />
                <div className="relative">
                  <Sparkles className="text-5xl text-primary-600 dark:text-primary-400" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-secondary relative overflow-hidden"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -z-10"
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-6"
          >
            Ready to Transform Your Career?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
          >
            Start your journey with CareerCraft AI and unlock your full potential with AI-powered insights and personalized guidance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/resume-analyzer"
                className="inline-block px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:shadow-2xl transition-all"
              >
                Get Started Now
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/about"
                className="inline-block px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
