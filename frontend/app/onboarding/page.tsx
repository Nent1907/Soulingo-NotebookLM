"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { uploadMedia } from '../../lib/api';

export default function Onboarding() {
  const [email, setEmail] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [dragActive, setDragActive] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !email) return;

    setLoading(true);
    try {
      const user = await uploadMedia(email, [file]);
      localStorage.setItem('user_id', user.id);
      router.push('/session');
    } catch (error) {
      console.error(error);
      alert('Video yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      {/* Back Button */}
      <Link
        href="/"
        className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors z-20"
      >
        <span className="text-xl">←</span>
        <span>Geri</span>
      </Link>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-lg">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${step >= s
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                  : 'bg-white/5 text-gray-500 border border-white/10'
                }`}>
                {step > s ? '✓' : s}
              </div>
              {s < 3 && (
                <div className={`w-16 h-0.5 ${step > s ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-white/10'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="glass-card p-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 mb-6">
              <span className="text-3xl">
                {step === 1 ? '👤' : step === 2 ? '🎥' : '✨'}
              </span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">
              {step === 1 && 'Hesap Oluştur'}
              {step === 2 && 'Videonuzu Yükleyin'}
              {step === 3 && 'Klonunuz Hazırlanıyor'}
            </h2>
            <p className="text-gray-400">
              {step === 1 && 'AI klonunuzu oluşturmak için başlayın'}
              {step === 2 && '2-3 dakikalık net bir konuşma videosu'}
              {step === 3 && 'Yapay zeka avatarınız oluşturuluyor...'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Email */}
            {step === 1 && (
              <>
                <div>
                  <label className="block text-sm text-gray-300 mb-3 font-medium">
                    E-posta Adresiniz
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@email.com"
                    className="cyber-input"
                    required
                  />
                </div>
                <button
                  type="button"
                  onClick={() => email && setStep(2)}
                  disabled={!email}
                  className="neon-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Devam Et →
                </button>
              </>
            )}

            {/* Step 2: Video Upload */}
            {step === 2 && (
              <>
                <div
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${dragActive
                      ? 'border-purple-500 bg-purple-500/10'
                      : file
                        ? 'border-green-500 bg-green-500/10'
                        : 'border-white/20 hover:border-white/40'
                    }`}
                >
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />

                  {file ? (
                    <div>
                      <div className="text-5xl mb-4">✅</div>
                      <p className="text-green-400 font-medium mb-2">{file.name}</p>
                      <p className="text-gray-500 text-sm">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="text-5xl mb-4">📹</div>
                      <p className="text-gray-300 font-medium mb-2">
                        Videonuzu sürükleyin veya tıklayın
                      </p>
                      <p className="text-gray-500 text-sm">
                        MP4, MOV, WebM • Max 500MB
                      </p>
                    </div>
                  )}
                </div>

                {/* Tips */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <span>💡</span> Video İpuçları
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-center gap-2">
                      <span className="text-purple-400">•</span>
                      Yüzünüz net görünmeli
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-purple-400">•</span>
                      İyi aydınlatılmış ortam
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-purple-400">•</span>
                      Doğal Türkçe konuşun
                    </li>
                  </ul>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 px-6 py-4 rounded-full border-2 border-white/20 text-white font-semibold hover:bg-white/10 transition-all"
                  >
                    ← Geri
                  </button>
                  <button
                    type="button"
                    onClick={() => file && setStep(3)}
                    disabled={!file}
                    className="flex-1 neon-button disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Devam Et →
                  </button>
                </div>
              </>
            )}

            {/* Step 3: Processing */}
            {step === 3 && (
              <>
                {loading ? (
                  <div className="text-center py-10">
                    <div className="cyber-spinner mx-auto mb-6" />
                    <p className="text-gray-300 mb-2">AI Klonunuz Oluşturuluyor</p>
                    <p className="text-gray-500 text-sm">Bu işlem birkaç dakika sürebilir...</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20">
                      <h4 className="font-semibold text-white mb-4">📋 Özet</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">E-posta:</span>
                          <span className="text-white">{email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Video:</span>
                          <span className="text-white">{file?.name}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="flex-1 px-6 py-4 rounded-full border-2 border-white/20 text-white font-semibold hover:bg-white/10 transition-all"
                      >
                        ← Geri
                      </button>
                      <button
                        type="submit"
                        className="flex-1 neon-button"
                      >
                        🚀 Klonu Oluştur
                      </button>
                    </div>
                  </>
                )}
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
