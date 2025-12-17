<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/FastAPI-0.104-009688?style=for-the-badge&logo=fastapi" />
  <img src="https://img.shields.io/badge/AI_Powered-🤖-purple?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" />
</p>

# 🎭 LinguaClone AI

> **Kendi dijital ikizinizle dil öğrenin!** Yapay zeka destekli, kişiselleştirilmiş dil eğitim platformu.

---

## ✨ Nedir Bu?

LinguaClone, **yüz ve ses klonlama** teknolojisini kullanarak size özel bir AI öğretmen oluşturur. Kendinizle konuşarak İngilizce öğrenin! NotebookLM entegrasyonu sayesinde kendi dökümanlarınızdan öğrenin.

### 🎯 Temel Özellikler

| Özellik | Açıklama |
|---------|----------|
| 🎭 **Avatar Klonlama** | Yüz ve sesinizin AI kopyası |
| 🧠 **Akıllı Öğrenme** | NotebookLM ile kişisel bilgi tabanı |
| 🎤 **Gerçek Zamanlı Sohbet** | WebRTC tabanlı canlı görüşme |
| 📊 **İlerleme Takibi** | Öğrenme metriklerinizi izleyin |

---

## 🛠️ Teknoloji Yığını

```
┌─────────────────────────────────────────────────────────┐
│                    🌐 FRONTEND                          │
│  Next.js 15 • React 18 • TailwindCSS • TypeScript      │
├─────────────────────────────────────────────────────────┤
│                    ⚡ BACKEND                           │
│  FastAPI • PostgreSQL • SQLAlchemy • Pydantic          │
├─────────────────────────────────────────────────────────┤
│                    🤖 AI SERVICES                       │
│  Navtalk • NotebookLM • Whisper • ElevenLabs           │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Hızlı Başlangıç

### Gereksinimler
- Python 3.10+
- Node.js 18+
- PostgreSQL

### 1️⃣ Backend Kurulumu
```bash
# Dizine git
cd backend

# Sanal ortam oluştur
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Bağımlılıkları yükle
pip install -r requirements.txt

# Sunucuyu başlat
uvicorn app.main:app --reload --port 8000
```

### 2️⃣ Frontend Kurulumu
```bash
# Dizine git
cd frontend

# Paketleri yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

### 3️⃣ Tarayıcıda Aç
```
🌍 Frontend: http://localhost:3000
📡 API Docs: http://localhost:8000/docs
```

---

## 🔐 Ortam Değişkenleri

`.env` dosyası oluşturun:

```env
# 🤖 AI Servisleri
NAVTALK_API_KEY=nt_xxxxxxxxxxxxx
NOTEBOOKLM_API_KEY=nlm_xxxxxxxxxxxxx
OPENAI_API_KEY=sk-xxxxxxxxxxxxx
ELEVENLABS_API_KEY=el_xxxxxxxxxxxxx

# 🗄️ Veritabanı
DATABASE_URL=postgresql://user:pass@localhost/linguaclone

# 🔒 Güvenlik
SECRET_KEY=super-secret-key-change-this
```

---

## 📁 Proje Yapısı

```
linguaclone/
│
├── 🔧 backend/
│   ├── app/
│   │   ├── api/          → REST Endpoints
│   │   ├── core/         → Konfigürasyon
│   │   ├── models/       → Veritabanı Şemaları
│   │   ├── services/     → AI Entegrasyonları
│   │   │   ├── navtalk.py
│   │   │   └── notebooklm.py
│   │   ├── schemas.py    → Pydantic Modelleri
│   │   └── main.py       → Uygulama Giriş Noktası
│   └── requirements.txt
│
├── 🎨 frontend/
│   ├── app/
│   │   ├── page.tsx      → Ana Sayfa
│   │   ├── onboarding/   → Kayıt Akışı
│   │   └── session/      → Canlı Oturum
│   ├── lib/
│   │   └── api.ts        → API İstemcisi
│   └── package.json
│
└── 📖 README.md
```

---

## 🎮 Kullanım Akışı

```mermaid
graph LR
    A[🏠 Ana Sayfa] --> B[📝 Kayıt]
    B --> C[🎥 Video Yükle]
    C --> D[🤖 AI Clone Oluştur]
    D --> E[💬 Sohbet Başlat]
    E --> F[📈 İlerleme Takibi]
```

1. **Kayıt Ol** - Email ile hesap oluştur
2. **Video Yükle** - 2-3 dakikalık konuşma videosu
3. **Clone Oluştur** - AI avatarınız hazırlanır
4. **Öğrenmeye Başla** - Kendinizle İngilizce pratik yap!

---

## 🤝 Katkıda Bulunun

Pull request'lerinizi bekliyoruz! Büyük değişiklikler için önce bir issue açın.

```bash
# Fork'layın & Clone'layın
git clone https://github.com/YOUR_USERNAME/linguaclone.git

# Branch oluşturun
git checkout -b feature/amazing-feature

# Commit & Push
git commit -m "✨ Add amazing feature"
git push origin feature/amazing-feature
```

---

## 📜 Lisans

MIT License - Detaylar için [LICENSE](LICENSE) dosyasına bakın.

---

<p align="center">
  <b>⭐ Beğendiyseniz yıldız vermeyi unutmayın!</b>
  <br><br>
  Made with ❤️ by LinguaClone Team
</p>
