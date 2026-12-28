# Dilimin Ucunda

Tek telefonla, arkadaş grubunda oynanan Türkçe şarkı kartı oyunu. Kartta bir şarkının adı ve sanatçısı çıkar, nakaratı ilk hatırlayan butonuna basıp söyler.

Canlı sürüm: https://claude.ai/artifact/EtedyFAems94wjYwiEane2

## Çalıştırma

Oyunun tamamı `index.html` dosyasında. Kurulum, derleme ya da sunucu gerekmez: dosyayı tarayıcıda açmak yeter. Dışarıdan yüklenen tek şey Google Fonts'taki Rubik yazı tipi; internet yoksa sistem yazı tipi kullanılır.

GitHub Pages ya da başka bir statik sunucuda olduğu gibi yayınlanabilir.

## Oyun kuralları

### Kart kapma (2-6 kişi)

1. 3'ten geri sayılır, kart açılır.
2. Nakaratı bilen kendi renkli butonuna basar ve söylemeye başlar.
3. Süre (5, 10 veya 15 sn) dolunca grup "Sayılır" ya da "Sayılmaz" der.
4. Takılan ya da sayılmayan oyuncu o kartta bir daha basamaz, diğerleri devam eder.
5. Kart kazanılınca 10 saniyelik ritim çalar, nakarat hep beraber söylenir.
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
| `DECK` | Şarkı ve kelime desteleri |
| `BIO` | Sanatçı ipuçları |
| `S` | Oyunun bütün durumu |
| `draw()` | Desteden kart çeker, görülen kartları tekrar etmez |
| `hint()` | İpucu metnini oluşturur |
| `render()` | `S.scr` değerine göre ekranı çizer |
| `A` | Butonların yaptığı işler (`data-a` ile eşleşir) |
| `note()`, `snd` | Efekt sesleri (Web Audio) |
| `beat()`, `hush()` | 10 saniyelik ritmi başlatır ve durdurur |

### Ekran akışı (`S.scr`)

- Kart kapma: `home → count → buzz → sing → judge → cal → res`, hedefe ulaşılınca `end`
- Hızlı tur: `home → pass → fast → fres`, son oyuncudan sonra `end`

### Kayıt

Oyuncu adları, ayarlar ve görülen kartlar `localStorage` içinde `dilimin-ucunda.v1` anahtarıyla tutulur. Skorlar kaydedilmez. `window.claude` satırları yalnızca Claude üzerindeki canlı sürüm içindir, başka yerde etkisizdir.

## Şarkı ekleme

`DECK` içindeki satırların biçimi:

```
Sanatçı: Şarkı bir, Şarkı iki, Şarkı üç
```

- Şarkı adının içinde virgül kullanma, virgül ayırıcıdır.
- Yeni sanatçı için `BIO` listesine `Sanatçı: kısa bilgi` satırı ekle. Ad iki listede de aynı yazılmalı.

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

Şarkı sözleri ve kayıtları telifli olduğu için projede yer almaz. Eklemeden önce hak sahiplerinden ya da lisanslı bir servisten izin almak gerekir. 10 saniyelik ritim bu oyun için kodla üretildi.

## Telefon uygulaması

`.github/workflows/android.yml` her değişiklikte Android deneme uygulamasını (APK) üretir: GitHub'da **Actions > Android > son çalışma > Artifacts**. Mağaza metinleri ve imzalama adımları `magaza/MAGAZA.md` dosyasında. Uygulama kimliği `com.diliminucunda.oyun`; mağazaya ilk yüklemeden sonra değiştirilemez.
