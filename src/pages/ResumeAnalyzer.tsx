import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Upload, FileText, Briefcase, GraduationCap, Code, Award, Zap, Loader, XCircle, CheckCircle } from 'lucide-react';
import { analyzeResume, uploadResume } from '../api';
import type { AnalyzeResponse } from '../api';

export default function ResumeAnalyzer() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const [analysis, setAnalysis] = useState<AnalyzeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
    setAnalysis(null);
    setError('');
    setFileName(file?.name ?? '');
  };

  const handleAnalyze = async () => {
    setError('');

    if (!selectedFile) {
      setError('Please select a PDF resume to upload.');
      return;
    }

    if (selectedFile.type !== 'application/pdf' && !selectedFile.name.toLowerCase().endsWith('.pdf')) {
      setError('Only PDF resumes are supported.');
      return;
    }

    setIsLoading(true);
    try {
      const uploadResult = await uploadResume(selectedFile);
      const analyzeResult = await analyzeResume(uploadResult.filename);
      setAnalysis(analyzeResult);
      setFileName(selectedFile.name);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to analyze resume.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const resultCards = [
    {
      icon: FileText,
      title: 'Resume Score',
      value: analysis ? `${analysis.score.resume_score}/100` : 'Awaiting upload',
      color: 'bg-orange-50'
    },
    {
      icon: Code,
      title: 'Skills Detected',
      value: analysis ? Object.values(analysis.skills).flat().length.toString() : '0',
      color: 'bg-purple-50'
    },
    {
      icon: GraduationCap,
      title: 'Education Score',
      value: analysis ? `${analysis.score.details.education}/20` : '-',
      color: 'bg-green-50'
    },
    {
      icon: Briefcase,
      title: 'Experience Score',
      value: analysis ? `${analysis.score.details.experience}/25` : '-',
      color: 'bg-yellow-50'
    },
    {
      icon: Award,
      title: 'Project Score',
      value: analysis ? `${analysis.score.details.projects}/15` : '-',
      color: 'bg-pink-50'
    },
    {
      icon: Zap,
      title: 'Certifications Score',
      value: analysis ? `${analysis.score.details.certifications}/10` : '-',
      color: 'bg-blue-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Resume Analyzer
          </h1>
          <p className="text-lg text-gray-600">
            Upload your resume and get AI-powered feedback and analysis.
          </p>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <div className="max-w-2xl mx-auto">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-primary transition-colors">
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Upload Your Resume
              </h3>
              <p className="text-gray-600 mb-6">
                Drag and drop your resume or click to browse. PDF files only.
              </p>

              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="resume-upload"
                accept=".pdf"
              />

              <label
                htmlFor="resume-upload"
                className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer font-semibold"
              >
                Choose File
              </label>

              {fileName && (
                <p className="mt-4 text-sm text-gray-600">
                  Selected: <span className="font-semibold text-primary">{fileName}</span>
                </p>
              )}
            </div>

            {error && (
              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  <span>{error}</span>
                </div>
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="mt-8 w-full px-6 py-4 bg-primary text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold text-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <span className="inline-flex items-center justify-center gap-2">
                  <Loader className="h-5 w-5 animate-spin" />
                  Analyzing...
                </span>
              ) : (
                'Analyze Resume'
              )}
            </button>
          </div>
        </div>

        {/* Analysis Results */}
        <div className="mb-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Analysis Results</h2>
              <p className="text-gray-600">Review your resume score, skills, and recommended improvements.</p>
            </div>
            {analysis && (
              <div className="rounded-full bg-green-50 px-4 py-2 text-green-700 font-semibold inline-flex items-center gap-2">
                <CheckCircle className="w-5 h-5" /> Resume analyzed successfully
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resultCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className={`${card.color} rounded-lg p-6 hover:shadow-lg transition-shadow`}>
                  <Icon className="w-10 h-10 text-primary mb-3" />
                  <h3 className="text-gray-600 text-sm font-medium mb-2">{card.title}</h3>
                  <p className="text-xl font-bold text-gray-900">{card.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        {analysis && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Extracted Skills</h2>
                <div className="grid gap-4">
                  {Object.entries(analysis.skills).map(([category, list]) => (
                    <div key={category} className="rounded-lg border border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">{category}</p>
                      <div className="flex flex-wrap gap-2">
                        {list.length > 0 ? (
                          list.map((skill) => (
                            <span key={skill} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">
                              {skill}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-gray-500">No skills detected</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 p-6 bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Score Breakdown</h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li>Skills: {analysis.score.details.skills}/30</li>
                  <li>Education: {analysis.score.details.education}/20</li>
                  <li>Experience: {analysis.score.details.experience}/25</li>
                  <li>Projects: {analysis.score.details.projects}/15</li>
                  <li>Certifications: {analysis.score.details.certifications}/10</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded">
                <h3 className="font-semibold text-green-900 mb-2">✓ Strengths</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  {analysis.score.strengths.length > 0 ? (
                    analysis.score.strengths.map((item) => <li key={item}>{item}</li>)
                  ) : (
                    <li>No strengths detected.</li>
                  )}
                </ul>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded">
                <h3 className="font-semibold text-yellow-900 mb-2">⚠ Areas for Improvement</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  {analysis.score.weaknesses.length > 0 ? (
                    analysis.score.weaknesses.map((item) => <li key={item}>{item}</li>)
                  ) : (
                    <li>No weaknesses detected.</li>
                  )}
                </ul>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
                <h3 className="font-semibold text-blue-900 mb-2">💡 Recommendations</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  {analysis.score.suggestions.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
