import React, { useState, useRef, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { initializeChat, sendMessageStream } from './services/geminiService';
import { Message, AppView, AIMode } from './types';
import { INITIAL_GREETING, MODE_LABELS, MODE_INSTRUCTIONS, DEFAULT_MODE } from './constants';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import BreathingExercise from './components/BreathingExercise';
import ResourcesView from './components/ResourcesView';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [view, setView] = useState<AppView>(AppView.CHAT);
  const [mode, setMode] = useState<AIMode>(DEFAULT_MODE);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Use a ref to track if we've initialized to prevent double-init in strict mode
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current) {
      // Initialize with default mode
      initializeChat(MODE_INSTRUCTIONS[DEFAULT_MODE]);
      setMessages([{
        id: 'init-1',
        role: 'model',
        text: INITIAL_GREETING,
        timestamp: new Date()
      }]);
      hasInitialized.current = true;
    }
  }, []);

  const handleModeChange = (newMode: AIMode) => {
    if (newMode === mode) return;
    
    setMode(newMode);
    
    // Re-initialize chat with new instruction
    initializeChat(MODE_INSTRUCTIONS[newMode]);
    
    // Add a system message indicating the switch
    const modeInfo = MODE_LABELS[newMode];
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'model',
      text: `**Đã chuyển sang: ${modeInfo.label}**\n${modeInfo.desc}. Mình có thể giúp gì cho bạn?`,
      timestamp: new Date()
    }]);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading || isStreaming) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Create a placeholder for the bot's response
    const botMessageId = (Date.now() + 1).toString();
    const botPlaceholder: Message = {
        id: botMessageId,
        role: 'model',
        text: '', // Start empty
        timestamp: new Date()
    };
    
    // Add placeholder immediately so UI shows "thinking" or empty bubble
    setMessages(prev => [...prev, botPlaceholder]);

    try {
      const stream = await sendMessageStream(userMessage.text);
      setIsLoading(false);
      setIsStreaming(true);

      let fullText = '';
      
      for await (const chunk of stream) {
        fullText += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === botMessageId ? { ...msg, text: fullText } : msg
        ));
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => prev.map(msg => 
        msg.id === botMessageId 
          ? { ...msg, text: "Xin lỗi, mình đang gặp chút sự cố kết nối. Bạn thử lại sau vài giây nhé? 🙏", isError: true } 
          : msg
      ));
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  const renderContent = () => {
    switch (view) {
      case AppView.CHAT:
        return (
          <ChatInterface 
            messages={messages} 
            input={input} 
            setInput={setInput} 
            onSend={handleSend}
            isLoading={isLoading}
            isStreaming={isStreaming}
          />
        );
      case AppView.BREATHING:
        return <BreathingExercise />;
      case AppView.RESOURCES:
        return <ResourcesView />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-emerald-50 overflow-hidden">
      {/* Overlay for mobile sidebar */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        currentView={view} 
        currentMode={mode}
        onChangeView={setView} 
        onChangeMode={handleModeChange}
        isMobileOpen={isMobileMenuOpen}
        closeMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 bg-pink-50 border-b border-pink-200 z-10">
          <div className="flex items-center gap-2">
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 -ml-2 text-slate-600">
              <Menu size={24} />
            </button>
            <h1 className="font-bold text-emerald-700">SOS Mood</h1>
          </div>
        </div>

        {/* Content Area */}
        <main className="flex-1 p-0 md:p-6 overflow-hidden relative">
            {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;