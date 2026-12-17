# Nova — Giriş Sayfası

Neobrutalist tarzda, tek sayfalık hesap giriş deneyimi. Harici JavaScript kütüphanesi yoktur; yalnızca Google Fonts CDN'i kullanılır.

## Özellikler

- Giriş / Kayıt / Şifremi Unuttum / OTP doğrulama (demo kod: `123456`)
- Canlı şifre gücü ölçer ve koşul listesi
- Caps Lock uyarısı, şifre göster-gizle (ikon değişimli)
- Yanlış kod denemesinde 3 deneme hakkı, ardından 30 saniyelik kilit
- Beni hatırla: e-posta `localStorage`'da saklanır ve sonraki girişte doldurulur
- Demo doldurma butonu ile tek tıkla test girişi
- Kayan şerit, sticker'lar, damga başarı animasyonu, toast bildirimleri
- Açık / koyu tema (tercih hatırlanır)
- Klavye ile tam kullanılabilirlik, `prefers-reduced-motion` desteği

## Yapı

```
index.html            İşaretleme + SVG ikon sprite'ı
css/
  tokens.css          Tema değişkenleri, sıfırlama, genel stiller
  layout.css          Marquee, kart, sekmeler, toast, başarı görünümü
  components.css      Form alanları, butonlar, şifre gücü, OTP
js/
  util.js             DOM yardımcıları, tema yönetimi
  toast.js            Bildirim sistemi
  fields.js           Alan üretici, göz ve Caps Lock bağlama
  validate.js         E-posta, şifre gücü, doğrulama
  views.js            Görünüm yönetimi (giriş/kayıt/unuttum/OTP)
  forms.js            Form kuralları ve gönderim akışları
  otp.js              OTP girişleri, kilit, tekrar gönderme
  app.js              Başlatma ve global bağlama
```

## Çalıştırma

Dosyaları bir web sunucusundan sunun ya da `index.html` dosyasını doğrudan tarayıcıda açın. Tüm mantık tarayıcıda çalışır; `localStorage` kullanılır.
