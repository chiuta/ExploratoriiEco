# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Saha kâşifinin ansiklopedisi: tek bir HTML dosyasında bir doğa rehberi, bir gözlem günlüğü ve saha araçları.

**Canlı:** https://chiuta.github.io/ExploratoriiEco/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Doğayı keşfetmek için 20 bölümden (§0–§19) oluşan eksiksiz bir rehber: yaşamın sınıflandırılması, izler ve ayak izleri, şarkılar ve çağrılar, Romanya'nın biyomları, gözlem yöntemleri, saha florası ve faunası, donanım, hesaplayıcılar, saha prosedürleri, günlük ve yurttaş bilimi, etik (Leave No Trace), rozetler, acil durumlar, korunan alanlar, bir bilgi yarışması ve A–Z sözlük. İçerik eğitim amaçlıdır; önemli kararlar için (korunan alanlara erişim, kesin korunan türler, acil durumlar) uygulama, yetkili kaynak olarak ANMAP'a ve Salvamont România'ya yönlendirir.

## Özellikler

- Yan menüden bölümlere göre gezinme (mobilde ☰); **Gece / Gündüz** teması (☾ / ☀ düğmeleri; ilk açılışta sistem tercihini izler).
- **Rehber araması** (yan menü): 20 bölümün tam metninde, aksan işaretleri olmadan arar (örn. "bufnita", "Shannon"); menüyü süzer, Enter en iyi eşleşen bölümü açar, Esc alanı temizler.
- **Hesaplayıcılar ve araçlar** (§11): Shannon–Wiener biyoçeşitlilik indeksi, Maidenhead konum belirleyicisi, hedefe yön ve mesafe (cihaz destekliyorsa canlı pusulayla), yükseklikle birlikte hava soğuması, bir yolculuğun karbon ayak izi, ağaçlar için karbon tutumu. Hesaplamalar yerel olarak, sayfada yapılır.
- **Çağrı eğitmeni** (§4): belirli kalıpları tanımak için sentezlenmiş tonlar (gerçek kayıtlar değil) ve varsa tarayıcının konuşma sentezi ile yansıma sözcük adının sesli okunması.
- **Saha günlüğü** (§13): gözlemleri (tür, sayı, tarih, saat, yer, davranış, notlar) eklersiniz; yer, istek üzerine GPS'ten doldurulur; `.json` dışa ve içe aktarma, dosya olarak paylaşma. Sayaç, dışa aktarılıncaya kadar "dışa aktarılmadı" gösterir ve dışa aktarılmamış gözlemlerle sayfadan ayrılırken tarayıcı onay ister (siz "Günlüğü bu cihazda sakla" kutusunu işaretlemedikçe günlük tarayıcıda tutulmaz).
- **Bilgi yarışması** (§18): rastgele mod veya kategoriye göre, puan, kategorilere göre ilerleme ve dışa/içe aktarma.
- **Yerel kimlik ve sertifikalar**: tarayıcıda bir ECDSA P-256 anahtarı üretimi, ustalaşılan kategorilerin kendinden imzalı sertifikası (kategori başına en az %80 doğru ve 5 soru), doğrulama, "tanık", iptal. Resmî bir diploma değildir.
- Arama ve kendi notlarınızla **A–Z sözlük** (dışa/içe aktarma).
- Günlükten ve bilgi yarışmasından hesaplanan rozetler, sayfa açık olduğu sürece.
- **Geçerli bölümü yazdırma**, yarışma için tam ekran modu, bir "Hata bildir" düğmesi (GitHub issues formunu açar).
- **Dosya bütünlüğünü denetleme**: istek üzerine, sunulan dosyanın SHA-256 değerini hesaplar.

## Yeni özellikler (v1.1.0, 14 Ekim 2026)

Bu sürümde yeni öğrenme özelliği yoktur: **aralıklı tekrar zaten mevcuttur** (Bilgi yarışması bölümü, dışa/içe aktarmalı SM-2) ve yinelenmemiştir. Eklenen, aşağıdaki kittir; yedek, cihazda sakladıysanız **gözlem günlüğünü** de içerir (`exploratorii-eco-jurnal-v1`).

