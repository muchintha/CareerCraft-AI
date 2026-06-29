import { MessageSquare, Bot, User } from 'lucide-react';

interface ChatMessageBubbleProps {
  sender: 'user' | 'bot' | 'system';
  text: string;
  isTyping?: boolean;
}

export default function ChatMessageBubble({ sender, text, isTyping = false }: ChatMessageBubbleProps) {
  const isBot = sender === 'bot';
  const bubbleClasses = isBot
    ? 'bg-slate-900 text-white rounded-3xl rounded-tl-none'
    : 'bg-white text-slate-900 rounded-3xl rounded-tr-none border border-slate-200';

  return (
    <div className={`flex gap-3 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot ? (
        <div className="shrink-0 mt-1 h-10 w-10 rounded-full bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 p-2 text-white shadow-lg shadow-indigo-500/20">
          <Bot className="h-6 w-6" />
        </div>
      ) : (
        <div className="shrink-0 mt-1 h-10 w-10 rounded-full bg-slate-200 p-2 text-slate-700 shadow-sm">
          <User className="h-6 w-6" />
        </div>
      )}

      <div className={`max-w-[80%] px-4 py-3 ${bubbleClasses}`}>
        {isTyping ? (
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 opacity-70" />
            <span className="text-sm text-slate-100">CareerCraft AI is typing</span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
              <span className="h-2 w-2 rounded-full bg-white animate-pulse animation-delay-200" />
              <span className="h-2 w-2 rounded-full bg-white animate-pulse animation-delay-400" />
            </span>
          </div>
        ) : (
          <p className="whitespace-pre-wrap text-sm leading-6">{text}</p>
        )}
      </div>
    </div>
  );
}
