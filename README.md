# Dilimin Ucunda

Tek telefonla, arkadaş grubunda oynanan Türkçe şarkı kartı oyunu. Kartta bir şarkının adı çıkar, nakaratı ilk hatırlayan butonuna basıp söyler.

Canlı sürüm: https://claude.ai/artifact/EtedyFAems94wjYwiEane2

## Çalıştırma

Oyunun tamamı `index.html` dosyasında, Rubik yazı tipi `fonts/`, logo `img/` klasöründe. Dışarıdan hiçbir şey yüklenmez. Şarkılar ayrı dosyada olduğu için sayfa bir sunucudan açılmalı: klasörde `npx serve` çalıştırmak yeter.

GitHub Pages ya da başka bir statik sunucuda olduğu gibi yayınlanabilir.

## Oyun kuralları

### Kart kapma (2-6 kişi)

1. Kart hemen açılır.
2. Nakaratı bilen kendi renkli butonuna basar ve söylemeye başlar.
3. Süre (5, 10 veya 15 sn) dolunca grup "Sayılır" ya da "Sayılmaz" der.
4. Takılan ya da sayılmayan oyuncu o kartta bir daha basamaz, diğerleri devam eder.
5. Kart kazanılınca 10 saniye boyunca nakarat hep beraber söylenir.
6. Hedef kart sayısına (5, 7, 10, 15) ilk ulaşan kazanır.

Sürpriz kartlar (kapatılabilir, ilk kartta çıkmaz):

| Kart | Olasılık | Etki |
|---|---|---|
| Altın | %15 | 2 kart sayılır |
| Kapkaç | %12 | Kazanan, en çok kartı olan rakipten 1 kart daha alır |

### Hızlı tur (1-6 kişi)

Herkes sırayla 60 saniye oynar. "Söyledim" puan verir, "Pas" kartı geçer. En çok söyleyen kazanır.

### Desteler

90'lar (115 şarkı), 2000'ler (155 şarkı), ikisi karışık ve tek kelime (198 kelime). Tek kelime destesinde, içinde o kelime geçen bir şarkı söylenir.

## Kodun yapısı

Saf HTML, CSS ve JavaScript. Kütüphane yok. Betik `index.html` dosyasının sonundadır.

| Parça | Görevi |
|---|---|
| `sarkilar.json` | Şarkı ve kelime listesi, açılışta `yukle()` ile `DECK` içine okunur |
| `S` | Oyunun bütün durumu |
| `draw()` | Desteden kart çeker, görülen kartları tekrar etmez |
| `render()` | `S.scr` değerine göre ekranı çizer |
| `A` | Butonların yaptığı işler (`data-a` ile eşleşir) |
| `note()`, `snd` | Efekt sesleri (Web Audio) |
| `ac()` | Google ve YouTube aramasını uygulama içi pencerede açar, süreyi durdurur |

### Ekran akışı (`S.scr`)

- Kart kapma: `home → buzz → sing → judge → cal → res`, hedefe ulaşılınca `end`
- Hızlı tur: `home → pass → fast → fres`, son oyuncudan sonra `end`

### Kayıt

Oyuncu adları, ayarlar ve görülen kartlar `localStorage` içinde `dilimin-ucunda.v1` anahtarıyla tutulur. Yarım kalan oyun `dilimin-ucunda.v1.oyun` anahtarında durur: uygulama kapanırsa 12 saat içinde kaldığı yerden devam eder. Arka plana geçince süre durur. `window.claude` satırları yalnızca Claude üzerindeki canlı sürüm içindir, başka yerde etkisizdir.

## Şarkı ekleme

Şarkılar ve kelimeler `sarkilar.json` dosyasında. Her şarkı bir satır:

```json
{"ad":"Şarkı adı","sanatci":"Sanatçı","donem":2000,"satirlar":["Birinci satır","İkinci satır"]}
```

- `donem` 90 ya da 2000 olur.
- `satirlar` kartta şarkı adının altında görünür, en çok iki satır. Boşsa kartta yalnızca şarkı adı yazar. Şu anki cümleler bu oyun için özgün yazıldı, sözlerden alıntı değil. Şarkı sözü eklenecekse önce kullanım izni gerekir.
- `sanatci` ekranda görünmez, yalnızca "Sözlerine bak" ve "Şarkıyı dinle" aramalarında kullanılır.

## Bilinen eksikler

- Şarkı listesi, dönemler ve sanatçı bilgileri tek tek doğrulanmadı.
- Oyun gerçek şarkıyı çalmaz. "Şarkıyı dinle" YouTube, "Sözlerine bak" Google araması açar.
- Tek telefonla oynanır, telefonlar arası bağlantı yok.

## Geliştirme fikirleri

- Her kartın altına, şarkının konusunu özgün cümlelerle anlatan iki cümle
- 80'ler, 2010'lar, rock ve arabesk desteleri
- Oyuncuların kendi şarkılarını eklemesi
- Herkesin kendi telefonundan katılması

## Telif

Şarkı sözleri ve kayıtları telifli olduğu için projede yer almaz. Eklemeden önce hak sahiplerinden ya da lisanslı bir servisten izin almak gerekir.

## iPhone (TestFlight)

Oyun Capacitor ile iOS uygulamasına sarılı (`ios/`, paket kimliği `com.mfurkaneraslan.diliminucunda`). Yapı Sendele ile aynı. Mac gerekmez: derleme GitHub Actions'ın macOS makinesinde yapılır.

- Çalıştırma: GitHub > Actions > **iOS TestFlight** > Run workflow.
- Gereken repo secret'ları (Settings > Secrets and variables > Actions): `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (.p8 dosyasının tüm metni). `APPLE_TEAM_ID` isteğe bağlı. Anahtarın rolü **Admin** olmalı.
- Secret'lar yoksa iş yine derler ama yüklemez.
- İlk yüklemeden önce App Store Connect'te bu paket kimliğiyle uygulama kaydı açılmalı.
- Oyunu değiştirince yalnızca kökteki `index.html` güncellenir; iOS kopyası derleme sırasında üretilir.
- Yerelde `npx cap` için Node 24 gerekir.

## Android

`.github/workflows/android.yml` elle başlatılınca deneme APK'sı üretir. Capacitor 9'a geçişten sonra denenmedi. Mağaza metinleri ve imzalama adımları `magaza/MAGAZA.md` dosyasında.
