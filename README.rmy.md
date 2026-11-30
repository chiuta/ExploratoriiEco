# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.1.3 · **Ultima nevidisarin:** 2026-11-22

**Statusi:** stabilo · **Offline:** sa

Chibi le interfaçaki: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

E enciklopedia le eksploratoresko pe teren: jekh vodici pe e natura, jekh jurnalo le dikhimasko thaj instrumentura pe teren ando jekh HTML-fişieri.

**Online:** https://chiuta.github.io/ExploratoriiEco/

![Skrinshoto](screenshot.en.png)

## So si

Jekh kompleto vodici te explorines e natura, ande 20 sekţii (§0–§19): klasifikarin le trajosko, simnuri thaj pekhibena, gilea thaj vikhimata, le biomurja le Românjako, metodurja le dikhimasko, flora thaj fauna pe teren, echipamento, kalkulatoruri, procedurja pe teren, jurnalo thaj citizen science, etika (Leave No Trace), insigniji, urgentsiji, zonje arakhline, jekh kvizo le gnosijengo thaj jekh glosaro A–Z. O sarbaripen si educativo; ando importante hotărârja (intrarin ande zonje arakhline, specii strikt arakhle, urgentsiji) e aplikaţia bićhalel ko ANMAP thaj Salvamont România sar autoritari-źrodla.

## Funkţiji

- Navigarin pe sekţii andar o meniu katar o rig (☰ pe mobilo); tema **Rat / Dies** (le butonurja ☾ / ☀; kana phravel ptheski, nasulel e sistemosko preferinca).
- **Rodimos ando vodici** (o meniu katar o rig): rodel ando sa o teksto le 20 sekţiengo, bi diakritiko (sar "bufnita", "Shannon"); filtrinel o meniu, Enter phravel e sekţia ki mištardini, Esc čhinel o than.
- **Kalkulatoruri thaj instrumentura** (§11): o indekso le biodiversitetosko Shannon–Wiener, o lokatori Maidenhead, o azimuto thaj e distanca ko ţelo (le trajutne kompasosa, te o aparato sikavel les), o ladjaripen le vazdesko le inalţimasa, o carbon footprint le drumoskero, o carbon sequestration le kaštenca. O kalkulurja kerdon lokalo, ande e pagina.
- **Trenero le vikhimatengo** (§4): sintetizime tonurja (na čačipnaske zapisurja) te pherdon pe pale-pićhardo-forme, thaj e vorba le zvukosko nav pe glaso pe browseroski sintezo le vorbako, te si.
- **Jurnalo pe teren** (§13): ćhiv dikhimata (specia, numero, data, ora, than, sjelimos, notiţe), le thanesa pherdo katar o GPS kana mangel; eksporto thaj importo `.json`, ćhidipen sar fişieri. O numaratori sikavel "naeksportime" dži kaj si eksportime, thaj kana džal avri andar e pagina le naeksportime dikhimatenca o browseri phučel konfirmarin (o jurnalo na ristil ando browseri te na markines "Ker o jurnalo pe kava aparato").
- **Kvizo le gnosijengo** (§18): hazardno modo vaj pe kategoriji, skori, progreso pe kategoriji le eksportosa/importosa.
- **Lokalo identitetos thaj certifikatura**: kerdipen jekh ECDSA P-256 ključ ando browseri, jekh pesko-semnime certifikato le sikavde kategorijengo (minimum 80% čače thaj 5 pučhimata pe kategoria), verifikarin, "martoro", anulinipen. Naj oficialo diploma.
- **Glosaro A–Z** le rodimasa thaj peske notiţenca (eksporto/importo).
- Insigniji kalkulime andar o jurnalo thaj andar o kvizo le gnosijengo, so i pagina si phravdi.
- **Ćhapin e akanutni sekţia**, modo pe sa o ekrano pe kvizo, jekh buton "Phen jekh greşala" (phravel o formulari GitHub issues).
- **Verifikarin e integritate le fişierosko**: kana mangel, kalkulinel o SHA-256 le fişierosko le servime.

## Neve funkţiji (v1.1.0, 14 oktombri 2026)

