import { useState } from 'react';
import { Send, MessageCircle, Loader, XCircle } from 'lucide-react';
import { chatWithAi } from '../api';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export default function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Hello! I\'m CareerCraft AI. How can I help you today?',
      sender: 'bot',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const suggestedPrompts = [
    'How can I improve my resume?',
    'What career paths suit my skills?',
    'How do I prepare for an interview?',
    'What are the top job market trends?',
    'How can I develop my coding skills?',
    'What skills are in-demand right now?',
  ];

  const addMessage = (message: ChatMessage) => {
    setMessages((prev) => [...prev, message]);
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    setError('');
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
    };

    addMessage(userMessage);
    setInput('');
    setIsLoading(true);

    try {
      const result = await chatWithAi(userMessage.text);
      addMessage({
        id: `${Date.now()}-bot`,
        text: result.response,
        sender: 'bot',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to get a response from the chatbot.';
      setError(message);
      addMessage({
        id: `${Date.now()}-bot-error`,
        text: 'Sorry, there was an issue connecting to the AI assistant.',
        sender: 'bot',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestedPrompt = (prompt: string) => {
    setInput(prompt);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="max-w-4xl w-full mx-auto flex flex-col h-screen">
        <div className="bg-white shadow-sm p-6 border-b">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
              <MessageCircle size={20} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Career Assistant</h1>
          </div>
          <p className="text-gray-600 text-sm">Ask me anything about careers, interviews, or resume tips.</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            </div>
          )}

          {messages.length === 1 && (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-600 mb-2">Welcome to CareerCraft AI</h2>
              <p className="text-gray-500">
                Start a conversation by asking a question or selecting a suggested prompt below.
              </p>
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-md px-4 py-3 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-primary text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-900 rounded-bl-none'
                }`}
              >
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-200 text-gray-900 px-4 py-3 rounded-lg rounded-bl-none flex items-center space-x-2">
                <Loader size={16} className="animate-spin" />
                <span className="text-sm">Thinking...</span>
              </div>
            </div>
          )}
        </div>

        {messages.length === 1 && (
          <div className="px-6 pb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Try asking:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestedPrompt(prompt)}
                  className="p-3 text-left text-sm bg-white border border-gray-300 rounded-lg hover:border-primary hover:bg-gray-50 transition-colors text-gray-700 hover:text-primary font-medium"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white border-t p-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Type your question here..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <button
              onClick={handleSendMessage}
              disabled={!input.trim() || isLoading}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 transition-colors font-semibold flex items-center space-x-2"
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-3">Press Enter to send • Shift+Enter for new line</p>
        </div>
      </div>
    </div>
  );
}