### Şeffaflık ve yedekleme (fff-kit)

Görüntülenen sürüme (`v 1.1.0 · 2026-10-14`) tıklamak (veya Enter) "Şeffaflık" penceresini açar: bildirilen ağ sunucuları (0 harici istek), boyutlarıyla yerel depolama anahtarları, kullanılan API'ler, dosyanın boyutu ve SHA-256 değeri (indirilmiş bir dosya için doğrulayıcıyla) ve uygulama verilerinin bir `.fff.json` dosyasına **yedeği** (isteğe bağlı olarak bir parolayla şifrelenmiş, AES-GCM 256 / PBKDF2; parola kurtarılamaz), onaylı içe aktarma ve uygulama verilerinin silinmesi. Kit (`fff-kit`, modüller: core, label, bundle) `index.html` içine yapıştırılmıştır, ağ isteği yapmaz ve mevcut verileri değiştirmez; onsuz uygulama aynı şekilde çalışır. Günlük konumlar ve kişisel gözlemler içerebilir: dolaşıma girecek dosyalar için "Şifreli dışa aktar"ı kullanın. Kitin metinleri 8 dildedir (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de çevirileri makine tarafından üretilmiştir ve anadili konuşanlarca denetlenmemiştir**. Uygulamanın kendi arayüzü Rumence kalır.

## Kullanım kılavuzu

1. Sayfayı açın ve soldaki menüden bir bölüm seçin.
2. Günlük için "§13 Günlük ve yurttaş bilimi" bölümüne gidin, alanları doldurun ve **+ Gözlem ekle** düğmesine basın; ardından verileri saklamak için **💾 Dışa aktar (.json)**.
3. Günlüğe devam etmek için **📂 İçe aktar** düğmesine basın ve daha önce dışa aktardığınız dosyayı seçin.
4. Hesaplayıcılar için "§11 Hesaplayıcılar ve araçlar" bölümüne gidin; "📍 Konumumu kullan" düğmeleri tarayıcıdan konum izni ister.
5. "§18 Bilgi yarışması" bölümünde bir kategori seçin veya doğrudan yanıtlayın; **💾 İlerlemeyi dışa aktar** ve **📂 İlerlemeyi içe aktar** sonuçları ziyaretler arasında saklar.
6. Bir sertifika için: **🔑 Kimlik üret**, ardından **📜 Sertifika üret**; kimliği yedek olarak dışa aktarın.
7. Temayı **☾ Gece / ☀ Gündüz** ile değiştirin; geçerli bölümü **🖨️ Geçerli bölümü yazdır** ile yazdırın.

## Uyarı

Eğitim amaçlı/yol gösterici içerik. Acil durumlar, yılanlar, keneler, mantarlar ve bitkiler üzerine bölümler, ilk yardım kursunun, tıbbi tavsiyenin veya makamların (112, Salvamont, ANMAP) yerini tutmaz; bitkiler ve mantarlar rehbere dayanılarak yenmemelidir. Uygulama, altbilgide aynı yönde bir not gösterir. Üretilen "sertifikalar", kendi ilerlemenizin kendinden imzalı kanıtlarıdır, resmî diploma değildir.

## Gizlilik ve ağ

- **Depolama:** `localStorage` kullanımının tek örneği (anahtar `exploratoriieco.jurnal-v1`) günlüğün isteğe bağlı kopyasıdır ve yalnızca "Günlüğü bu cihazda sakla" kutusunu işaretlerseniz etkindir; sessionStorage veya IndexedDB yoktur. Günlük (işaret olmadan), puanlar, sözlük notları ve kriptografik kimlik yalnızca bellekte yaşar ve dışa aktarmadığınız sürece sayfa yeniden yüklendiğinde kaybolur.
- **Ağ:** sayfa harici betik, yazı tipi veya görsel yüklemez ve analitiği yoktur. Tek ağ isteği kullanıcının isteği üzerine yapılır: "Dosya bütünlüğünü denetle" düğmesi, dosyayı sunulduğu adresten yeniden okur. Altbilgi bağlantıları (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) yalnızca tıklamayla açılır.
- Tarayıcı izinleri yalnızca eylem sırasında istenir: konum (GPS), yönelim/pusula, konuşma sentezi, dosya paylaşımı.

