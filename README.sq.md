# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.1.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Pa internet (offline):** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Enciklopedia e eksploruesit në terren: një udhëzues natyre, një ditar vëzhgimi dhe mjete terreni në një skedar të vetëm HTML.

**Drejtpërdrejt:** https://chiuta.github.io/ExploratoriiEco/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Një udhëzues i plotë për eksplorimin e natyrës, në 20 seksione (§0–§19): klasifikimi i jetës, shenjat dhe gjurmët, këngët dhe thirrjet, biomet e Rumanisë, metodat e vëzhgimit, flora dhe fauna e terrenit, pajisjet, llogaritësit, procedurat në terren, ditari dhe shkenca qytetare, etika (Leave No Trace), distinktivët, emergjencat, zonat e mbrojtura, një kuiz njohurish dhe një fjalor A–Z. Përmbajtja është edukative; për vendime të rëndësishme (hyrja në zona të mbrojtura, specie rreptësisht të mbrojtura, emergjenca) aplikacioni referon ANMAP dhe Salvamont România si burime autoritare.

## Veçoritë

- Navigim sipas seksionit nga menuja anësore (☰ në celular); tema **Natë / Ditë** (butonat ☾ / ☀; në hapjen e parë ndjek preferencën e sistemit).
- **Kërkim në udhëzues** (menuja anësore): kërkon në tekstin e plotë të 20 seksioneve, pa diakritikë (p.sh. "bufnita", "Shannon"); filtron menunë, Enter hap seksionin më të përshtatshëm, Esc pastron fushën.
- **Llogaritës dhe mjete** (§11): indeksi i biodiversitetit Shannon–Wiener, lokatori Maidenhead, azimuti dhe distanca deri te një objektiv (me busull të drejtpërdrejtë, nëse pajisja e mbështet), ftohja e ajrit me lartësinë, gjurma e karbonit e një udhëtimi, sekuestrimi i karbonit për pemët. Llogaritjet bëhen lokalisht, brenda faqes.
- **Stërvitësi i thirrjeve** (§4): tone të sintetizuara (jo regjistrime reale) për njohjen e disa modeleve, plus leximi me zë i emrit onomatopeik përmes sintezës së të folurit të shfletuesit, nëse është e disponueshme.
- **Ditari i terrenit** (§13): shtoni vëzhgime (specia, numri, data, ora, vendi, sjellja, shënime), me vendin e plotësuar nga GPS-ja me kërkesë; eksport dhe import `.json`, ndarje si skedar. Numëruesi tregon "i paeksportuar" deri sa të eksportohet, dhe kur largoheni nga faqja me vëzhgime të paeksportuara shfletuesi kërkon konfirmim (ditari nuk ruhet në shfletues, përveç nëse shënoni "Ruaje ditarin në këtë pajisje").
- **Kuizi i njohurive** (§18): mënyrë e rastësishme ose sipas kategorisë, pikët, progresi sipas kategorisë me eksport/import.
- **Identitet lokal dhe certifikata**: gjenerimi i një çelësi ECDSA P-256 në shfletues, një certifikatë e vetënënshkruar e kategorive të zotëruara (të paktën 80% përgjigje të sakta dhe 5 pyetje për kategori), verifikim, "dëshmitar", revokim. Nuk është diplomë zyrtare.
- **Fjalor A–Z** me kërkim dhe shënimet tuaja (eksport/import).
- Distinktivë të llogaritur nga ditari dhe nga kuizi i njohurive, ndërsa faqja është e hapur.
- **Printoni seksionin aktual**, mënyra me ekran të plotë për kuizin, një buton "Raportoni një gabim" (hap formularin e çështjeve në GitHub).
- **Kontrolli i integritetit të skedarit**: me kërkesë, llogarit SHA-256 të skedarit të shërbyer.

## Veçori të reja (v1.1.0, 14 tetor 2026)

Pa veçori të reja mësimi në këtë version: **përsëritja e hapësuar ekziston tashmë** (seksioni Kuizi i njohurive, SM-2 me eksport/import) dhe nuk u dyfishua. Shtesa është kiti më poshtë; kopja rezervë përfshin **ditarin e vëzhgimeve** nëse e keni mbajtur në pajisje (`exploratorii-eco-jurnal-v1`).

