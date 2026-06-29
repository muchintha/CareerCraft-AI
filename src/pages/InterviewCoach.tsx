import { useState } from 'react';
import { Users, Lightbulb, Code, MessageCircle, ChevronDown } from 'lucide-react';

export default function InterviewCoach() {
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const questions = [
    {
      category: 'HR Questions',
      icon: Users,
      items: [
        {
          question: 'Tell me about yourself',
          answer: 'Provide a brief overview of your professional background, key achievements, and career goals. Focus on relevant experience and skills that match the position.'
        },
        {
          question: 'Why do you want to work here?',
          answer: 'Research the company and explain why their mission, culture, and values align with your career goals. Mention specific projects or achievements you admire.'
        },
        {
          question: 'What are your strengths?',
          answer: 'Highlight 2-3 key strengths with concrete examples. Use the STAR method (Situation, Task, Action, Result) to demonstrate how you used these strengths.'
        },
        {
          question: 'What are your weaknesses?',
          answer: 'Be honest and discuss a genuine weakness, but focus on how you\'re working to improve it. Show self-awareness and growth mindset.'
        }
      ]
    },
    {
      category: 'Technical Questions',
      icon: Lightbulb,
      items: [
        {
          question: 'Explain the concept of REST APIs',
          answer: 'REST (Representational State Transfer) is an architectural style using HTTP methods (GET, POST, PUT, DELETE) to perform CRUD operations on resources. It\'s stateless and cacheable.'
        },
        {
          question: 'What is the difference between SQL and NoSQL?',
          answer: 'SQL databases are relational with structured schemas, while NoSQL databases are flexible with unstructured data. SQL scales vertically; NoSQL scales horizontally.'
        },
        {
          question: 'How does React work?',
          answer: 'React uses a virtual DOM to efficiently update the UI. It updates the component state, re-renders, compares with previous version, and updates only changed elements.'
        },
        {
          question: 'What is authentication vs authorization?',
          answer: 'Authentication verifies who you are (login process), while authorization determines what you can access. Both are essential for security.'
        }
      ]
    },
    {
      category: 'Coding Questions',
      icon: Code,
      items: [
        {
          question: 'Write a function to reverse a string',
          answer: `function reverseString(str) {
  return str.split('').reverse().join('');
}

// Or using a loop
function reverseString(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}`
        },
        {
          question: 'Find the maximum element in an array',
          answer: `function findMax(arr) {
  return Math.max(...arr);
}

// Or using reduce
function findMax(arr) {
  return arr.reduce((max, current) => current > max ? current : max);
}`
        },
        {
          question: 'Write a function to check if a number is prime',
          answer: `function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}`
        },
        {
          question: 'Implement a simple debounce function',
          answer: `function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}`
        }
      ]
    },
    {
      category: 'Behavioral Questions',
      icon: MessageCircle,
      items: [
        {
          question: 'Tell me about a time you handled conflict with a team member',
          answer: 'Use STAR method: Describe the situation and conflict, explain your task, describe actions you took to resolve it professionally, and highlight the positive result.'
        },
        {
          question: 'Describe a challenging project you worked on',
          answer: 'Discuss the challenge, your approach to solving it, obstacles you overcame, and the successful outcome. Emphasize your problem-solving skills and perseverance.'
        },
        {
          question: 'How do you handle failure?',
          answer: 'Share a specific example of failure, explain what you learned, and how you applied that learning. Show resilience, adaptability, and growth mindset.'
        },
        {
          question: 'What motivates you in your work?',
          answer: 'Discuss intrinsic motivations like learning, impact, and growth. Align your motivations with the company\'s mission and the role\'s responsibilities.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Interview Coach
          </h1>
          <p className="text-lg text-gray-600">
            Practice with curated interview questions across multiple categories
          </p>
        </div>

        {/* Question Categories */}
        <div className="space-y-6">
          {questions.map((category, categoryIdx) => {
            const Icon = category.icon;
            return (
              <div key={categoryIdx} className="bg-white rounded-lg shadow-md overflow-hidden">
                {/* Category Header */}
                <div className="bg-gradient-to-r from-primary to-purple-600 p-6">
                  <div className="flex items-center space-x-4">
                    <Icon className="w-8 h-8 text-white" />
                    <h2 className="text-2xl font-bold text-white">
                      {category.category}
                    </h2>
                  </div>
                </div>

                {/* Questions */}
                <div className="divide-y">
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="border-b last:border-b-0">
                      <button
                        onClick={() =>
                          setExpandedQuestion(
                            expandedQuestion === `${categoryIdx}-${itemIdx}`
                              ? null
                              : `${categoryIdx}-${itemIdx}`
                          )
                        }
                        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                      >
                        <span className="font-semibold text-gray-900">
                          {item.question}
                        </span>
                        <ChevronDown
                          size={20}
                          className={`text-gray-600 transition-transform ${
                            expandedQuestion === `${categoryIdx}-${itemIdx}`
                              ? 'rotate-180'
                              : ''
                          }`}
                        />
                      </button>

                      {/* Answer */}
                      {expandedQuestion === `${categoryIdx}-${itemIdx}` && (
                        <div className="px-6 py-4 bg-gray-50 border-t">
                          <div className="prose prose-sm max-w-none">
                            {item.answer.includes('\n') ? (
                              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-xs">
                                <code>{item.answer}</code>
                              </pre>
                            ) : (
                              <p className="text-gray-700 leading-relaxed">
                                {item.answer}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tips Section */}
        <div className="mt-16 bg-primary-light border-l-4 border-primary p-8 rounded-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Interview Preparation Tips
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li>• <strong>Research the company:</strong> Understand their mission, values, recent projects, and culture</li>
            <li>• <strong>Practice STAR method:</strong> Structure answers with Situation, Task, Action, and Result</li>
            <li>• <strong>Prepare questions:</strong> Ask thoughtful questions about the role and company</li>
            <li>• <strong>Mock interviews:</strong> Practice with friends or mentors to get feedback</li>
            <li>• <strong>Dress appropriately:</strong> Choose professional attire matching the company culture</li>
            <li>• <strong>Arrive early:</strong> Be 10-15 minutes early to show respect and reduce stress</li>
            <li>• <strong>Follow up:</strong> Send a thank you email within 24 hours</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
