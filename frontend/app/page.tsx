import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl float-animation" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl float-animation" style={{ animationDelay: '-2s' }} />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl float-animation" style={{ animationDelay: '-4s' }} />
      </div>

      {/* Floating Particles */}
      <div className="particles-bg">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Logo/Icon */}
        <div className="mb-8 float-animation">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 p-1">
            <div className="w-full h-full rounded-3xl bg-black/40 backdrop-blur flex items-center justify-center">
              <span className="text-5xl">🎭</span>
            </div>
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-gray-300">Yapay Zeka Destekli Dil Öğrenimi</span>
        </div>

        {/* Title */}
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
          <span className="gradient-text">Lingua</span>
          <span className="text-white">Clone</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-400 mb-4 leading-relaxed">
          Kendi <span className="text-purple-400 font-semibold">dijital ikizinizle</span> İngilizce öğrenin
        </p>
        <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
          Yüz ve ses klonlama teknolojisiyle size özel AI öğretmen.
          NotebookLM entegrasyonu ile kişiselleştirilmiş öğrenme deneyimi.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/onboarding" className="neon-button">
            🚀 Başla
          </Link>
          <Link
            href="#features"
            className="px-8 py-4 rounded-full border-2 border-white/20 text-white font-semibold hover:bg-white/10 transition-all hover:border-white/40"
          >
            Nasıl Çalışır?
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-24">
          <div className="glass-card p-8 text-left hover:scale-105 transition-transform cursor-default">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6">
              <span className="text-2xl">🎭</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Avatar Klonlama</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              2-3 dakikalık videonuzla yüz ve sesinizin mükemmel kopyasını oluşturun
            </p>
          </div>

          <div className="glass-card p-8 text-left hover:scale-105 transition-transform cursor-default">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6">
              <span className="text-2xl">🧠</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Akıllı Öğrenme</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              NotebookLM ile kendi dökümanlarınızdan öğrenin, sorularınıza anında cevap alın
            </p>
          </div>

          <div className="glass-card p-8 text-left hover:scale-105 transition-transform cursor-default">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-6">
              <span className="text-2xl">💬</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Canlı Sohbet</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Gerçek zamanlı video görüşmesiyle doğal konuşma pratiği yapın
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-gray-600 text-sm">
        © 2024 LinguaClone • Yapay Zeka ile Dil Öğrenimi
      </footer>
    </main>
  );
}