Ni si neve funkţiji le sikljovimasko ande kadava versia: **o spaced repetition si dejapre** (e sekţia Kvizo le gnosijengo, SM-2 le eksportosa/importosa) thaj na sas dupliko. O pherdipen si o kit tela; o backup si le **jurnalo le dikhimasko** te ţinen les pe aparato (`exploratorii-eco-jurnal-v1`).

### Transparenca thaj backup (fff-kit)

Jekh klik (vaj Enter) pe e sikavdi versia (`v 1.1.0 · 2026-10-14`) phravel e fereastra "Transparenca": le deklarime network-hostura (0 avrutne cererja), le ključa le lokalo ristipaskere le mărimenca, le API-ja so ixarde, e mărima thaj o SHA-256 le fişierosko (le verifikatoresa pe jekh fişieri skinuto) thaj o **backup** le datengo le aplikaţiako ando jekh `.fff.json` fişieri (opţional kriptuime le parolasa, AES-GCM 256 / PBKDF2; e parola ni ristil te sasti), importo le konfirmarinasa thaj šhutipen le datengo le aplikaţiako. O kit (`fff-kit`, moduluri: core, label, bundle) si pherdo ando `index.html`, ni kerel network-cererja thaj ni badol le datenge so si; bi leste e aplikaţia kerel buti isto. O jurnalo šaj te ćhivel thana thaj personalo dikhimata: ixar "Eksporto kriptuime" le fişierenge so phiren. O tekstura le kitosko si ande 8 ćhiba (ro, en, fr, it, es, pt, hu, de); **le terdžumata fr/it/es/pt/hu/de si kerde katar mašina thaj ni si verifikime katar nativo vakeritorja**. O interfaça e aplikaţiako ačhel ando romanes.

## Vodici le ixarutnesko

1. Phrav e pagina thaj ćhin jekh sekţia andar o meniu pe o ćhang.
2. Pe o jurnalo, dža ko "§13 Jurnalo & citizen science", pher le thana thaj ćhin **+ Ćhiv dikhimos**; pale **💾 Eksporto (.json)** te ţines o datura.
3. Te lel pale o jurnalo, ćhin **📂 Importo** thaj ćhin o fişieri eksportime maj anglal.
4. Pe o kalkulatoruri, dža ko "§11 Kalkulatoruri & instrumentura"; le butonurja "📍 Ixar mo than" phučen le browserosko lićenca pe lokalizacia.
5. Ando "§18 Kvizo le gnosijengo" ćhin jekh kategoria vaj dikh dejapre; **💾 Eksporto progreso** thaj **📂 Importo progreso** ţinen le rezultaturja maškar le avipena.
6. Pe jekh certifikato: **🔑 Kher identiteta**, pale **📜 Kher certifikato**; eksporti e identiteta sar backup.
7. Badol e tema le **☾ Rat / ☀ Dies**; ćhap e akanutni sekţia le **🖨️ Ćhapin e akanutni sekţia**.

## Phiravipen

Educativo/orientativo sarbaripen. E sekţiji pe urgentsiji, sapa, krisnitura, gribi thaj rukhipen ni thovel o kursi le arakhimaskiro-ajutori, o medikalo sfato vaj e autoritatenge (112, Salvamont, ANMAP); rukhipen thaj gribi našti te xan pe o vodici. E aplikaţia sikavel jekh notiţa ko isto ţelo ando thaj tele pe e pagina. Le "certifikatura" kerde si pesko-semnime dokazuri le teskere progresoskere, na oficialo diplomi.

## Privatnost thaj network

- **Ristipen:** o jekhto ixaripen le `localStorage` (ključ `exploratoriieco.jurnal-v1`) si e opţionalo kopia le jurnalosko, aktivo numa te markines "Ker o jurnalo pe kava aparato"; ni sessionStorage ni IndexedDB. O jurnalo (bi markinipen), le skurja, le notiţe le glosarosko thaj e kriptografiko identiteta train numa ande memoria thaj našen kana e pagina phravel pale, te na eksportines len.
- **Network:** e pagina ni ladel avrutne skripturja, fonturja vaj imaginja thaj ni si laće analitika. O jekhto network-cerere si pe kamipen le ixarutnesko: o buton "Verifikarin e integritate le fişierosko" pale čitil o fişieri andar e adresa katar si servime. Le linkurja katar tele (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) phrasen numa pe klik.
- Le browserosko lićenci si mangle numa pe aktia: lokalizacia (GPS), orientacia/kompaso, sintezo le vorbako, ćhidipen le fişierengo.

