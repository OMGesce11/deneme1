# Nova — Giriş Sayfası

Neobrutalist tarzda, çok dilli hesap giriş deneyimi. Harici JavaScript kütüphanesi yoktur; yalnızca Google Fonts CDN'i kullanılır.

## Özellikler

- Giriş / Kayıt / Şifremi Unuttum / OTP doğrulama (demo kod: `123456`)
- **TR / EN dil desteği** — tüm metin, hata mesajı ve aria etiketleri anında çevrilir
- Canlı şifre gücü ölçer ve koşul listesi
- **Şifre üreteci** — kriptografik rastgelelikle güçlü şifre üretir ve panoya kopyalar
- Caps Lock uyarısı, şifre göster-gizle (ikon değişimli)
- Yanlış kod denemesinde 3 deneme hakkı, ardından 30 saniyelik kilit
- Beni hatırla: e-posta `localStorage`'da saklanır ve sonraki girişte doldurulur
- Demo doldurma butonu ile tek tıkla test girişi
- **Brutalist konfeti** — giriş ve doğrulama başarısında ekranı saran animasyon
- **Koşullar modalı** — kullanıcı sözleşmesi ve gizlilik metni (Esc ile kapanır)
- Açık / koyu tema (tercih hatırlanır)
- Klavye ile tam kullanılabilirlik, `prefers-reduced-motion` desteği

## Yapı

```
index.html            İşaretleme + SVG ikon sprite'ı
css/
  tokens.css          Tema değişkenleri, sıfırlama, genel stiller
  layout.css          Marquee, kart, sekmeler, toast, başarı görünümü, dil düğmesi
  components.css      Form alanları, butonlar, şifre gücü, OTP, modal
js/
  util.js             DOM yardımcıları, tema yönetimi
  i18n.js             TR/EN sözlük, çeviri ve dil değişimi
  toast.js            Bildirim sistemi
  fields.js           Alan üretici, göz ve Caps Lock bağlama
  password.js         Kriptografik şifre üreteci ve panoya kopyalama
  validate.js         E-posta, şifre gücü, doğrulama motoru
  views.js            Görünüm yönetimi (giriş/kayıt/unuttum/OTP)
  confetti.js         Brutalist konfeti animasyonu
  forms.js            Form kuralları ve gönderim akışları
  otp.js              OTP girişleri, kilit, tekrar gönderme
  terms.js            Koşullar modalı
  app.js              Başlatma ve global bağlama
```

## Çalıştırma

Dosyaları bir web sunucusundan sunun ya da `index.html` dosyasını doğrudan tarayıcıda açın. Tüm mantık tarayıcıda çalışır; `localStorage` kullanılır.
