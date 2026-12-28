# Dilimin Ucunda: mağaza metinleri

**Uygulama adı:** Dilimin Ucunda

**Kısa açıklama (en çok 80 karakter):** Şarkının adını gör, nakaratını herkesten önce söyle! Tek telefonla parti oyunu.

**Uzun açıklama:**

Şarkıyı biliyorsun ama nakarat bir türlü gelmiyor mu? Telefonu ortaya koy, kart açılsın, ilk hatırlayan butonuna bassın ve söylesin.

- 2-6 kişilik kart kapma ve 60 saniyelik hızlı tur
- 90'lar, 2000'ler ve tek kelime desteleri
- İpucu butonu
- 2 kart sayılan ve liderden kart çalan sürpriz kartlar
- Hesap ve reklam yok

Oyunda şarkı kaydı ve şarkı sözü bulunmaz. Oyunun sanatçılarla ve plak şirketleriyle bir bağlantısı yoktur.

## Formlara verilecek cevaplar

- Veri toplanıyor mu? Hayır
- Reklam var mı? Hayır
- Uygulama içi satın alma var mı? Hayır
- Giriş gerekiyor mu? Hayır
- Gizlilik politikası: `magaza/gizlilik.md` dosyasının GitHub adresi
- Kategori: Oyun > Müzik ya da Kelime
- Yayından önce: şarkı ve sanatçı listesini kontrol et, sanatçı adlarının kullanımını bir hukukçuya sor

## Hâlâ gerekenler

- Gizlilik metnindeki e-posta adresini doldurmak
- Telefondan alınmış en az 2 ekran görüntüsü
- Google Play için 1024x500 tanıtım görseli
- İmza anahtarı (aşağıda)

## İmza anahtarı

Mağaza dosyasını (AAB) imzalamak için bir kez anahtar üretilir. Anahtarı ve parolayı depoya koyma, kimseyle paylaşma, yedekle.

```bash
keytool -genkeypair -v -keystore yukleme.jks -alias yukleme -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 yukleme.jks   # Mac'te: base64 -i yukleme.jks
```

GitHub'da **Settings > Secrets and variables > Actions** altına üç gizli değer ekle: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` (`yukleme`). Sonraki derlemede imzalı AAB dosyası da üretilir.