## Yerel / çevrimdışı kullanım

`index.html` dosyasını indirin ve bir tarayıcıda açın. Uygulama internetsiz çalışır; doğrudan diskten açılan dosyalarda bütünlük denetimi tarayıcı tarafından engellenebilir (bu durumda uygulama bir ileti gösterir).

## Lisans

MIT — `LICENSE` dosyasına bakın. © 2026 Alexandru-Ionuț Chiuță (Alexio). Dosyaya dahil edilen üçüncü taraf kitaplıklar kendi lisanslarını korur.

## Denetim

Denetim: 2026-10-10 — Playwright ve axe-core ile doğrulandı (20 bölümün tümü, her iki tema); `localStorage` yok; günlük ve içe aktarma `<img onerror>` ile sınandı (kaçışlanmış). Düzeltilenler: "Gündüz" temasında görünmez başlıklar (açık zeminde beyaz metin), kontrast, sözlükte geçersiz bir tanım listesi.

## Somut olarak neler içerir (gerçek koddan)

- **Yerleşik veriler:** 14 takson (âlem → familya), 14 tür iz, 12 kuş çağrısı (sentezlenmiş tonlar, kayıt değil), 12 flora ve 18 fauna saha türü (memeliler, kuşlar, sürüngenler, omurgasızlar, balıklar), 13 milli park, 70 sözlük terimi, 8 rozet ve 13 kategoride 65 yarışma sorusu (SM-2 aralıklı tekrar).
- **Hesaplayıcılar ve araçlar (§11):** Shannon–Wiener indeksi, Maidenhead konum belirleyicisi, yön ve mesafe, yükseklikle hava soğuması, yolculuk karbon ayak izi, karbon tutumu (genç ve olgun orman), gün doğumu/batımı ve ay evresi, Beaufort ölçeği (başvuru), bir hat veya parselde yoğunluk.
- Yukarıdaki rakamlar `index.html` içindeki verilerden sayılmıştır; içerik eğitim amaçlıdır ve arayüz Rumcadır (uzun metinlerin isteğe bağlı makine çevirisiyle).

## Ayrıca bakın: FieldObserver ve VietAR

