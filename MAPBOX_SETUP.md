# Mapbox Token Kurulum Rehberi

## Mapbox Token Ücretsiz mi?

**Evet!** Mapbox'ın ücretsiz tier'ı var ve bu proje için yeterli. 

### ⚠️ Kredi Kartı Hakkında Önemli Bilgi:

Mapbox kayıt sırasında kredi kartı bilgisi ister, **AMA:**
- ✅ **Ücretsiz tier limitlerini aşmadığınız sürece HİÇBİR ÜCRET ALINMAZ**
- ✅ Kredi kartı sadece **fraud prevention (dolandırıcılık önleme)** için
- ✅ Free tier limitlerini aşarsanız bile **otomatik olarak ücret alınmaz** - önce uyarı gelir
- ✅ İstediğiniz zaman hesabı iptal edebilirsiniz
- ✅ Bu proje için free tier limitleri **fazlasıyla yeterli**

### Ücretsiz Tier Özellikleri:
- **50,000 map loads/ay** (aylık harita yükleme)
- **200,000 geocoding requests/ay** (adres arama)
- **100,000 directions requests/ay** (yön bulma)
- Bu proje için yeterli miktarda!

### Güvenlik:
- Mapbox güvenilir bir şirket (milyonlarca kullanıcı var)
- Kredi kartı bilgileri güvenli şekilde saklanır
- İstediğiniz zaman kart bilgisini kaldırabilirsiniz

## Mapbox Token Nasıl Alınır?

### Adım 1: Mapbox Hesabı Oluştur
1. [https://account.mapbox.com/](https://account.mapbox.com/) adresine gidin
2. "Sign up" butonuna tıklayın
3. Email, şifre ve kullanıcı adı ile ücretsiz hesap oluşturun
4. Email doğrulaması yapın (gerekirse)

### Adım 2: Access Token Oluştur
1. Giriş yaptıktan sonra [https://account.mapbox.com/access-tokens/](https://account.mapbox.com/access-tokens/) sayfasına gidin
2. Sayfada zaten bir **Default Public Token** göreceksiniz
3. Bu token'ı kopyalayın (veya yeni bir token oluşturabilirsiniz)

### Adım 3: Token'ı Projeye Ekle
1. Proje klasöründe `.env.local` dosyası oluşturun (eğer yoksa)
2. Şu satırı ekleyin:

```env
NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ1IjoieW91cnVzZXJuYW1lIiwiYSI6ImN... (token'ınızın tamamı)
```

**Örnek:**
```env
NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ1Ijoiam9obmRvZSIsImEiOiJjazh6aXJ5Y2owMDAwM29wN2V0eG5uM2JzIn0.abc123def456
```

### Adım 4: Uygulamayı Yeniden Başlat
Token'ı ekledikten sonra development server'ı yeniden başlatın:

```bash
npm run dev
```

## Token Güvenliği

⚠️ **Önemli:**
- Token'ınızı **asla** GitHub'a commit etmeyin
- `.env.local` dosyası zaten `.gitignore`'da olmalı
- Public token'lar frontend'de kullanılabilir (güvenlidir)
- Eğer token'ınızı yanlışlıkla commit ettiyseniz, Mapbox dashboard'dan token'ı revoke edip yeni bir tane oluşturun

## Token Kontrolü

Token'ın doğru çalışıp çalışmadığını kontrol etmek için:
1. Uygulamayı çalıştırın: `npm run dev`
2. Tarayıcıda [http://localhost:3000](http://localhost:3000) açın
3. Harita görünüyorsa token çalışıyor demektir
4. Hata mesajı görüyorsanız token'ı kontrol edin

## Alternatif: Test Token (Geliştirme İçin)

Eğer sadece test etmek istiyorsanız, Mapbox'ın test token'ını kullanabilirsiniz, ancak production için kendi token'ınızı oluşturmanız önerilir.

## Alternatif Çözümler (Kredi Kartı İstemiyorsanız)

Eğer kredi kartı vermek istemiyorsanız, birkaç alternatif var:

### 1. Mapbox Test Token (Sınırlı)
- Bazı durumlarda test token'ları kredi kartı olmadan alınabilir
- Ancak production için önerilmez

### 2. OpenStreetMap + Leaflet (Tamamen Ücretsiz)
- Kredi kartı gerektirmez
- Açık kaynak ve tamamen ücretsiz
- Ancak Mapbox kadar gelişmiş değil

### 3. Google Maps (Ücretsiz Tier Var)
- Google Cloud hesabı ile ücretsiz tier mevcut
- Kredi kartı gerekebilir ama free tier geniş

**Öneri:** Mapbox'ın free tier'ı çok cömert ve güvenli. Kredi kartı sadece doğrulama için. Bu proje için free tier limitlerini aşmanız neredeyse imkansız.

## Sorun Giderme

### "Mapbox token is not configured" hatası
- `.env.local` dosyasının proje root'unda olduğundan emin olun
- Token'ın `NEXT_PUBLIC_MAPBOX_TOKEN=` ile başladığından emin olun
- Development server'ı yeniden başlatın

### Harita görünmüyor
- Browser console'u kontrol edin (F12)
- Token'ın geçerli olduğundan emin olun
- Mapbox hesabınızın aktif olduğundan emin olun

## Daha Fazla Bilgi

- [Mapbox Documentation](https://docs.mapbox.com/)
- [Mapbox Pricing](https://www.mapbox.com/pricing/) - Ücretsiz tier detayları
- [Mapbox Access Tokens Guide](https://docs.mapbox.com/help/getting-started/access-tokens/)
