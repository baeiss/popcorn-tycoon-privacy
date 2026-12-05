# Popcorn Tycoon – Gizlilik Politikası Web Sitesi

Popcorn Tycoon mobil oyunu için GitHub Pages üzerinde yayımlanacak, Türkçe ve İngilizce gizlilik politikası sitesi. Google Play Console ve Google AdMob'da gizlilik politikası bağlantısı olarak kullanılmak üzere hazırlandı.

> **Yayımlamadan önce `CHECKLIST.md` dosyasındaki tüm maddeleri tamamlayın.** Sayfada hâlâ `[[DEVELOPER_NAME]]` ve `[[CONTACT_EMAIL]]` yer tutucuları var. Bunlar doldurulmadan Play Console'a bağlantı vermeyin.

## Yapı

```
.
├── index.html                 # Açılış sayfası (politikaya bağlantı verir)
├── privacy-policy/
│   └── index.html             # Gizlilik politikası (TR + EN)  →  /privacy-policy/
├── assets/
│   ├── css/styles.css         # Tüm stiller (harici font/kütüphane yok)
│   ├── js/main.js             # Dil seçici + içindekiler vurgusu
│   └── img/icon.svg           # Site simgesi
├── 404.html                   # GitHub Pages "bulunamadı" sayfası
├── .nojekyll                  # Jekyll işlemesini kapatır
├── CHECKLIST.md               # Yayın öncesi doğrulanacak maddeler
└── README.md
```

- Framework, build adımı veya bağımlılık yok. Saf HTML, CSS ve JavaScript.
- Çerez, analiz aracı ve üçüncü taraf kaynak yok. Dil tercihi yalnızca `localStorage`'da tutulur.
- JavaScript kapalıysa iki dil alt alta görünür, yani içerik her durumda okunabilir.

## Politika URL'leri

Repo `baeiss/popcorn-tycoon-privacy` olarak kaldığı sürece:

| Amaç | URL |
|---|---|
| Play Console / AdMob için ana bağlantı | `https://baeiss.github.io/popcorn-tycoon-privacy/privacy-policy/` |
| Doğrudan Türkçe | `https://baeiss.github.io/popcorn-tycoon-privacy/privacy-policy/?lang=tr` |
| Doğrudan İngilizce | `https://baeiss.github.io/popcorn-tycoon-privacy/privacy-policy/?lang=en` |
| Belirli bir bölüm | `.../privacy-policy/#en-consent`, `.../privacy-policy/#tr-withdraw` vb. |

Dil seçimi şu sırayla yapılır: `?lang=` parametresi → bölüm bağlantısındaki dil (`#tr-…` / `#en-…`) → ziyaretçinin önceki seçimi → tarayıcı dili → İngilizce.

Repo adı değişirse veya özel alan adı (custom domain) kullanılırsa `privacy-policy/index.html` içindeki `canonical`/`hreflang` bağlantılarını ve `404.html` içindeki `/popcorn-tycoon-privacy/` yollarını güncelleyin.

## Yerelde önizleme

Herhangi bir statik sunucu yeterli. Örnek:

```bash
# Repo kök dizininde
python -m http.server 8000
# Tarayıcıda: http://localhost:8000/privacy-policy/
```

`404.html` repo yoluna göre mutlak bağlantılar kullandığı için yerelde stilsiz görünebilir. GitHub Pages'te doğru çalışır.

## Yer tutucu kontrolü

Yayımlamadan önce doldurulmamış değer kalmadığından emin olun:

```bash
git grep -n "\[\["        # sonuç boş olmalı
git grep -n "VERIFY"      # kaynak koddaki doğrulama yorumları (sayfada görünmez)
```

`VERIFY` yorumları HTML yorumu olarak durur ve ziyaretçiye görünmez. Her biri `CHECKLIST.md`'deki bir maddeye karşılık gelir. Maddeleri doğruladıktan sonra yorumları silebilir veya bırakabilirsiniz.

## GitHub Pages ile yayımlama

> Bu adımlar sizin onayınızla ve sizin tarafınızdan yapılmalıdır. Bu repoya henüz hiçbir şey push edilmedi.

1. `CHECKLIST.md`'deki tüm maddeleri tamamlayın ve yer tutucuları doldurun.
2. Dosyaları commit edip `main` dalına push edin:
   ```bash
   git add .
   git commit -m "Add Popcorn Tycoon privacy policy site"
   git push -u origin main
   ```
3. GitHub'da repoyu açın: **Settings → Pages**.
4. **Build and deployment → Source:** `Deploy from a branch`.
5. **Branch:** `main`, klasör: `/ (root)` → **Save**.
6. Birkaç dakika içinde site `https://baeiss.github.io/popcorn-tycoon-privacy/` adresinde yayına girer. Aynı sayfadaki **Enforce HTTPS** seçeneğinin açık olduğundan emin olun.
7. Repo **public** olmalıdır. Ücretsiz GitHub hesaplarında private repolar için Pages kullanılamaz.

### Yayından sonra

- Politika URL'sini gizli pencerede (oturum açmadan) ve mobil cihazda açıp kontrol edin.
- **Google Play Console → Uygulama içeriği (App content) → Gizlilik politikası** alanına politika URL'sini girin.
- **AdMob → Uygulamalar → Popcorn Tycoon → Uygulama ayarları** bölümünde gizlilik politikası bağlantısı istenirse aynı URL'yi kullanın.
- Oyun içinde de (ör. Ayarlar menüsünde) bu politikaya bir bağlantı ekleyin.
- Play Console'daki **Veri güvenliği (Data safety)** formunun bu politikayla tutarlı olduğunu kontrol edin.

## Politikayı güncelleme

1. `privacy-policy/index.html` içinde hem Türkçe (`data-lang="tr"`) hem İngilizce (`data-lang="en"`) bölümü güncelleyin. İki dilin içeriği aynı kalmalı.
2. Her iki dildeki "Son güncelleme / Last updated" tarihini ve `<time datetime="…">` değerini değiştirin.
3. Commit edip push edin. GitHub Pages birkaç dakika içinde güncellenir.

## app-ads.txt hakkında not

AdMob, `app-ads.txt` dosyasının Play Store kaydında belirtilen geliştirici web sitesinin **alan adı kökünde** (ör. `https://ornek.com/app-ads.txt`) olmasını ister. Bu site bir proje sitesi olduğu için `baeiss.github.io/popcorn-tycoon-privacy/` altında yayımlanır ve kök dizine dosya koyamaz. `app-ads.txt` gerekiyorsa `baeiss.github.io` adlı ayrı bir kullanıcı sitesi reposu veya özel alan adı kullanılmalıdır. Bu repoya `app-ads.txt` eklenmedi, çünkü yayıncı kimliği (pub ID) doğrulanmadan oluşturulmamalı.
