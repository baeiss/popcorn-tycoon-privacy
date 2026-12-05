# Yayın Öncesi Kontrol Listesi – Popcorn Tycoon Gizlilik Politikası

Bu dosya, gizlilik politikasında yer alan ve **yayımlamadan önce sizin doğrulamanız gereken** her bilgiyi listeler. Politika metni bu maddelerin doğru olduğu varsayımıyla yazıldı. Bir madde doğru değilse, belirtilen bölümü her iki dilde de (TR ve EN) güncelleyin.

Kaynak kodda ilgili yerler `<!-- VERIFY X-n -->` yorumuyla işaretlidir. Bu yorumlar sayfada görünmez.

Durum: ☐ = doğrulanmadı, ☑ = doğrulandı

---

## B. Geliştirici ve yayın bilgileri (ZORUNLU, yayını engeller)

- ☑ **B-1 Geliştirici adı:** _(5 Aralık 2026: dolduruldu.)_ `[[DEVELOPER_NAME]]` yer tutucusunu Google Play Console'daki geliştirici adıyla birebir aynı adla değiştirin. Geçtiği yerler: başlık, 12. bölüm ve alt bilgi, her iki dilde.
- ☑ **B-2 İletişim e-postası:** _(5 Aralık 2026: dolduruldu, metin ve `mailto:` bağlantısı eşleşiyor.)_ `[[CONTACT_EMAIL]]` yer tutucusunu gerçek ve takip edilen bir adresle değiştirin (hem metin hem `mailto:` bağlantısı). Play Console'daki destek e-postasıyla aynı olması önerilir.
- ☐ **B-3 Tüzel kişilik / adres:** Bireysel geliştirici mi, şirket mi? Şirketse unvanı ve gerekiyorsa adresi 12. bölüme ekleyin. Hiçbir şirket bilgisi uydurulmadı.
- ☐ **B-4 Son URL:** Repo adı `popcorn-tycoon-privacy` ve kullanıcı `baeiss` olarak mı kalacak? Özel alan adı kullanılacak mı? Değişirse `canonical`/`hreflang` bağlantılarını ve `404.html` yollarını güncelleyin.
- ☐ **B-5 Son güncelleme tarihi:** Şu an `5 Aralık 2026 / 5 December 2026`. Yayın tarihine göre her iki dilde ve `datetime` niteliğinde güncelleyin.
- ☑ **B-6 Yer tutucu kalmadı:** _(5 Aralık 2026: `[[` kalmadı.)_ `git grep -n "\[\["` komutu boş sonuç vermeli.

## D. Oyunun doğrudan veri işlemesi

- ☑ **D-1 Hesap / kişisel bilgi girişi yok:** _(Geliştirici onayladı: oyun hesap istemiyor.)_ Oyun hiçbir yerde ad, e-posta, telefon, kullanıcı adı vb. istemiyor mu? (Bölüm "Kısaca" ve 1a)
- ☑ **D-2 Veriler yalnızca cihazda:** _(Geliştirici onayladı: veriler yalnızca cihazda tutuluyor.)_ İlerleme ve ayarlar sadece cihazda mı (ör. PlayerPrefs / yerel dosya)? Bulut kaydı, Google Play Games Services, Google Play Games kayıtları, kendi sunucunuz veya liderlik tablosu var mı? Varsa 1a ve 10. bölüm değişmeli. (Bölüm "Kısaca", 1a, 10)
- ☑ **D-3 AdMob dışındaki SDK'lar:** _(Geliştirici onayladı: AdMob ve UMP dışında SDK yok. İleride SDK eklenirse politika güncellenmeli.)_ Oyunda aşağıdakilerden biri var mı? Varsa politikaya ayrı bir başlık olarak eklenmeli:
  - Unity Analytics / Unity Gaming Services (UGS)
  - Unity Cloud Diagnostics / çökme raporlama
  - Firebase (Analytics, Crashlytics vb.)
  - Uygulama içi satın alma (Google Play Billing / Unity IAP)
  - Unity Ads veya başka reklam SDK'sı
  - Google Play Games Services, bildirim servisleri vb.
  - Not: Unity Editor'da **Project Settings → Services** ve **Player → Analytics** ayarlarını ve paket yöneticisindeki kurulu paketleri kontrol edin.
- ☐ **D-4 Android izinleri:** Son APK/AAB'nin `AndroidManifest.xml`'inde beklenmeyen bir izin (konum, kamera, kişiler, depolama vb.) yok mu? `com.google.android.gms.permission.AD_ID` izni AdMob için beklenen bir izindir.

