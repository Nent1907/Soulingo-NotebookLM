"use client";
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { startSession, queryKnowledge } from '../../lib/api';

export default function SessionPage() {
  const [session, setSession] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initSession = async () => {
      const userId = localStorage.getItem('user_id');
      if (!userId) return;

      setIsConnecting(true);
      try {
        const data = await startSession(userId);
        setSession(data);
      } catch (error) {
        console.error("Failed to start session", error);
      } finally {
        setIsConnecting(false);
      }
    };

    initSession();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleMicClick = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(async () => {
        const userId = localStorage.getItem('user_id');
        const question = "What is the difference between make and do?";

        setMessages(prev => [...prev, { role: 'user', text: question }]);

        if (userId) {
          const response = await queryKnowledge(userId, question);
          setMessages(prev => [...prev, { role: 'ai', text: response.answer }]);
        }
        setIsRecording(false);
      }, 2000);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userId = localStorage.getItem('user_id');
    setMessages(prev => [...prev, { role: 'user', text: inputMessage }]);
    setInputMessage('');

    if (userId) {
      const response = await queryKnowledge(userId, inputMessage);
      setMessages(prev => [...prev, { role: 'ai', text: response.answer }]);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 bg-black/40 backdrop-blur-xl border-r border-white/10 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-lg">🎭</span>
            </div>
            <span className="font-bold text-white text-lg">LinguaClone</span>
          </Link>
        </div>

        {/* Session Info */}
        {session && (
          <div className="p-4 mx-4 mt-4 rounded-xl bg-white/5 border border-white/10">
            <div className="status-live text-sm text-green-400 mb-3">
              Canlı Oturum
            </div>
            <p className="text-gray-500 text-xs">
              ID: {session.session_id?.slice(0, 8)}...
            </p>
          </div>
        )}

        {/* Quick Actions */}
        <div className="p-4">
          <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3 px-2">Hızlı Sorular</h3>
          <div className="space-y-2">
            {[
              "Make ve do farkı nedir?",
              "Present perfect nasıl kullanılır?",
              "Günlük konuşma kalıpları",
            ].map((q, i) => (
              <button
                key={i}
                onClick={() => setInputMessage(q)}
                className="w-full text-left px-4 py-3 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* User */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg">
              👤
            </div>
            <div>
              <p className="text-white text-sm font-medium">Kullanıcı</p>
              <p className="text-gray-500 text-xs">Aktif oturum</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Video Section */}
        <div className="flex-1 relative flex items-center justify-center p-8">
          {/* Background Glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-3xl" />
          </div>

          {isConnecting ? (
            <div className="relative z-10 text-center">
              <div className="cyber-spinner mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-white mb-2">Bağlanıyor...</h3>
              <p className="text-gray-400">Navtalk AI ile oturum başlatılıyor</p>
            </div>
          ) : session ? (
            <div className="relative z-10 text-center">
              <div className="video-container w-[700px] h-[450px] mb-6">
                <iframe
                  ref={iframeRef}
                  src={`${session.room_url}?t=${session.token}`}
                  allow="camera; microphone; fullscreen; display-capture; autoplay"
                  className="w-full h-full"
                  style={{ border: 'none' }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={handleMicClick}
                  className={`mic-button ${isRecording ? 'recording' : 'idle'}`}
                >
                  {isRecording ? '🔴' : '🎤'}
                </button>

                <button className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-xl border border-white/10">
                  🎥
                </button>

                <button className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-xl border border-white/10">
                  ⚙️
                </button>

                <button className="w-14 h-14 rounded-full bg-red-500/20 hover:bg-red-500/40 transition-all flex items-center justify-center text-xl border border-red-500/30 text-red-400">
                  📞
                </button>
              </div>

              {isRecording && (
                <div className="mt-6 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-red-500/20 border border-red-500/30">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-red-400 font-medium">Dinleniyor...</span>
                </div>
              )}
            </div>
          ) : (
            <div className="relative z-10 glass-card p-12 text-center max-w-md">
              <div className="text-6xl mb-6">😕</div>
              <h3 className="text-2xl font-bold text-white mb-3">Oturum Bulunamadı</h3>
              <p className="text-gray-400 mb-6">
                Önce kayıt işlemini tamamlamanız gerekiyor
              </p>
              <Link href="/onboarding" className="neon-button inline-block">
                Kayıt Ol
              </Link>
            </div>
          )}
        </div>

        {/* Chat Section */}
        <div className="h-96 bg-black/40 backdrop-blur-xl border-t border-white/10 flex flex-col">
          {/* Chat Header */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                💬
              </div>
              <h3 className="font-semibold text-white">Sohbet</h3>
            </div>
            <span className="text-xs text-gray-500">{messages.length} mesaj</span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-3">💭</div>
                <p className="text-gray-500">Henüz mesaj yok</p>
                <p className="text-gray-600 text-sm">Mikrofona tıklayın veya yazın</p>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] px-5 py-3 ${msg.role === 'user' ? 'message-user' : 'message-ai'
                    }`}>
                    <p className="text-white text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Mesajınızı yazın..."
                className="cyber-input flex-1"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition-all"
              >
                Gönder
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
