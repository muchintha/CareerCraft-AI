import { useEffect, useState } from 'react';
import { TrendingUp, Code, Database, Brain, Globe, Zap, Loader, XCircle } from 'lucide-react';
import { recommendCareers } from '../api';
import type { RecommendationItem } from '../api';

export default function CareerRecommendation() {
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const defaultSkills = ['python', 'javascript', 'react'];

    const loadRecommendations = async () => {
      setIsLoading(true);
      setError('');

      try {
        const result = await recommendCareers(defaultSkills);
        setRecommendations(result.recommendations);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load recommendations.');
      } finally {
        setIsLoading(false);
      }
    };

    loadRecommendations();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Career Recommendations
          </h1>
          <p className="text-lg text-gray-600">
            Explore career paths that match your skills and interests.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            <div className="flex items-center gap-2">
              <XCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendations.map((career, idx) => (
              <div
                key={career.career_name + idx}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="bg-gradient-to-r from-primary to-purple-600 p-6">
                  {idx % 6 === 0 && <Code className="w-12 h-12 text-white" />}
                  {idx % 6 === 1 && <Database className="w-12 h-12 text-white" />}
                  {idx % 6 === 2 && <Brain className="w-12 h-12 text-white" />}
                  {idx % 6 === 3 && <Globe className="w-12 h-12 text-white" />}
                  {idx % 6 === 4 && <Zap className="w-12 h-12 text-white" />}
                  {idx % 6 === 5 && <TrendingUp className="w-12 h-12 text-white" />}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{career.career_name}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Suggested match: <span className="font-semibold text-gray-900">{career.matching_percentage}%</span>
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 text-sm mb-2">Required Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {career.required_skills.map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4 border-t pt-4 space-y-2 text-sm text-gray-700">
                    <div className="flex justify-between">
                      <span>Salary Range:</span>
                      <span className="font-semibold text-gray-900">{career.salary_range}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Matched Skills:</span>
                      <span className="font-semibold text-gray-900">{career.matched_skills.length}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 text-sm mb-2">Learning Resources</h4>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm">
                      {career.learning_resources.map((resource) => (
                        <li key={resource}>
                          <a href={resource} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                            {resource}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How We Match Careers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary mb-3">1</div>
              <h3 className="font-semibold text-gray-900 mb-2">Analyze Your Resume</h3>
              <p className="text-gray-600">We analyze your resume to understand your skills, experience, and education.</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-3">2</div>
              <h3 className="font-semibold text-gray-900 mb-2">Match Skills</h3>
              <p className="text-gray-600">Our ML algorithms match your profile with career paths and roles.</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-3">3</div>
              <h3 className="font-semibold text-gray-900 mb-2">Recommend Path</h3>
              <p className="text-gray-600">Receive personalized recommendations with learning paths and opportunities.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