### Transparenca dhe kopja rezervë (fff-kit)

Një klikim (ose Enter) mbi versionin e shfaqur (`v 1.1.0 · 2026-10-14`) hap dritaren "Transparenca": hostet e rrjetit të deklaruara (0 kërkesa të jashtme), çelësat e ruajtjes lokale me madhësitë, API-të e përdorura, madhësia dhe SHA-256 e skedarit (me një verifikues për një skedar të shkarkuar) dhe **kopja rezervë** e të dhënave të aplikacionit në një skedar `.fff.json` (opsionalisht e enkriptuar me fjalëkalim, AES-GCM 256 / PBKDF2; fjalëkalimi nuk mund të rikthehet), importim me konfirmim dhe fshirje e të dhënave të aplikacionit. Kiti (`fff-kit`, modulet: core, label, bundle) është ngjitur në `index.html`, nuk bën kërkesa rrjeti dhe nuk ndryshon të dhënat ekzistuese; pa të, aplikacioni funksionon njëlloj. Ditari mund të përmbajë vendndodhje dhe vëzhgime personale: përdorni "Eksporto të enkriptuar" për skedarët që qarkullojnë. Tekstet e kitit janë në 8 gjuhë (ro, en, fr, it, es, pt, hu, de); **përkthimet fr/it/es/pt/hu/de janë të gjeneruara nga makina dhe nuk janë kontrolluar nga folës amtarë**. Ndërfaqja e vetë aplikacionit mbetet në rumanisht.

## Udhëzues përdorimi

1. Hapni faqen dhe zgjidhni një seksion nga menuja në të majtë.
2. Për ditarin, shkoni te "§13 Ditari & shkenca qytetare", plotësoni fushat dhe shtypni **+ Shto vëzhgim**; pastaj **💾 Eksporto (.json)** për të ruajtur të dhënat.
3. Për të vazhduar ditarin, shtypni **📂 Importo** dhe zgjidhni skedarin e eksportuar më parë.
4. Për llogaritësit, shkoni te "§11 Llogaritës & mjete"; butonat "📍 Përdor vendndodhjen time" kërkojnë lejen e vendndodhjes së shfletuesit.
5. Te "§18 Kuizi i njohurive" zgjidhni një kategori ose përgjigjuni drejtpërdrejt; **💾 Eksporto progresin** dhe **📂 Importo progresin** ruajnë rezultatet mes vizitave.
6. Për një certifikatë: **🔑 Gjenero identitetin**, pastaj **📜 Gjenero certifikatën**; eksportoni identitetin si kopje rezervë.
7. Ndryshoni temën me **☾ Natë / ☀ Ditë**; printoni seksionin aktual me **🖨️ Printo seksionin aktual**.

## Paralajmërim

Përmbajtje edukative/orientuese. Seksionet mbi emergjencat, gjarpërinjtë, rriqrat, kërpudhat dhe bimët nuk zëvendësojnë një kurs ndihme së shpejtë, këshillën mjekësore ose autoritetet (112, Salvamont, ANMAP); bimët dhe kërpudhat nuk duhen ngrënë mbi bazën e udhëzuesit. Aplikacioni shfaq një shënim me të njëjtin kuptim në fund të faqes. "Certifikatat" e gjeneruara janë prova të vetënënshkruara të progresit tuaj, jo diploma zyrtare.

## Privatësia dhe rrjeti

- **Ruajtja:** përdorimi i vetëm i `localStorage` (çelësi `exploratoriieco.jurnal-v1`) është kopja opsionale e ditarit, aktive vetëm nëse shënoni "Ruaje ditarin në këtë pajisje"; pa sessionStorage ose IndexedDB. Ditari (pa shenjën), pikët, shënimet e fjalorit dhe identiteti kriptografik jetojnë vetëm në memorie dhe zhduken kur faqja ringarkohet, përveç nëse i eksportoni.
- **Rrjeti:** faqja nuk ngarkon skripte, shkronja ose imazhe të jashtme dhe nuk ka analitikë. Kërkesa e vetme e rrjetit bëhet me kërkesë të përdoruesit: butoni "Kontrollo integritetin e skedarit" rilexon skedarin nga adresa nga e cila shërbehet. Lidhjet e fundit të faqes (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) hapen vetëm me klikim.
- Lejet e shfletuesit kërkohen vetëm gjatë veprimit: vendndodhja (GPS), orientimi/busulla, sinteza e të folurit, ndarja e skedarëve.