## A. Reklamlar (AdMob)

- ☐ **A-1 Reklam biçimleri:** Oyunda yalnızca **ödüllü** ve **geçiş (interstitial)** reklam mı var? Banner, uygulama açılış (app open), yerel (native) veya ödüllü geçiş reklamı varsa 4. bölüme eklenmeli.
- ☐ **A-2 Aracılık (mediation) yok:** AdMob'da başka reklam ağı (ör. Meta, Unity Ads, AppLovin) için aracılık açık değil mi? Açıksa 6. bölüm değişmeli ve her ağın gizlilik politikası listelenmeli.
- ☐ **A-3 Ödüllü reklam ödülü:** Ödül, oyun içi bir ödül olarak genel ifade edildi. Ödüller isteğe bağlı mı, reklamı izlemeyen oyuncu bir şey kaybetmiyor mu?
- ☐ **A-4 Geçiş reklamı yerleşimi:** Geçiş reklamları gerçekten doğal geçiş anlarında mı gösteriliyor (oyun ortasında aniden değil)? Bu, AdMob politikalarıyla da ilgilidir.
- ☐ **A-5 Reklam içerik derecelendirmesi ve çocuk işaretleri:** AdMob'daki maksimum reklam içerik derecelendirmesi (G / PG / T / MA) nedir? Kodda `TagForChildDirectedTreatment` veya `TagForUnderAgeOfConsent` kullanılıyor mu? 11. bölümle tutarlı olmalı.
- ☐ **A-6 Ödüllü reklam sunucu tarafı doğrulama (SSV):** SSV kullanılmıyor değil mi? Kullanılıyorsa sunucunuz ödül olaylarını ve olası bir kullanıcı kimliğini alır, bu durum 1a'ya eklenmeli.
- ☐ **A-7 SDK sürümü ve Veri güvenliği formu:** Kullanılan Google Mobile Ads SDK / Unity eklentisi sürümünü not edin. Play Console **Veri güvenliği** formunu Google'ın güncel "Google Play data disclosure" sayfasına göre doldurun ve politikadaki 1b tablosuyla karşılaştırın.

## C. Onay (UMP SDK)

- ☐ **C-1 GDPR mesajı yapılandırıldı:** AdMob → **Gizlilik ve mesajlaşma (Privacy & messaging)** bölümünde Avrupa yönetmelikleri (GDPR) mesajı oluşturulup yayımlandı mı? AEA, Birleşik Krallık ve İsviçre kapsanıyor mu?
- ☐ **C-2 "Onay verme" seçeneği:** GDPR mesajında "Do not consent / Onay verme" düğmesi açık mı? Politika bu seçeneğin var olduğunu söylüyor (8. bölüm). Kapalıysa metni düzeltin.
- ☐ **C-3 Reklam isteği sırası:** Kod her açılışta `RequestConsentInfoUpdate` çağırıyor, `LoadAndShowConsentFormIfRequired` ile formu gösteriyor ve reklamları yalnızca `CanRequestAds()` true olduğunda istiyor mu? (8. bölüm: "UMP SDK reklam istenebileceğini bildirmeden reklam istemez")
- ☐ **C-4 Gizlilik seçenekleri düğmesi:** Oyun ayarlarında `PrivacyOptionsRequirementStatus == Required` olduğunda görünen ve `ConsentForm.ShowPrivacyOptionsForm` çağıran bir düğme var mı? Politika bu düğmeyi **Ayarlar → Gizlilik Seçenekleri / Settings → Privacy Options** olarak adlandırıyor. Oyundaki gerçek etiketler farklıysa (oyunun desteklediği tüm dillerde) politikayı veya oyunu eşleştirin. (9. bölüm)
- ☐ **C-5 ABD eyalet düzenlemeleri:** AdMob'da ABD eyalet yasaları (ör. California CCPA/CPRA) mesajı kullanılacak mı? Kullanılacaksa veya oyun ABD'de dağıtılacaksa, politikaya ABD eyalet haklarıyla ilgili bir bölüm eklenmesi gerekip gerekmediğini değerlendirin. Mevcut metin ABD'ye özel hakları kapsamıyor.
- ☐ **C-6 Reklam ortakları listesi:** AdMob gizlilik ve mesajlaşma ayarlarında hangi reklam ortaklarının (ad partners) seçildiğini kontrol edin. 6. bölüm, listenin onay mesajında gösterildiğini söylüyor.

