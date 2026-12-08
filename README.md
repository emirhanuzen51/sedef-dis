# Sedef Ağız ve Diş Sağlığı Merkezi — Estetik Gülüş ve İmplant

RealWeb vitrinindeki **Diş Kliniği 02 (Modern Minimal)** tasarım taslağı. Antalya Konyaaltı'nda, sağlık turizmine de hizmet veren kurgusal bir estetik diş kliniği için hazırlanmıştır.

Next.js 16 · React 19 · Tailwind CSS 4 · Framer Motion · Lenis

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # canlı sürüm
```

## Tasarım dili
- **Renkler:** inci `#F8F8FB`, menekşe `#5B4CF0`, lavanta `#EEEBFF`, nane `#DCF5EA`, pembe `#FFE5EA`
- **Yazı tipleri:** Bricolage Grotesque (başlıklar), Figtree (metin)
- **Atmosfer:** yumuşak aurora degrade, cam efektli kartlar, menekşe-pembe degrade vurgu

## Öne çıkanlar
- **Gülüş Tasarım Stüdyosu:**
  - Tamamen SVG ile çizilen temsili gülüş.
  - Seçilebilenler: renk tonu (A3, A2, A1, BL), diş formu (oval, yumuşak kare, kare) ve dizilim (mevcut, hizalı).
  - Önce/sonra kaydırıcısı ilk görünüşte kendiliğinden gezinir.
  - Seçimlere göre konuşulabilecek tedaviler önerilir.
  - Gerçek hasta fotoğrafı kullanılmaz.
- **Uluslararası hastalar:**
  - Türkçe, İngilizce, Almanca ve Rusça sekmeli içerik.
  - Online ön değerlendirme için 5 açılı, etkileşimli fotoğraf rehberi.
- **Hızlı randevu paneli:** yüzen düğmeden açılır. Tedavi, dil ve zaman seçilir; mesaj WhatsApp'a hazır gelir. Tedavi sayfalarındaki ve stüdyodaki düğmeler paneli ilgili tedavi seçili olarak açar.
- **Tedavi sayfaları (6):** gülüş tasarımı, porselen lamina, implant, zirkonyum, şeffaf plak ve beyazlatma. Her sayfada süre ve seans bilgisi, süreç, kimler için uygun olduğu, sonrası bakım ve SSS (FAQPage yapılandırılmış verisi) bulunur.
- **Diğer bölümler:** süreç zaman çizgisi, teknoloji, hekimler, SSS, randevu formu (dil ve zaman tercihli), KVKK, özel 404, otomatik OG görseli.

## Yayından önce
- `src/lib/site.ts` ve `src/lib/content.ts`: klinik adı, hekimler ve iletişim bilgileri **kurgusaldır**.
- `src/lib/treatments.ts`: süreler genel aralıklardır; klinik hekimleri tarafından gözden geçirilmelidir.
- **Sağlık hizmetlerinde tanıtım kuralları:** fiyat, garanti, "en iyi" gibi üstünlük ifadeleri ve gerçek hasta önce/sonra görselleri kullanılmamalıdır. Site bu ilkeyle tasarlanmıştır.

Fotoğraflar Unsplash lisanslıdır. Gülüş fotoğrafı ve simülatör temsilidir.