## Përdorim lokal / pa internet

Shkarkoni `index.html` dhe hapeni në një shfletues. Aplikacioni funksionon pa internet; kontrolli i integritetit mund të bllokohet nga shfletuesi për skedarët e hapur drejtpërdrejt nga disku (aplikacioni shfaq një mesazh në atë rast).

## Licenca

MIT — shihni skedarin `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Çdo bibliotekë e palëve të treta e përfshirë në skedar mban licencat e veta.

## Auditimi

Auditimi: 2026-10-10 — verifikuar me Playwright dhe axe-core (të 20 seksionet, të dyja temat); pa `localStorage`; ditari dhe importi të testuar me `<img onerror>` (të escape-uar). Korrigjuar: titujt e padukshëm në temën "Ditë" (tekst i bardhë mbi sfond të çelët), kontrasti, një listë përkufizimesh e pavlefshme në fjalor.

## Çfarë përmban, konkretisht (nga kodi real)

- **Të dhëna të integruara:** 14 taksone (mbretëria → familja), 14 lloje gjurmësh, 12 thirrje zogjsh (tone të sintetizuara, jo regjistrime), 12 specie flore dhe 18 specie faune terreni (gjitarë, zogj, zvarranikë, jovertebrorë, peshq), 13 parqe kombëtare, 70 terma fjalori, 8 distinktivë dhe 65 pyetje kuizi në 13 kategori (përsëritje e hapësuar SM-2).
- **Llogaritës dhe mjete (§11):** indeksi Shannon–Wiener, lokatori Maidenhead, azimuti dhe distanca, ftohja e ajrit me lartësinë, gjurma e karbonit e udhëtimit, sekuestrimi i karbonit (pyll i ri kundrejt pyllit të pjekur), lindja/perëndimi i diellit dhe fazat e hënës, shkalla Beaufort (referencë), dendësia në një transekt ose parcelë.
- Shifrat e mësipërme janë numëruar nga të dhënat në `index.html`; përmbajtja është edukative dhe ndërfaqja është në rumanisht (me përkthim opsional makinerik të teksteve të gjata).

## Shihni gjithashtu: FieldObserver dhe VietAR

Aplikacione të lidhura nga i njëjti autor (të papërfshira): [FieldObserver](https://chiuta.github.io/FieldObserver/) — një ditar vëzhgimi në terren, offline, në një skedar të vetëm; [VietAR](https://chiuta.github.io/VietAR/) — një aplikacion i veçantë që njeh kafshë dhe bimë nga një foto, kamera ose zëri (taksonet e Rumanisë). Lidhjet në README dhe në udhëzues hapen vetëm me klikim; udhëzuesi nuk bën kërkesa rrjeti.

## Historiku / Ditari i ndryshimeve
- **2.0.1 — 2026-10-27:** përshkrim konkret (meta, manifest, app.json, README) nga të dhënat dhe llogaritësit realë; shënime "shihni gjithashtu" për FieldObserver dhe VietAR (në udhëzues dhe README); rreshtat Statusi/Offline; CHANGELOG.md (më parë: v2.0.0).

### 1.2.9 — 2026-10-23

- Korrigjim: importi i progresit të përsëritjes së hapësuar tani validon fushat numerike (ef/reps/interval/due) dhe kufizon correct ≤ answered; hashi CSP u rillogarit.

### 1.2.8 — 2026-10-23
- Çelësat e ruajtjes tani mbajnë prefiksin e aplikacionit (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); të dhënat ekzistuese (gjuha, kopja opsionale e ditarit) migrohen automatikisht në nisje, dhe kopjet e vjetra `.fff.json` mund të importohen ende.
- fff-kit 1.2.0: ruajtja pa prefiks u korrigjua
- Alert/confirm/prompt-et natyrë u zëvendësuan me dialogë FFF.dialog të aksesueshëm dhe të përkthyer (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti u korrigjuan në aplikacion.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600,000 përsëritje, mbrojtje kundër clickjacking.

### 1.2.4 — 2026-10-22
- Shtatë dialogët bllokues të shfletuesit (alertet dhe konfirmimet për identitetin, gjeolokalizimin dhe rivendosjen e kuizit) u zëvendësuan me dialogë modalë të përkthyer (8 gjuhë).
- Aksesueshmëria: saktësisht një H1 për faqe (titulli i fshehur vizualisht ekspozohet gjithmonë; titulli dekorativ i hero-s fshihet nga lexuesit e ekranit); tetë fushat e importit të skedarëve kanë emra të shpallur nga lexuesit e ekranit.
- Animacioni i dekodimit të titullit hero tani zgjat më së shumti 0.7 s kohë reale (mbetej i shtrembëruar në pajisje të ngadalta) dhe titulli ka kontrast të mjaftueshëm (bojë e errët) në temën e çelët.
- Celulari: teksti i vogël (fundi i faqes, lidhjet e raportimit, etiketat e hero-s, butonat e temës) është të paktën 12 px.

### 1.2.3 — 2026-10-22
- Korrigjim përkthimi: përshkrimi (dhe emri) në panelin e transparencës tani ndjekin gjuhën e ndërfaqes.

### 1.2.2 — 2026-10-22
- Korrigjim përkthimi: përshkrimet e këngëve të zogjve te stërvitësi i thirrjeve, titulli i faqes dhe historiku brenda aplikacionit tani ndjekin gjuhën e ndërfaqes.

- v1.1.0 — 2026-10-14: fff-kit (Transparenca + kopje rezervë e unifikuar, përfshirë ditarin). Përmbajtja dhe përsëritja e hapësuar nuk ndryshuan.

- 1.0.4 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (përmbajtja faktike u verifikua së fundi më 2026-08-06; riorganizimi ANANP → ANMAP u rikonfirmua me një kërkim në internet më 11.10.2026).
- v1.0.3: **mbajtje opsionale e ditarit në pajisje** (kuti zgjedhjeje te §13, e çaktivizuar si parazgjedhje; `localStorage`, çelësi `exploratorii-eco-jurnal-v1`, me paralajmërim për pajisje të përbashkëta; heqja e shenjës fshin kopjen; kur është aktive, paralajmërimi për largim nga faqja nuk shfaqet më); **importi i ditarit anashkalon vëzhgimet identike që ekzistojnë tashmë** (pa dyfishim në ri-importim). Hashi CSP u rillogarit; axe-core = 0 shkelje në 1280 dhe 360 px.
- v1.0.2: kërkim në të gjithë udhëzuesin; paralajmërim kur largoheni nga faqja me vëzhgime të paeksportuara (+ tregues "i paeksportuar/i eksportuar" në ditar); tema fillestare ndjek `prefers-color-scheme`. Hashi CSP u rillogarit; axe-core = 0 shkelje në 1280 dhe 360 px, në të dyja temat.
- v1.0.1: llogaritësi Shannon–Wiener fillon me një shembull të plotësuar paraprakisht (ahu, bredhi, ladi, shkoza, panja) dhe shfaq H′ që në fillim.
- Shiriti i kategorive në hero zgjatet në rreshta të rinj në celular (etiketat nuk ngjiten më); margjinat e faqes së nisjes ulen në 20 px në ekrane të ngushta.
- Shiriti i sipërm është një `<header>`, titujt e fundit të faqes janë h2; u shtua një politikë CSP (`connect-src 'self'` për kontrollin e integritetit). axe-core = 0 shkelje në 1280 dhe 360 px.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Nga fundi i faqes, aplikacioni lidhet me Centrul STRING (CSPCF). Kontakt: alexio@trom.tf

## Përmbledhje

Exploratorii Eco është një enciklopedi natyralisti terreni në rumanisht, në një skedar të vetëm: 20 seksione, llogaritës (indeksi Shannon–Wiener, lokatori Maidenhead, azimuti, gradienti vertikal i temperaturës, karboni), një ditar terreni me eksport/import JSON, një kuiz dhe certifikata të nënshkruara të gjeneruara lokalisht (ECDSA). Nuk përdor ruajtje të shfletuesit (gjendja humbet me ringarkimin, përveç nëse eksportohet) dhe nuk bën kërkesa rrjeti, përveç një kontrolli opsional të integritetit të skedarit. Licencuar nën MIT.
