import { BookOpen, Zap, Brain, Network, MessageSquare, Code } from 'lucide-react';

export default function About() {
  const technologies = [
    {
      icon: BookOpen,
      title: 'Natural Language Processing (NLP)',
      description: 'Advanced NLP algorithms that understand and analyze resume content to extract key information, skills, and experiences with high accuracy.'
    },
    {
      icon: Brain,
      title: 'Resume Analysis',
      description: 'Intelligent resume parsing and analysis that identifies strengths, weaknesses, and provides actionable recommendations for improvement.'
    },
    {
      icon: Zap,
      title: 'Machine Learning (ML)',
      description: 'ML models trained on vast career data to predict job market trends and match candidates with suitable career paths.'
    },
    {
      icon: Network,
      title: 'Retrieval-Augmented Generation (RAG)',
      description: 'Combines retrieval and generation to provide contextual, accurate answers by fetching relevant information and generating intelligent responses.'
    },
    {
      icon: MessageSquare,
      title: 'AI Chatbot',
      description: 'Conversational AI assistant that understands career-related queries and provides personalized guidance and recommendations.'
    },
    {
      icon: Code,
      title: 'Open Source LLM',
      description: 'Powered by open-source large language models to ensure transparency, customization, and continuous improvement.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-50 to-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About CareerCraft AI
          </h1>
          <p className="text-xl text-gray-600">
            We leverage cutting-edge AI technologies to empower you in your career journey.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Mission</h2>
          <div className="bg-gray-50 p-8 rounded-lg border-l-4 border-primary">
            <p className="text-lg text-gray-700 leading-relaxed">
              CareerCraft AI is dedicated to democratizing career guidance and making professional development accessible to everyone. 
              Our mission is to help job seekers optimize their resumes, discover suitable career paths, and prepare effectively for interviews 
              using intelligent AI-powered tools and personalized recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-16 text-center">
            Our Technology Stack
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technologies.map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <div key={idx} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {tech.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Why Choose CareerCraft AI?
          </h2>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  ✓
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Insights</h3>
                <p className="text-gray-600">Get actionable insights based on advanced AI algorithms and machine learning models trained on millions of resumes.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  ✓
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Personalized Recommendations</h3>
                <p className="text-gray-600">Receive tailored career suggestions and interview preparation based on your unique profile and aspirations.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  ✓
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">User-Friendly Interface</h3>
                <p className="text-gray-600">Our intuitive platform makes it easy to analyze resumes, explore careers, and practice interviews.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  ✓
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Open Source & Transparent</h3>
                <p className="text-gray-600">Built with open-source technologies and committed to transparency in our AI decision-making processes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
