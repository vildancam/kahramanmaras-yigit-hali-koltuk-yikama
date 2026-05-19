# Kahramanmaraş Yiğit Halı ve Koltuk Yıkama

Kahramanmaraş Yiğit Halı ve Koltuk Yıkama için hazırlanmış modern, kurumsal ve mobil uyumlu React + Vite web sitesi. Site; halı yıkama, koltuk yıkama, oto iç temizlik, oto koltuk yıkama, yorgan yıkama, baza yıkama, yatak temizliği ve stor perde yıkama hizmetlerini tanıtır.

## Kullanılan teknolojiler

- React
- Vite
- Tailwind CSS
- React Router
- Lucide React ikonları
- localStorage tabanlı başlangıç admin/veri yönetimi

## Kurulum

```bash
npm install
npm run dev
```

Vite geliştirme sunucusu varsayılan olarak `http://localhost:5173/` adresinde açılır.

## Admin panel

Admin paneli `/admin` rotasında çalışır.

Varsayılan giriş bilgileri:

- E-posta: `admin@admin.com`
- Şifre: `Admin.123`

Admin panel özellikleri:

- Dashboard istatistik kartları
- Hizmet ekleme, düzenleme, silme
- Galeri görseli ekleme ve silme
- İletişim formundan gelen mesajları listeleme ve silme
- Firma adı, telefon, WhatsApp, Instagram, adres, hakkımızda metni, ana sayfa başlığı ve açıklamasını düzenleme

## Logo ve asset klasörleri

- Ana logo: `src/assets/logo.png`
- Orijinal görseller: `src/assets/images/`
- Click sesi: `src/assets/sounds/click.mp3`
- Build sonrası click sesi çalışma yolu: `public/assets/sounds/click.mp3`
- Favicon: `public/favicon.png`

Logo header, footer, admin giriş ekranı, admin sol menüsü ve favicon alanlarında kullanılır.

## WhatsApp numarasını değiştirme

WhatsApp numarası iki şekilde değiştirilebilir:

1. Admin panelde `Site Ayarları > WhatsApp numarası` alanını güncelleyin.
2. Başlangıç varsayılanı için proje kökünde `.env` dosyası oluşturup aşağıdaki değişkeni ekleyin:

```bash
VITE_WHATSAPP_NUMBER=905423600489
```

Numara ülke koduyla ve boşluksuz yazılmalıdır.

## Site ayarlarını düzenleme

Site ayarları admin paneldeki `Site Ayarları` ekranından düzenlenir. Veriler başlangıç için tarayıcı localStorage alanında saklanır. Bu yapı daha sonra API veya veritabanı bağlantısına kolayca taşınabilir.

## GitHub'a yükleme

GitHub CLI kullanılabiliyorsa:

```bash
gh auth status
gh repo create vildancam/kahramanmaras-yigit-hali-koltuk-yikama --public --source=. --remote=origin --push
```

GitHub CLI yoksa repository manuel olarak şu adresten oluşturulabilir:

https://github.com/new

Repository adı:

```text
kahramanmaras-yigit-hali-koltuk-yikama
```

Manuel oluşturma sonrası proje yükleme komutları:

```bash
git init
git add .
git commit -m "Initial commit - Kahramanmaraş Yiğit Halı ve Koltuk Yıkama web sitesi"
git branch -M main
git remote add origin https://github.com/vildancam/kahramanmaras-yigit-hali-koltuk-yikama.git
git push -u origin main
```

## Build

```bash
npm run build
```

Üretim çıktısı `dist/` klasörüne alınır.
