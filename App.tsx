
import React, { useState, useRef, useEffect } from 'react';
import { Message } from './types';
import { executeAICommand, AIResponse } from './services/apiRouter';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [file, setFile] = useState<{ data: string; mimeType: string; preview: string } | null>(null);
  const [swarmStats, setSwarmStats] = useState({ latency: '12ms', reliability: '99.9%' });

  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFile({
          data: (reader.result as string).split(',')[1],
          mimeType: f.type,
          preview: reader.result as string
        });
      };
      reader.readAsDataURL(f);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !file) || isLoading) return;

    const userMsg: Message = { role: 'user', content: input || "[Binary Data Injected]", timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    const currentFile = file;
    setInput('');
    setFile(null);
    setIsLoading(true);

    const history = messages.slice(-10).map(m => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));

    const result: AIResponse = await executeAICommand(currentInput, history, currentFile || undefined);
    
    setMessages(prev => [...prev, {
      role: 'model',
      content: result.text,
      timestamp: new Date(),
      mode: result.model as any
    }]);

    setIsLoading(false);
  };

  return (
    <div className="flex h-screen w-full bg-[#030303] text-[#e0e0e0] font-['JetBrains_Mono'] overflow-hidden">
      {/* Sidebar: Command Center */}
      <aside className="w-80 border-r border-[#1a1a1a] bg-[#070707] flex flex-col">
        <div className="p-8 border-b border-[#1a1a1a] bg-gradient-to-b from-blue-500/5 to-transparent">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-4 h-4 bg-blue-600 rounded shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>
            <h1 className="text-2xl font-black italic tracking-tighter text-white">LCP<span className="text-blue-500">v3</span></h1>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Global Agent System</p>
          <p className="text-[9px] text-blue-500/50 mt-1">ROOT@160.191.51.55</p>
        </div>

        <div className="flex-1 p-6 space-y-8 overflow-y-auto">
          {/* Swarm Intelligence Console */}
          <section>
            <h2 className="text-[10px] text-gray-600 font-black uppercase mb-4 border-b border-[#1a1a1a] pb-1">Swarm Console</h2>
            <div className="space-y-3">
              {[
                { label: 'G3-PRO-MAX', status: 'Optimal', color: 'text-green-500' },
                { label: 'LOCAL-QWEN', status: 'Standby', color: 'text-blue-500' },
                { label: 'SEARCH-NODE', status: 'Active', color: 'text-purple-500' }
              ].map(n => (
                <div key={n.label} className="flex items-center justify-between bg-white/5 p-2 rounded border border-white/5">
                  <span className="text-[10px] font-bold text-gray-400">{n.label}</span>
                  <span className={`text-[9px] font-mono ${n.color}`}>{n.status}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Probability Engine Display */}
          <section className="p-4 bg-blue-600/5 border border-blue-500/10 rounded-xl">
             <h3 className="text-[10px] text-blue-400 font-bold mb-3">QUANTUM PROBABILITY</h3>
             <div className="flex items-end space-x-1 h-12">
                {[40, 70, 45, 90, 65, 85, 30].map((h, i) => (
                  <div key={i} className="flex-1 bg-blue-500/20 rounded-t-sm relative group">
                    <div className="absolute bottom-0 w-full bg-blue-500 transition-all duration-1000" style={{ height: `${h}%` }}></div>
                  </div>
                ))}
             </div>
             <p className="text-[8px] text-center mt-2 text-gray-600 uppercase">Trend Analysis Index</p>
          </section>
        </div>

        <div className="p-6 border-t border-[#1a1a1a] bg-black">
          <div className="flex items-center justify-between text-[10px] font-mono mb-4 text-gray-500">
            <span>PING: {swarmStats.latency}</span>
            <span>SECURE: AES-256</span>
          </div>
          <button className="w-full py-2 bg-red-600/10 border border-red-600/20 text-red-500 text-[10px] font-bold rounded hover:bg-red-600/20 transition-all uppercase tracking-widest">
            Destroy Context
          </button>
        </div>
      </aside>

      {/* Main Tactical Display */}
      <main className="flex-1 flex flex-col bg-[#030303] relative">
        {/* Header: OS Info */}
        <header className="h-16 border-b border-[#1a1a1a] flex items-center justify-between px-10 bg-black/50 backdrop-blur-xl z-20">
          <div className="flex items-center space-x-6">
            <span className="text-[11px] font-black text-white/40 italic">LCP_OS_V3.5</span>
            <div className="h-4 w-[1px] bg-white/10"></div>
            <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] text-green-500 font-bold uppercase tracking-tighter">System Nominal</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             <span className="text-[10px] font-mono text-gray-500">8 CPU | 16GB RAM | 160.191.51.55</span>
          </div>
        </header>

        {/* Message Swarm Container */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-12 space-y-12 selection:bg-blue-500/50">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center space-y-6 opacity-10 pointer-events-none">
              <div className="text-[150px] font-black tracking-tighter text-white">AGENT X</div>
              <p className="text-xl tracking-[1.5em] font-light">GLOBAL DOMINATION PROTOCOL</p>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
              <div className={`max-w-[80%] group`}>
                <div className={`flex items-center space-x-2 mb-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <span className="text-[10px] font-black uppercase text-gray-600 tracking-widest">
                      {msg.role === 'user' ? 'Operator' : 'Agent_X'}
                   </span>
                   <span className="text-[9px] text-gray-800 font-mono">{msg.timestamp.toLocaleTimeString()}</span>
                </div>
                <div className={`p-8 rounded-3xl relative overflow-hidden ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white shadow-[0_15px_40px_rgba(37,99,235,0.25)]' 
                    : 'bg-[#0a0a0a] border border-[#1a1a1a] text-gray-100 shadow-2xl'
                }`}>
                  {/* Decorative Scanline for Model messages */}
                  {msg.role === 'model' && <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-white/[0.02] to-transparent bg-[length:100%_4px] animate-pulse"></div>}
                  
                  <div className="relative z-10 whitespace-pre-wrap leading-[1.8] text-[15px] font-medium tracking-tight">
                    {msg.content}
                  </div>

                  {/* Model Consensus Bar if available */}
                  {msg.role === 'model' && (
                    <div className="mt-6 pt-6 border-t border-white/5 flex items-center space-x-4 opacity-40">
                       <span className="text-[9px] font-bold text-blue-500 uppercase">Engine: {msg.mode || 'LCP_CORE'}</span>
                       <div className="h-3 w-[1px] bg-white/10"></div>
                       <span className="text-[9px] text-gray-500 font-mono">HASH: {Math.random().toString(16).slice(2, 10).toUpperCase()}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
               <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 rounded-3xl flex items-center space-x-6">
                  <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Processing Swarm Data</span>
                    <span className="text-[9px] text-gray-600 font-mono italic">Grounding Search: ACTIVE...</span>
                  </div>
               </div>
            </div>
