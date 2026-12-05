# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Saha keşifçisiniñ ansiklopediyası: tek bir HTML dosyasında tabiat rehberi, közetüv güncesi ve saha aletleri.

**Canlı:** https://chiuta.github.io/ExploratoriiEco/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Tabiatnı keşif etmek içün tam bir rehber, 20 bölümde (§0–§19): hayatnıñ tasnifi, izler ve ayaq izleri, avazlar ve çağırışlar, Romaniyanıñ biomları, közetüv usullepi, saha florası ve faunası, cihazlar, hesaplayıcılar, saha prosedürleri, günce ve vatandaş ilmi, etika (Leave No Trace), nişanlar, acil vaziyetler, qorunğan sahalar, bilgi viktorinası ve A–Z lugat. Mezmun maarif maqsatlıdır; ehemiyetli qararlar içün (qorunğan sahalarğa kirüv, sıq qorunğan türler, acil vaziyetler) ilova ANMAP ve Salvamont România'nı yetkili menba olaraq kösterir.

## İmkânlar

- Yan menyudan (telefonda ☰) bölümlerge köre yolbaşçılıq; **Gece / Kündüz** teması (☾ / ☀ düymeleri; birinci açılışta sistema tercihine uyğunlaşır).
- **Rehberde qıdırıv** (yan menyu): 20 bölümniñ bütün metninde diakritiksiz qıdıra (meselâ "bufnita", "Shannon"); menyuni süzer, Enter eñ yaqışqan bölümni açar, Esc maydanı temizley.
- **Hesaplayıcılar ve aletler** (§11): Shannon–Wiener biyoçeşitlilik indeksi, Maidenhead locator, nişanğa azimut ve mesafe (cihaz destekley ise canlı pusula ile), irtifa ile havanıñ soyuması, yolculıqnıñ karbon izi, ağaçlar içün karbon tutulması. Hesaplamalar yerinde, sayfada yapıla.
- **Avaz talimcisi** (§4): belli nümuneleri tanıp bilmek içün sintezlengen sesler (aqiqiy yazılar degil), ve brauzerniñ nutuq sintezi ile (mevcut ise) taqlitli adnı sesli oquv.
- **Saha güncesi** (§13): közetüvlerni (tür, sayı, tarih, saat, yer, davranış, notlar) qoşasıñız, yer talap üzerine GPS'ten tolduırıla; `.json` ihracı ve ithali, dosya olaraq paylaşuv. Sayğıç ihraç etilgenge qadar "ihraç etilmegen" kösterir, ve ihraç etilmegen közetüvler ile sayfadan çıqqanda brauzer tasdıq soray (günce brauzerde saqlanmay, "Günceni bu cihazda saqla" işaretlenmegen sürece).
- **Bilgi viktorinası** (§18): tesadüfiy rejim yaki kategoriya boyunca, netice, kategoriyalar boyunca ilerleyiş, ihraç/ithal ile.
- **Yerli kimlik ve şahadetnameler**: brauzerde ECDSA P-256 açqıçınıñ yaratılıvı, özleştirilgen kategoriyalarnıñ öz-imzalı şahadetnamesi (kategoriya başına eñ az %80 doğru ve 5 sual), tekşerüv, "şahit", ğaybolıv. Bu resmiy diploma degil.
- Arama ve öz notlarıñız ile **A–Z lugat** (ihraç/ithal).
- Günceden ve bilgi viktorinasından hesaplanğan nişanlar, sayfa açıq olğanda.
- **Cari bölümni basmaq**, viktorina içün tam ekran rejimi, "Hata bildir" düymesi (GitHub issues formasını aça).
- **Dosya bütünligini tekşermek**: talap üzerine, berilgen dosyanıñ SHA-256'sını hesaplay.

## Yañı imkânlar (v1.1.0, 14 Oktyabr 2026)

Bu sürümde yañı öğreniv imkânları yoq: **aralıqlı tekrar allaqaçan bar** (Bilgi viktorinası bölümi, ihraç/ithal ile SM-2) ve kopiyalanmadı. Qoşulğan şey aşağıdaki setdir; yedek nusxa, cihazda saqlanğan olsa, **közetüv güncesini** de içine ala (`exploratorii-eco-jurnal-v1`).

