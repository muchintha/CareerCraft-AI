import { useEffect, useRef, useState } from 'react';
import {
  Send,
  MessageCircle,
  X,
  Minimize2,
  RefreshCw,
  Loader2,
} from 'lucide-react';
import ChatMessageBubble from './ChatMessageBubble';
import { chatWithAi } from '../api';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

const SUGGESTED_QUERIES = [
  'Review my resume',
  'Recommend a career based on my skills',
  'How can I improve my resume?',
  'What Python skills should I learn?',
  'Prepare me for an interview',
  'Explain Machine Learning',
  'Explain RAG',
  'Explain NLP',
  'Career roadmap for AI Engineer',
];

const TOPIC_KEYWORDS = [
  'resume',
  'career',
  'interview',
  'programming',
  'python',
  'java',
  'c',
  'c++',
  'javascript',
  'react',
  'flask',
  'machine learning',
  'deep learning',
  'artificial intelligence',
  'ai',
  'nlp',
  'rag',
  'langchain',
  'faiss',
  'git',
  'github',
  'web development',
  'data science',
  'software engineering',
  'roadmap',
  'skill development',
  'certifications',
  'placement',
];

function isTopicRelated(message: string) {
  const normalized = message.toLowerCase();
  return TOPIC_KEYWORDS.some((keyword) => normalized.includes(keyword));
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hello! I am CareerCraft AI. Ask me about resumes, career guidance, interviews, programming, or AI learning.',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [suggestionsVisible, setSuggestionsVisible] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const canSend = input.trim().length > 0 && !isLoading;

  useEffect(() => {
    if (!isOpen || isMinimized) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isMinimized]);

  const openChat = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setSuggestionsVisible(true);
  };

  const closeChat = () => {
    setIsOpen(false);
  };

  const minimizeChat = () => {
    setIsMinimized((value) => !value);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: 'Hello! I am CareerCraft AI. Ask me about resumes, career guidance, interviews, programming, or AI learning.',
      },
    ]);
    setError('');
    setSuggestionsVisible(true);
    setInput('');
  };

  const addMessage = (message: ChatMessage) => {
    setMessages((previous) => [...previous, message]);
  };

  const handleSend = async () => {
    if (!canSend) return;
    setError('');
    const trimmed = input.trim();
    setInput('');
    setSuggestionsVisible(false);

    addMessage({ id: Date.now().toString(), sender: 'user', text: trimmed });
    setIsLoading(true);

    if (!isTopicRelated(trimmed)) {
      addMessage({
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: "I'm CareerCraft AI. I specialize in resume analysis, career guidance, interview preparation, programming, and AI learning. Please ask a question related to careers or technology.",
      });
      setIsLoading(false);
      return;
    }

    try {
      const result = await chatWithAi(trimmed);
      addMessage({ id: `bot-${Date.now()}`, sender: 'bot', text: result.response });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach the backend.';
      setError(message);
      addMessage({
        id: `bot-error-${Date.now()}`,
        sender: 'bot',
        text: 'Sorry, I cannot connect to CareerCraft backend right now. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-5 z-50 flex justify-end px-4 sm:bottom-8 sm:px-6">
      <div className="relative flex flex-col items-end">
        {isOpen && (
          <div className={`w-screen max-w-xl overflow-hidden rounded-3xl border border-white/20 bg-slate-950/95 shadow-2xl shadow-slate-900/40 backdrop-blur-xl ${isMinimized ? 'h-20 w-80' : 'h-[580px]'} transition-all duration-300`}>
            <div className="flex items-center justify-between border-b border-white/10 bg-slate-900 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 p-2 text-white shadow-lg shadow-indigo-500/20">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">CareerCraft AI</p>
                  <p className="text-xs text-slate-400">Resume, career guidance, interviews, programming, and AI learning.</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearChat}
                  className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
                >
                  <RefreshCw className="mr-1 inline-block h-3.5 w-3.5" />
                  Clear
                </button>
                <button
                  type="button"
                  onClick={minimizeChat}
                  className="rounded-full bg-slate-900 p-2 text-slate-200 transition hover:bg-slate-800"
                  aria-label="Minimize chat"
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeChat}
                  className="rounded-full bg-slate-900 p-2 text-slate-200 transition hover:bg-slate-800"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {!isMinimized ? (
              <div className="flex h-full flex-col">
                <div className="flex-1 overflow-y-auto px-4 py-4 text-sm text-slate-100 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <ChatMessageBubble key={message.id} sender={message.sender} text={message.text} />
                    ))}
                    {isLoading && <ChatMessageBubble sender="bot" text="" isTyping />}
                    <div ref={messagesEndRef} />
                  </div>
                </div>

                <div className="border-t border-white/10 bg-slate-950 px-4 py-4">
                  {suggestionsVisible && (
                    <div className="mb-4 grid gap-2 sm:grid-cols-2">
                      {SUGGESTED_QUERIES.map((query) => (
                        <button
                          key={query}
                          type="button"
                          onClick={() => {
                            setInput(query);
                            setSuggestionsVisible(false);
                          }}
                          className="rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-left text-xs text-slate-300 transition hover:border-indigo-500 hover:text-white"
                        >
                          {query}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                    <textarea
                      value={input}
                      onChange={(event) => setInput(event.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type your question here..."
                      rows={3}
                      className="min-h-[90px] w-full resize-none rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
                    />
                    <button
                      type="button"
                      onClick={handleSend}
                      disabled={!canSend}
                      className="inline-flex h-full w-full items-center justify-center gap-2 rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                      Send
                    </button>
                  </div>

                  {error && (
                    <div className="mt-3 rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-200">
                      {error}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between px-4 py-4">
                <p className="text-sm text-slate-300">Chat minimized. Tap to expand.</p>
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={openChat}
          className="group relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 text-white shadow-xl shadow-indigo-500/30 transition-transform duration-300 hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-400/30"
          aria-label="Open CareerCraft AI chatbot"
        >
          <MessageCircle className="h-7 w-7 transition-transform duration-300 group-hover:rotate-12" />
          <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-bold text-indigo-700 shadow-sm">AI</span>
        </button>
      </div>
    </div>
  );
}
