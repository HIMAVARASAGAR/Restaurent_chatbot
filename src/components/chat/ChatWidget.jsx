import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, RotateCcw, ChevronDown, MessageSquare, ShieldCheck, Zap } from 'lucide-react';
import { MessageBubble, TypingIndicator } from './MessageBubble';
import QuickActions from './QuickActions';
import { streamChatResponse } from '../../utils/groqClient';
import { useAppStore } from '../../store/useAppStore';
import { gsap } from 'gsap';

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content: `# Executive Concierge

Specify your requirements regarding table arrangements, menu details, or local inquiries. I will assist you with establishment details and logistics across all locations.

How may I assist you?`,
};

function generateId() {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export default function ChatWidget() {
  const isOpen        = useAppStore((s) => s.conciergeOpen);
  const setOpen       = useAppStore((s) => s.setConciergeOpen);
  
  const [messages, setMessages]       = useState([WELCOME_MESSAGE]);
  const [input, setInput]             = useState('');
  const [isStreaming, setIsStreaming]  = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [hasKeyError, setHasKeyError] = useState(false);

  const messagesEndRef  = useRef(null);
  const messagesBoxRef  = useRef(null);
  const inputRef        = useRef(null);
  const abortRef        = useRef(false);
  const [shouldPulse, setShouldPulse] = useState(false);

  // ── Auto-Prompt Discovery ────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      setShouldPulse(false);
      return;
    }
    const timer = setTimeout(() => {
      setShouldPulse(true);
    }, 15000); // Pulse after 15s of inactivity
    return () => clearTimeout(timer);
  }, [isOpen]);

  // ── GSAP Layout Shift ────────────────────────────────────
  useEffect(() => {
    const main = document.querySelector('main');
    const nav  = document.querySelector('header');
    if (!main) return;

    if (isOpen) {
      gsap.to([main, nav], { 
        x: -80, 
        scale: 0.98,
        opacity: 0.6,
        filter: 'blur(4px)',
        duration: 0.8, 
        ease: 'expo.out' 
      });
    } else {
      gsap.to([main, nav], { 
        x: 0, 
        scale: 1,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.6, 
        ease: 'power3.inOut' 
      });
    }
  }, [isOpen]);

  // ── Auto-scroll ──────────────────────────────────────────
  const scrollToBottom = (smooth = true) => {
    messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleScroll = () => {
    const el = messagesBoxRef.current;
    if (!el) return;
    const dist = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(dist > 120);
  };

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 600);
  }, [isOpen]);

  // ── Logic ───────────────────────────────────────────────
  const sendMessage = useCallback(async (text) => {
    const content = (text ?? input).trim();
    if (!content || isStreaming) return;
    setInput('');
    setHasKeyError(false);
    abortRef.current = false;

    const userMsg = { id: generateId(), role: 'user', content };
    setMessages((prev) => [...prev, userMsg]);

    const botId = generateId();
    setMessages((prev) => [...prev, { id: botId, role: 'assistant', content: '' }]);
    setIsStreaming(true);

    const history = messages.map((m) => ({ role: m.role, content: m.content }));

    await streamChatResponse({
      messages: [...history, { role: 'user', content }],
      onChunk: (delta) => {
        if (abortRef.current) return;
        setMessages((prev) =>
          prev.map((m) => m.id === botId ? { ...m, content: m.content + delta } : m)
        );
      },
      onDone: () => setIsStreaming(false),
      onError: (err) => {
        setIsStreaming(false);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botId ? { ...m, content: `⚠️ Error: ${err}. Please check your connection or VITE_GROQ_API_KEY.` } : m
          )
        );
      },
    });
  }, [input, isStreaming, messages]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const resetChat = () => {
    abortRef.current = true;
    setIsStreaming(false);
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 right-0 h-full w-[460px] max-w-full z-50 glass shadow-2xl flex flex-col border-l border-white/20 overflow-hidden"
          data-lenis-prevent
        >
          {/* ── Header: Premium Concierge Identity ── */}
          <div className="bg-warm-950 px-6 py-8 relative overflow-hidden shrink-0">
            {/* Pattern background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg width="100%" height="100%">
                <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="white" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#dotPattern)" />
              </svg>
            </div>

            <div className="relative z-10 flex items-start justify-between">
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg transform rotate-3">
                    <MessageSquare size={28} className="text-white -rotate-3" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-warm-950" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-white text-2xl leading-tight">JD Concierge</h2>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-white/10 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>


          </div>

          {/* ── Navigation / Toolbar ── */}
          <div className="px-6 py-3 border-b border-warm-100 flex items-center justify-between bg-white shrink-0">
             <span className="text-[10px] font-body text-warm-400 uppercase tracking-widest font-bold">Concierge Assistance</span>
             <button onClick={resetChat} className="flex items-center gap-1.5 text-warm-400 hover:text-brand-500 transition-colors text-[10px] uppercase tracking-widest font-bold cursor-pointer">
               <RotateCcw size={10} />
               Reset
             </button>
          </div>

          {/* ── Message Loop ── */}
          <div
            ref={messagesBoxRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto px-6 py-6 space-y-8 scroll-smooth"
            style={{ overscrollBehavior: 'contain' }}
            data-lenis-prevent
          >
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isStreaming && messages[messages.length - 1]?.content === '' && (
              <TypingIndicator />
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* ── Footer / Input ── */}
          <div className="p-6 bg-white border-t border-warm-100 relative shrink-0">
            {/* Scroll Assist */}
            <AnimatePresence>
              {showScrollBtn && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => scrollToBottom()}
                  className="absolute -top-12 right-6 w-9 h-9 bg-warm-950 text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
                >
                  <ChevronDown size={18} />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Quick Actions (Context Sensitive) */}
            {messages.length === 1 && (
              <div className="mb-6">
                <p className="text-[10px] font-body text-warm-400 uppercase tracking-widest font-bold mb-3">Recommended</p>
                <QuickActions onSelect={(msg) => sendMessage(msg)} />
              </div>
            )}

            <div className="relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                disabled={isStreaming}
                placeholder="Talk to our concierge..."
                className="w-full bg-warm-50 border-none rounded-2xl px-5 py-4 text-sm font-body text-warm-900 placeholder:text-warm-400 outline-none focus:ring-2 focus:ring-brand-500/20 transition-all resize-none leading-relaxed pr-14 shadow-inner"
                style={{ maxHeight: '140px', overflowY: 'auto' }}
                onInput={(e) => {
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 140) + 'px';
                }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => sendMessage()}
                disabled={!input.trim() || isStreaming}
                className="absolute right-3 bottom-3 w-10 h-10 bg-brand-500 hover:bg-brand-600 disabled:bg-warm-200 text-white rounded-xl flex items-center justify-center transition-all shadow-lg cursor-pointer"
              >
                <Send size={18} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