## Lokalo / offline ixaripen

Skin o `index.html` thaj phrav les ando browseri. E aplikaţia kerel buti bi internetosko; e verifikarin e integritate šaj te blokisardjol katar o browseri pe fişierurja phrade direkto andar o disko (e aplikaţia sikavel jekh mesajo ando kava ćhimo).

## Licenca

MIT — dikh o fişieri `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Sa o librariji katar trito rig so si ande fişieri ţinen peskere licenci.

## Audito

Audito: 2026-10-10 — verifikime le Playwright thaj axe-core (sa le 20 sekţiji, le duj temi); bi `localStorage`; o jurnalo thaj o importo ćerde le `<img onerror>` (escapuime). Ćerdi o ristipen: nevidime titluri ande tema "Dies" (parno teksto pe parno fonto), kontrasto, jekh nevalidno list le definiţiengo ando glosaro.

## So ćhivel ando, konkreto (andar o čačo kodo)

- **Datura ande:** 14 taxoni (kraljipen → familia), 14 sorta simnura, 12 vikhimata le čiriklengo (sintetizime tonurja, na zapisurja), 12 flora thaj 18 fauna specii pe teren (sisavci, čiriklja, kurme, bi-ruvja džandle, mačhe), 13 nacionale parkuri, 70 termenura ando glosaro, 8 insigniji thaj 65 pučhimata ando kvizo ande 13 kategoriji (spaced repetition SM-2).
- **Kalkulatoruri thaj instrumentura (§11):** indekso Shannon–Wiener, lokatori Maidenhead, azimuto thaj distanca, ladjaripen le vazdesko le inalţimasa, carbon footprint le drumoskero, carbon sequestration (terno vs. phuro vešo), ano/kheravipen le kamesko thaj e fazo le čhonesko, e skala Beaufort (referenca), densitate pe jekh transekto vaj parcela.
- Le numerura opral si ginde andar o datura ando `index.html`; o sarbaripen si educativo thaj o interfaça si ando romanes (le opţionalo mašinako terdžumo le lungone teksturengo).

## Dikh vi: FieldObserver thaj VietAR

Phrale aplikaţiji le jekhe autoriskere (na jekhdine): [FieldObserver](https://chiuta.github.io/FieldObserver/) — jekh jurnalo le dikhimasko pe teren, offline, ando jekh fişieri; [VietAR](https://chiuta.github.io/VietAR/) — jekh aveski aplikaţia so pindžarel džuvlen thaj rukhipen andar jekh fotografia, e kamera vaj o zvuko (taxoni le Românjako). Le linkurja ando README thaj ando vodici phrasen numa pe klik; o vodici ni kerel network-cererja.

## Istoria / Changelog
- **2.0.1 — 2026-10-27:** konkreto zorakeripen (meta, manifest, app.json, README) andar o čačo datura thaj kalkulatoruri; notiţe "dikh vi" pe FieldObserver thaj VietAR (ando vodici thaj ando README); rindi Statusi/Offline; CHANGELOG.md (anglal: v2.0.0).

### 1.2.9 — 2026-10-23

- Zorakeripen: o importo le progresosko le spaced repetition akana verifikinel le numeriko thana (ef/reps/interval/due) thaj limitinel correct ≤ answered; o CSP hash kalkulime pale.

### 1.2.8 — 2026-10-23
- Le ključa le ristipaskere akana ixaren o prefikso le aplikaţiako (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); le datura so si (ćhib, opţionalo kopia le jurnalosko) si miģrime automatiko ko startosko, thaj le phurane `.fff.json` kopiji šaj te importin pale.
- fff-kit 1.2.0: zorakerdo le ristipen bi prefikso
- Le nativo alert/confirm/prompt si ćhide le accesibilo, terdžume FFF.dialog dialogurenca (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: ţeluri le ćhoibasko thaj minimumo mărima le teksto. Ţeluri/teksto zorakerde ando aplikaţia.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600.000 iteraţijenca, arakhimos pe clickjacking.

### 1.2.4 — 2026-10-22
- Le efta blokime browserosko dialogura (identiteta, lokalizacia thaj alerturja le anulinipasko le kvizosko thaj konfirmarin) si ćhide le terdžume modalo dialogurenca (8 ćhiba).
- Accesibilitate: čačes jekh H1 pe pagina (o vizualo garavdo titlu si sempre ekspuno; o dekorativo titlu hero si garavdo katar e čitime-ekranurja); le oxto importo fişieri-thana si le nava so phenen le čitime-ekranurja.
- O hero titlu-decode animaţia akana ţinel maximum 0,7 s čačo vaxt (ačhelas pherdino-ćhoro pe zurale-ne aparatura) thaj o titlu si le doluno kontrasto (kalo čherno) ando parnipasko tema.
- Mobilo: cino teksto (futer, linkurja le raportosko, hero etiketi, tema butonurja) si minimum 12 px.

### 1.2.3 — 2026-10-22
- Terdžumasko zorakeripen: e dešcripcia (thaj o nav) ando panelo le transparencako ni nasulel e chiba le interfaçako.

### 1.2.2 — 2026-10-22
- Terdžumasko zorakeripen: le dešcripcie le čiriklengo gilengo ando trenero le vikhimatengo, o titlu le paginako thaj e istoria andi aplikaţia akana nasulen e ćhib le interfaçako.

- v1.1.0 — 2026-10-14: fff-kit (Transparenca + jekhdino backup, le jurnalosa). O sarbaripen thaj o spaced repetition ni badole.

- 1.0.4 — 2026-10-12: e versia thaj e data le ultimo nevidisaripen sikavdon ando aplikaţia (faktualo sarbaripen verifikime ko ultimo drom ko 2026-08-06; e reorganizarin ANANP → ANMAP konfirmime pale katar rodimos ando web ko 11.10.2026).
- v1.0.3: **opţionalo ţinipen le jurnalosko pe aparato** (checkbox ando §13, na aktivo le kamlipnaske; `localStorage`, ključ `exploratorii-eco-jurnal-v1`, le phiravipnaha pe aparatura le but manušengo; te anes avri o markinipen šhudel e kopia; kana si aktivo, o phiravipen kana džas avri andar e pagina ni sikavdjol); **o importo le jurnalosko ćhordel le jekhe dikhimata so si dejapre** (ni dupliko-ripen pale importo). CSP hash rekalkulime; axe-core = 0 violaţiji pe 1280 thaj 360 px.
- v1.0.2: rodimos pe sa o vodici; jekh phiravipen kana džas avri andar e pagina le naeksportime dikhimatenca (+ jekh indikatori "naeksportime/eksportime" ando jurnalo); e primo tema nasulel `prefers-color-scheme`. CSP hash rekalkulime; axe-core = 0 violaţiji pe 1280 thaj 360 px, ande duj temi.
- v1.0.1: o kalkulatori Shannon–Wiener startil jekh daba-pherdo ekzemplo (buko, brado, molidi, gorun, sikomori) thaj sikavel H′ katar o začetko.
- E bara le kategorijengi ando hero phiravel pe mobilo (le etiketi ni pošimen pale); le marginji le startoskere paginake si cinjardi ko 20 px pe cine ekrani.
- E opral bara si `<header>`, le titluri le futerosko si h2; si ćhivdi jekh CSP politika (`connect-src 'self'` pe verifikarin e integritate). axe-core = 0 violaţiji pe 1280 thaj 360 px.

## Autoro

Alexio — Alexandru-Ionuț Chiuță. Andar o futer, e aplikaţia linkil ko Centrul STRING (CSPCF). Kontakto: alexio@trom.tf

## Rezumato

Exploratorii Eco si jekh enciklopedia ando jekh fişieri, ando romanes, le naturalistosko pe teren: 20 sekţiji, kalkulatoruri (indekso Shannon–Wiener, lokatori Maidenhead, azimuto, lapse rate, carbon), jekh jurnalo pe teren le JSON eksportosa/importosa, jekh kvizo thaj lokalo kerde semnime certifikatura (ECDSA). Ni ixarel browserosko ristipen (e stare našel pe reload te na eksportines) thaj ni kerel network-cererja avri katar jekh opţionalo verifikarin e integritate le fişierosko. Licencime MIT.
