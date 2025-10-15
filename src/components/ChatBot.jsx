import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Trash2 } from 'lucide-react';
import { servicesData } from '../Jsondata/JsonData';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  // Load chat history or show welcome message
  useEffect(() => {
    const savedMessages = localStorage.getItem('chatHistory');
    if (savedMessages) {
      const parsed = JSON.parse(savedMessages);
      setMessages(
        parsed.map((msg) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }))
      );
    } else {
      setMessages([
        {
          id: 1,
          text: "Hello! I'm your CA Assistant. How can I help you today?",
          isBot: true,
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  // Save messages to localStorage and scroll
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('chatHistory', JSON.stringify(messages));
    }
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle sending message
  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');

    const response = generateResponse(inputText.toLowerCase());

    const botMessage = {
      id: Date.now() + 1,
      text: response,
      isBot: true,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botMessage]);
  };

  // Generate simple response based on keywords
  const generateResponse = (query) => {
    if (query.includes('gst')) {
      const gstServices = servicesData.filter((s) =>
        s.title.toLowerCase().includes('gst')
      );
      if (gstServices.length > 0) {
        return `We offer the following GST services:\n\n${gstServices
          .map((s) => `• ${s.title} - ${s.price}\n  ${s.description}`)
          .join('\n\n')}`;
      }
      return 'We offer GST services. Please check our Services page for details.';
    }

    if (query.includes('audit')) {
      const auditServices = servicesData.filter((s) =>
        s.title.toLowerCase().includes('audit')
      );
      if (auditServices.length > 0) {
        return `Audit services we provide:\n\n${auditServices
          .map(
            (s) =>
              `• ${s.title}\n  Duration: ${s.duration} | Price: ${s.price}\n  ${s.description}`
          )
          .join('\n\n')}`;
      }
      return 'We provide Audit services. Please check our Services page.';
    }

    if (query.includes('service')) {
      return `We offer a variety of services including:\n\n${servicesData
        .map((s) => `• ${s.title} - ${s.price}`)
        .join('\n')}\n\nVisit our Services page for more details.`;
    }

    if (query.includes('contact') || query.includes('email') || query.includes('phone')) {
      return `You can reach us at:\n\nEmail: contact@kumarassociates.com\nPhone: +91 98765 43210\nAddress: 123 Business District, Mumbai, Maharashtra 400001`;
    }

    // Default response
    return `I can help you with:\n\n• "Show me GST services"\n• "Audit services"\n• "List all services"\n• "Contact details"\n\nWhat would you like to know?`;
  };

  // Clear chat history
  const clearChat = () => {
    localStorage.removeItem('chatHistory');
    setMessages([
      {
        id: 1,
        text: "Hello! I'm your CA Assistant. How can I help you today?",
        isBot: true,
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-teal-500 hover:bg-teal-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50 hover:scale-110"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-500 to-emerald-400 text-white px-6 py-4 rounded-t-2xl flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <MessageCircle size={20} />
              <h3 className="font-semibold">CA Assistant</h3>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={clearChat}
                className="hover:bg-white/20 rounded-full p-1 transition-colors"
                title="Clear Chat"
              >
                <Trash2 size={18} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 rounded-full p-1 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Chat Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                    message.isBot
                      ? 'bg-teal-50 text-gray-800 rounded-tl-none'
                      : 'bg-teal-500 text-white rounded-tr-none'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                className="bg-teal-500 hover:bg-teal-600 text-white rounded-full p-2 transition-colors"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