## K. Çocuklar ve hedef kitle

- ☑ **K-1 Hedef yaş grubu:** _(Karar: Play Console'da yalnızca 13–15, 16–17 ve 18+ seçilecek. Politika metni bununla uyumlu.)_ Play Console → Uygulama içeriği → **Hedef kitle ve içerik** bölümünde seçilen yaş grupları nedir? Politika "13 yaş altına yönelik değildir" diyor (11. bölüm). 13 yaş altını seçtiyseniz bu bölüm ve reklam yapılandırması **tamamen değişmelidir.**
- ☐ **K-2 Aileler politikası:** _(13+ seçildiği için Aileler politikası uygulanmaz. Yine de mağaza sayfası çocuklara yönelik görünmemeli: "kids/çocuklar için" ifadesi kullanmayın.)_  Oyun çocukları da hedefliyorsa Google Play Aileler politikası, yalnızca aileler için sertifikalı reklam SDK'larının kullanılmasını ve çocuklara yönelik reklam işlemesini gerektirir. Bu durumda bir hukukçuyla ve Google'ın dokümantasyonuyla birlikte politika yeniden yazılmalı. Low-poly, renkli bir tycoon oyunu çocuklara da hitap edebileceği için bu seçimi dikkatle yapın.

## L. Hukuki değerlendirme

- ☐ **L-1 Hukuki inceleme:** Bu metin hukuki danışmanlık değildir. Özellikle şunlar için bir uzmana danışmanız önerilir:
  - GDPR kapsamındaki hukuki dayanakların (onay / meşru menfaat) doğru belirtildiği,
  - AB'de yerleşik değilseniz GDPR 27. madde kapsamında AB temsilcisi gerekip gerekmediği,
  - KVKK kapsamındaki aydınlatma yükümlülüğü, açık rıza ve yurt dışına aktarım kuralları ile VERBİS kayıt yükümlülüğünün sizin için geçerli olup olmadığı.
  - Politika GDPR veya KVKK'ya "uyumlu" olduğunu iddia etmez. Uyum iddiası eklemeyin.
- ☐ **L-2 E-posta saklama süresi:** "Talebi yanıtlamak için gerekli olduğu sürece" diye genel ifade edildi. Belirli bir süre (ör. 12 ay) belirlemek isterseniz 10. bölümü güncelleyin.

## W. Web sitesi ve mağaza

- ☐ **W-1 GitHub Pages:** Repo public, Pages `main` / root dalından yayında, **Enforce HTTPS** açık.
- ☐ **W-2 Bağlantılar:** Politika URL'si Play Console (Uygulama içeriği → Gizlilik politikası), AdMob uygulama ayarları ve **oyun içindeki** ayarlar menüsünde (Google Play bunu ister) eklendi.
- ☐ **W-3 Harici bağlantılar:** Politikadaki Google ve GitHub bağlantılarının açıldığını kontrol edin.
- ☐ **W-4 app-ads.txt:** AdMob `app-ads.txt` istiyorsa README'deki nota bakın. Bu proje sitesi alan adı kökünde dosya barındıramaz.
- ☐ **W-5 Görsel kontrol:** Sayfayı telefonda, açık/koyu modda ve iki dilde kontrol edin.

## Dil tutarlılığı

- ☐ **T-1** Herhangi bir madde nedeniyle metni değiştirdiyseniz, aynı değişikliği hem Türkçe hem İngilizce bölüme uyguladığınızdan emin olun.

---

### Politika metnindeki dış kaynaklara dayanan ifadeler

Aşağıdaki ifadeler Google'ın yayımladığı dokümantasyona dayanır. Google bu sayfaları güncelleyebileceği için yayından önce ve periyodik olarak kontrol edin:

- SDK'nın topladığı veri türleri (IP adresi, uygulama etkileşimleri, tanılama, cihaz tanımlayıcıları), amaçlar (reklam, analiz, dolandırıcılığı önleme) ve verilerin aktarımda TLS ile şifrelenmesi → https://developers.google.com/admob/android/privacy/play-data-disclosure
- UMP SDK akışı (her açılışta onay bilgisi güncelleme, `CanRequestAds`, gizlilik seçenekleri giriş noktası) → https://developers.google.com/admob/unity/privacy
- Google'ın iş ortağı uygulamalardan gelen verileri nasıl kullandığı → https://policies.google.com/technologies/partner-sites