### Şeffaflıq ve yedek nusxa (fff-kit)

Kösterilgen sürümge (`v 1.1.0 · 2026-10-14`) basuv (yaki Enter) "Şeffaflıq" penceresini aça: bildirilgen şebeke hostları (0 haricî istek), mıqdarları ile yerli saqlav açqıçları, qullanılğan API'ler, dosyanıñ ölçüsi ve SHA-256'sı (endirilgen dosya içün tekşerici ile) ve ilovanıñ malümatlarınıñ `.fff.json` dosyasına **yedek nusxası** (ihtiyariy olaraq parol ile şifrelengen, AES-GCM 256 / PBKDF2; parol tiklenip olmay), tasdıq ile ithal ve ilovanıñ malümatlarını silüv. Set (`fff-kit`, modüller: core, label, bundle) `index.html` içine yapıştırılğan, şebeke istekleri yapmay ve bar olğan malümatlarnı deñiştirmey; onsız ilova aynı şekilde çalışa. Günce yerlerni ve şahsiy közetüvlerni içine ala bile: aylanuvdaki dosyalar içün "Şifrelengen ihraç"nı qullanıñız. Setniñ metinleri 8 tilde (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de tercimeleri maşina ile yaratılğan ve ana til sahipleri tarafından tekşerilmegen**. İlovanıñ öz arayüzi romen tilinde qala.

## Qullanıcı rehberi

1. Sayfanı açıñız ve soldaki menyudan bir bölüm saylañız.
2. Günce içün "§13 Günce ve vatandaş ilmi" bölümine barıñız, maydanlarnı toldurıñız ve **+ Közetüv qoş** düymesine basıñız; sonra malümatlarnı saqlamaq içün **💾 İhraç (.json)**.
3. Günceni devam ettirmek içün **📂 İthal** düymesine basıñız ve evelce ihraç etilgen dosyanı saylañız.
4. Hesaplayıcılar içün "§11 Hesaplayıcılar ve aletler" bölümine barıñız; "📍 Yerimni qullan" düymeleri brauzerden yer ruhsatı soray.
5. "§18 Bilgi viktorinası" bölümünde kategoriya saylañız yaki doğrudan cevap beriñiz; **💾 İlerleyişni ihraç et** ve **📂 İlerleyişni ithal et** netijelerni ziyaretler arasında saqlay.
6. Şahadetname içün: **🔑 Kimlik yarat**, soñra **📜 Şahadetname yarat**; kimlikni yedek olaraq ihraç etiñiz.
7. Temanı **☾ Gece / ☀ Kündüz** ile deñiştiriñiz; cari bölümni **🖨️ Cari bölümni bas** ile basıñız.

## Ihtar

Maarif/işaret maqsatlı mezmun. Acil vaziyetler, yılanlar, kenelep, mantarlar ve ösümlikler bölümleri ilk yardım kursını, tıbbiy keñeşni yaki idarelerni (112, Salvamont, ANMAP) almaştırmay; ösümlikler ve mantarlar rehberge köre yenilmemelidir. İlova aşağı qısmında şu manadaki bir not kösterir. Yaratılğan "şahadetnameler" öz ilerleyişiñizniñ öz-imzalı isbatlarıdır, resmiy diplomlar degil.

## Mahremiyet ve şebeke

- **Saqlav:** `localStorage`nıñ yalğız qullanuvı (açqıç `exploratoriieco.jurnal-v1`) günceniñ ihtiyariy nusxasıdır, yalğız "Günceni bu cihazda saqla" işaretlengende faal; sessionStorage yaki IndexedDB yoq. Günce (işaretsiz), netijeler, lugat notları ve kriptografik kimlik yalğız hafızada yaşay ve sayfa yañıdan yüklengende yoq ola, ihraç etilmegen sürece.
- **Şebeke:** sayfa haricî skriptler, şriftler yaki resimler yüklemey ve analitikası yoq. Yalğız şebeke isteği qullanıcınıñ talabı ile: "Dosya bütünligini tekşer" düymesi dosyanı berilgen adresten yañıdan oquy. Aşağıdaki bağlantılar (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) yalğız basılğanda açıla.
- Brauzer ruhsatları yalğız areket üzerine sorala: yer (GPS), yönelim/pusula, nutuq sintezi, dosya paylaşuvı.

## Yerli / oflayn qullanuv

`index.html` dosyasını endiriñiz ve brauzerde açıñız. İlova internetsiz çalışa; doğrudan diskten açılğan dosyalar içün bütünlik tekşerüvi brauzer tarafından bloklanabile (bu halda ilova bir haber kösterir).

## Lisenziya

MIT — `LICENSE` dosyasına baqıñız. © 2026 Alexandru-Ionuț Chiuță (Alexio). Dosyağa kirgen üçünci taraf kütüphaneleri öz lisenziyalarını saqlay.

## Denetleme

Denetleme: 2026-10-10 — Playwright ve axe-core ile tekşerildi (bütün 20 bölüm, eki tema); `localStorage` yoq; günce ve ithal `<img onerror>` ile sınaldı (qaçırıldı). Tüzetildi: "Kündüz" temasında körünmegen sarlavhalar (açıq zemin üstünde aq metin), qontrast, lugatta yaramaz tarif tizmesi.

## Aqiqiy qodnıñ içinde neler bar (aqiqiy qodnan)

- **Yerleştirilgen malümat:** 14 taksonlar (âlem → aile), 14 iz türü, 12 quş avazı (sintezlengen sesler, yazılar degil), 12 flora ve 18 fauna saha türü (sütemizgenler, quşlar, sürüngenler, omırtqasızlar, balıqlar), 13 milliy park, 70 lugat termini, 8 nişan ve 13 kategoriyada 65 viktorina suali (SM-2 aralıqlı tekrar).
- **Hesaplayıcılar ve aletler (§11):** Shannon–Wiener indeksi, Maidenhead locator, azimut ve mesafe, irtifa ile havanıñ soyuması, yolculıqnıñ karbon izi, karbon tutulması (yaş ve yetişken orman), kün doğuvı/batuvı ve ay fazası, Beaufort şkalası (qaynaq), transekt yaki sahada yoğunlıq.
- Yuqarıdaki raqamlar `index.html` içindeki malümattan sayıldı; mezmun maariflidir ve arayüz romen tilindedir (uzun metinler içün ihtiyariy maşina tercimesi ile).

## Bağlı: FieldObserver ve VietAR

Aynı müellifniñ bağlı ilovaları (birleştirilmegen): [FieldObserver](https://chiuta.github.io/FieldObserver/) — saha közetüv güncesi, oflayn, tek dosyada; [VietAR](https://chiuta.github.io/VietAR/) — fotoğraftan, kameradan yaki sesten areketli ve ösümlikler tanığan ayrı ilova (Romaniya taksonları). README'deki ve rehberdeki bağlantılar yalğız basılğanda açıla; rehber şebeke istekleri yapmay.

## Tarih / Deñişiklik jurnalı
- **2.0.1 — 2026-10-27:** aqiqiy malümat ve hesaplayıcılardan açıq tasvir (meta, manifest, app.json, README); FieldObserver ve VietAR içün "bağlı" notları (rehberde ve README'de); Vaziyet/Oflayn satırları; CHANGELOG.md (evelki: v2.0.0).

### 1.2.9 — 2026-10-23

- Tüzetme: aralıqlı tekrar ilerleyişiniñ ithalı endi sayılı maydanlarnı (ef/reps/interval/due) tekşere ve doğru ≤ cevaplanğan ile sıñırlay; CSP haşı yañıdan hesaplandı.

### 1.2.8 — 2026-10-23
- Saqlav açqıçları endi ilova ön ekini taşıy (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); bar olğan malümatlar (til, ihtiyariy günce nusxası) başlanğanda avtomatik köçürile, ve eski `.fff.json` nusxaları ögünü ithal etilebile.
- fff-kit 1.2.0: ön eksiz saqlav tüzetildi.
- Yerli alert/confirm/prompt erişilir, tercime etilgen FFF.dialog pencereleri ile almaştırıldı (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: tokunuv nişanları ve eñ az metin ölçüsi. Ilovada tokunuv nişanları/metin tüzetildi.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: 600 000 tekrarlı PBKDF2, clickjacking'ge qarşı qorçalav.

### 1.2.4 — 2026-10-22
- Yedi bloklayıcı brauzer penceresi (kimlik, geolokatsiya ve viktorinanı sıfırlav haberleri ve tasdığı) tercime etilgen modal pencerelerge almaştırıldı (8 til).
- Erişilirlik: sayfa başına tam bir H1 (körünmez sarlavha daima açıq; bezek qahraman sarlavhası ekran oquvcılarından gizlengen); sekiz ithal dosyası maydanınıñ ekran oquvcıları tarafından añdırılğan adları bar.
- Qahraman sarlavhasınıñ deşifrlev animatsiyası endi eñ çoq 0,7 s aqiqiy vaqıt süre (yavaş cihazlarda qarışıq qalıp qala edi) ve sarlavha açıq temada yetarlı qontrastqa saip (qara mürekkep).
- Mobil: kiçik metin (altlıq, hata bildirüv bağlantıları, qahraman yazıları, tema düymeleri) eñ az 12 px.

### 1.2.3 — 2026-10-22
- Tercime tüzetmesi: şeffaflıq panelindeki tasvir (ve ad) endi arayüz tilini taqip ete.

### 1.2.2 — 2026-10-22
- Tercime tüzetmesi: avaz talimcisindeki quş avazı tasvirleri, sayfa serlevhası ve ilovadaki tarih endi arayüz tilini taqip ete.

- v1.1.0 — 2026-10-14: fff-kit (Şeffaflıq + birleşik yedek nusxa, günce daħil). Mezmun ve aralıqlı tekrar deñişmedi.

- 1.0.4 — 2026-10-12: sürüm ve soñki yañartma tarihi ilovada kösterile (aqiqiy mezmun soñki sefer 2026-08-06 tarihinde tekşerildi; ANANP → ANMAP qayta teşkilatı 11.10.2026 tarihinde internet qıdırıvı ile qayta tasdıqlandı).
- v1.0.3: **günceniñ cihazda ihtiyariy saqlanuvı** (§13'te işaret qutusı, kelişim boyunca ögrenilgen; `localStorage`, açqıç `exploratorii-eco-jurnal-v1`, ortaq cihazlar içün ihtar ile; işaretni çıqarmaq nusxanı sile; faal olğanda sayfadan çıqıv ihtarı çıqmay); **günce ithalı bar olğan aynı közetüvlerni atlay** (qayta ithalda kopiyalanuv yoq). CSP haşı yañıdan hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlâl.
- v1.0.2: bütün rehberde qıdırıv; ihraç etilmegen közetüvler ile sayfadan çıqqanda ihtar (+ güncede "ihraç etilmegen/ihraç etilgen" köstergiçi); ilk tema `prefers-color-scheme`'ni taqip ete. CSP haşı yañıdan hesaplandı; axe-core = eki temada, 1280 ve 360 px'te 0 ihlâl.
- v1.0.1: Shannon–Wiener hesaplayıcısı aldan toldurılğan nümune ile başlay (kayın, ak çam, çam, gürgen, çınar) ve H′'nı başından köstere.
- Qahramandaki kategoriya çubuğu mobilde satırğa köçe (yazılar endi yapışmay); añlatqan sayfanıñ qırıntıları dar ekranlarda 20 px'ke azaltıldı.
- Üst panel `<header>`dir, altlıq sarlavhaları h2; CSP siyaseti qoşuldı (bütünlik tekşerüvi içün `connect-src 'self'`). axe-core = 1280 ve 360 px'te 0 ihlâl.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Altlıqtan ilova Centrul STRING (CSPCF)'e bağlana. Aloqa: alexio@trom.tf

## Hulâsa

Exploratorii Eco — tek dosyalı, romen tilli saha tabiatşınası ansiklopediyası: 20 bölüm, hesaplayıcılar (Shannon–Wiener indeksi, Maidenhead locator, azimut, havanıñ soyuma gradienti, karbon), JSON ihraç/ithalı ile saha güncesi, viktorina ve yerli yaratılğan imzalı şahadetnameler (ECDSA). Brauzer saqlavını qullanmay (malümatlar ihraç etilmegen sürece sayfa qayta yüklengende yoq ola) ve ihtiyariy dosya bütünligi tekşerüvinden başqa şebeke istekleri yapmay. MIT lisenziyası.