Aynı yazarın ilgili uygulamaları (birleştirilmemiş): [FieldObserver](https://chiuta.github.io/FieldObserver/) — çevrimdışı, tek dosyada bir saha gözlem günlüğü; [VietAR](https://chiuta.github.io/VietAR/) — hayvanları ve bitkileri bir fotoğraftan, kameradan veya sesten tanıyan ayrı bir uygulama (Romanya taksonları). README'deki ve rehberdeki bağlantılar yalnızca tıklamayla açılır; rehber ağ isteği yapmaz.

## Geçmiş / Değişiklik günlüğü
- **2.0.1 — 2026-10-27:** gerçek veriler ve hesaplayıcılardan somut açıklama (meta, manifest, app.json, README); FieldObserver ve VietAR için "ayrıca bakın" notları (rehberde ve README'de); Durum/Çevrimdışı satırları; CHANGELOG.md (önceki: v2.0.0).

### 1.2.9 — 2026-10-23

- Düzeltme: aralıklı tekrar ilerlemesi içe aktarımı artık sayısal alanları (ef/reps/interval/due) doğrular ve correct ≤ answered ile sınırlar; CSP özeti yeniden hesaplandı.

### 1.2.8 — 2026-10-23
- Depolama anahtarları artık uygulama önekini taşır (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); mevcut veriler (dil, isteğe bağlı günlük kopyası) başlangıçta otomatik olarak taşınır ve eski `.fff.json` kopyaları hâlâ içe aktarılabilir.
- fff-kit 1.2.0: önekisiz depolama düzeltildi
- Yerel alert/confirm/prompt, erişilebilir, çevrilmiş FFF.dialog iletişim kutularıyla değiştirildi (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Uygulamada dokunma hedefleri/metin düzeltildi.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, clickjacking karşıtı koruma.

### 1.2.4 — 2026-10-22
- Yedi engelleyici tarayıcı iletişim kutusu (kimlik, konum ve yarışma sıfırlama uyarıları ve onayı) çevrilmiş modal iletişim kutularıyla değiştirildi (8 dil).
- Erişilebilirlik: sayfa başına tam olarak bir H1 (görsel olarak gizli başlık her zaman sunulur; süs amaçlı hero başlığı ekran okuyuculardan gizlenir); sekiz içe aktarma dosya alanının ekran okuyucular tarafından duyurulan adları vardır.
- Hero başlığı çözme animasyonu artık gerçek zamanda en çok 0,7 sn sürer (yavaş cihazlarda bozuk kalıyordu) ve başlık açık temada yeterli kontrasta (koyu mürekkep) sahiptir.
- Mobil: küçük metin (altbilgi, rapor bağlantıları, hero etiketleri, tema düğmeleri) en az 12 px'tir.

### 1.2.3 — 2026-10-22
- Çeviri düzeltmesi: şeffaflık panelindeki açıklama (ve ad) artık arayüz dilini izler.

### 1.2.2 — 2026-10-22
- Çeviri düzeltmesi: çağrı eğitmenindeki kuş şarkısı açıklamaları, sayfa başlığı ve uygulama içi geçmiş artık arayüz dilini izler.

- v1.1.0 — 2026-10-14: fff-kit (Şeffaflık + günlük dahil birleşik yedekleme). İçerik ve aralıklı tekrar değişmedi.

- 1.0.4 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir (olgusal içerik en son 2026-08-06'da doğrulandı; ANANP → ANMAP yeniden yapılandırması 11.10.2026'da bir web aramasıyla yeniden doğrulandı).
- v1.0.3: **günlüğün cihazda isteğe bağlı saklanması** (§13'te onay kutusu, varsayılan olarak devre dışı; `localStorage`, anahtar `exploratorii-eco-jurnal-v1`, paylaşılan cihazlar için uyarıyla; işareti kaldırmak kopyayı siler; etkinken sayfadan ayrılma uyarısı artık görünmez); **günlük içe aktarımı zaten mevcut özdeş gözlemleri atlar** (yeniden içe aktarmada artık yinelenme yok). CSP özeti yeniden hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlal.
- v1.0.2: tüm rehberde arama; dışa aktarılmamış gözlemlerle sayfadan ayrılırken uyarı (+ günlükte bir "dışa aktarılmadı/dışa aktarıldı" göstergesi); başlangıç teması `prefers-color-scheme` değerini izler. CSP özeti yeniden hesaplandı; axe-core = 1280 ve 360 px'te, her iki temada 0 ihlal.
- v1.0.1: Shannon–Wiener hesaplayıcısı önceden doldurulmuş bir örnekle başlar (kayın, ela, ladin, gürgen, çınar yapraklı akçaağaç) ve H′ değerini baştan gösterir.
- Hero'daki kategori çubuğu mobilde alt satıra sarılır (etiketler artık birbirine yapışmaz); başlangıç sayfası kenar boşlukları dar ekranlarda 20 px'e indirildi.
- Üst çubuk bir `<header>`'dır, altbilgi başlıkları h2'dir; bir CSP ilkesi eklendi (bütünlük denetimi için `connect-src 'self'`). axe-core = 1280 ve 360 px'te 0 ihlal.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. Uygulama, altbilgiden Centrul STRING'e (CSPCF) bağlanır. İletişim: alexio@trom.tf

## Özet

Exploratorii Eco, tek dosyalık, Rumca bir saha doğa bilimcisi ansiklopedisidir: 20 bölüm, hesaplayıcılar (Shannon–Wiener indeksi, Maidenhead konum belirleyicisi, yön, sıcaklık düşüş oranı, karbon), JSON dışa/içe aktarmalı bir saha günlüğü, bir yarışma ve yerel olarak üretilen imzalı sertifikalar (ECDSA). Tarayıcı depolaması kullanmaz (durum, dışa aktarılmadıkça yeniden yüklemede kaybolur) ve isteğe bağlı bir dosya bütünlüğü denetimi dışında ağ isteği yapmaz. MIT lisanslıdır.
