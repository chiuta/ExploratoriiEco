# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.1.3 · **Ultima renovatio:** 22 Novembris 2026

**Status:** stabilis · **Sine rete (offline):** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Encyclopaedia exploratoris in agro: ductor naturae, diarium observationum et instrumenta agrestia in uno solo fasciculo HTML.

**In rete:** https://chiuta.github.io/ExploratoriiEco/

![Imago ecrani](screenshot.en.png)

## Quid sit

Ductor plenus ad naturam explorandam, in 20 sectionibus (§0–§19): classificatio vitae, signa et vestigia, cantus et voces, biomata Romaniae, methodi observandi, flora et fauna agrestis, apparatus, calculatores, processus in agro, diarium et scientia civica, ethica (Leave No Trace), insignia, casus subiti, loca tuta, quaestionarium scientiae et glossarium A–Z. Contenta ad discendum spectant; in rebus gravibus (aditus ad loca tuta, species stricte protectae, casus subiti) applicatio ad ANMAP et Salvamont România tamquam fontes auctoritatis remittit.

## Facultates

- Navigatio per sectiones ex tabula laterali (☰ in telephono mobili); thema **Noctis / Diei** (bullae ☾ / ☀; primo aperiendo praeferentiam systematis sequitur).
- **Quaestio in ductore** (tabula lateralis): totum textum 20 sectionum perquirit, sine signis diacriticis (e.g. "bufnita", "Shannon"); tabulam filtrat, Enter sectionem maxime congruentem aperit, Esc campum purgat.
- **Calculatores et instrumenta** (§11): index biodiversitatis Shannon–Wiener, locator Maidenhead, azimuthum et distantia ad metam (cum pyxide nautica viva, si instrumentum eam sustinet), refrigeratio aeris cum altitudine, vestigium carbonis itineris, sequestratio carbonis arborum. Calculationes localiter in pagina fiunt.
- **Exercitator vocum** (§4): soni synthetici (non verae vocum exceptiones) ad quaedam exemplaria agnoscenda, et praeterea lectio alta voce nominis onomatopoeici per synthesin vocis navigatri, si praesto est.
- **Diarium agreste** (§13): observationes additis (species, numerus, dies, hora, locus, mores, notae), loco ex GPS postulatu impleto; exportatio et importatio `.json`, communicatio ut fasciculi. Numerator "non exportatum" ostendit donec exportetur, et cum pagina relinquitur cum observationibus non exportatis, navigatrum confirmationem petit (diarium in navigatro non servatur nisi "Diarium in hoc instrumento servare" signaveris).
- **Quaestionarium scientiae** (§18): modus fortuitus vel per categoriam, puncta, progressus per categoriam cum exportatione/importatione.
- **Identitas localis et testimonia**: generatio clavis ECDSA P-256 in navigatro, testimonium a se ipso subscriptum categoriarum perfectarum (saltem 80% responsionum rectarum et 5 quaestiones per categoriam), verificatio, "testis", revocatio. Non est diploma officiale.
- **Glossarium A–Z** cum quaestione et notis tuis (exportatio/importatio).
- Insignia ex diario et ex quaestionario scientiae computata, dum pagina aperta est.
- **Imprimere sectionem praesentem**, modus totius ecrani pro quaestionario, bulla "Errorem nuntiare" (formam quaestionum GitHub aperit).
- **Integritatem fasciculi probare**: postulatu SHA-256 fasciculi praebiti computat.

## Novae facultates (v1.1.0, 14 Octobris 2026)

In hac versione nullae novae facultates discendi: **repetitio intervallata iam exstat** (sectio Quaestionarium scientiae, SM-2 cum exportatione/importatione) nec duplicata est. Additamentum est instrumentarium infra; exemplar subsidiarium **diarium observationum** includit, si in instrumento servavisti (`exploratorii-eco-jurnal-v1`).

### Perspicuitas et exemplar subsidiarium (fff-kit)

Pulsus (vel Enter) in versionem ostensam (`v 1.1.0 · 2026-10-14`) fenestram "Perspicuitas" aperit: hospites retis declarati (0 petitiones externae), claves repositorii localis cum magnitudinibus, API adhibitae, magnitudo et SHA-256 fasciculi (cum verificatore pro fasciculo deposito) et **exemplar subsidiarium** datorum applicationis in fasciculum `.fff.json` (optione cryptatum verbo transitus, AES-GCM 256 / PBKDF2; verbum transitus recuperari non potest), importatio cum confirmatione et deletio datorum applicationis. Instrumentarium (`fff-kit`, moduli: core, label, bundle) in `index.html` insertum est, nullas petitiones retis facit nec data exstantia mutat; sine eo applicatio eodem modo operatur. Diarium loca et observationes privatas continere potest: "Exportare cryptatum" utere pro fasciculis qui circumeunt. Textus instrumentarii in 8 linguis sunt (ro, en, fr, it, es, pt, hu, de); **versiones fr/it/es/pt/hu/de machina generatae sunt nec a nativis loquentibus probatae**. Interfacies ipsius applicationis Romanice manet.

## Ductor usus

1. Paginam aperi et sectionem ex tabula sinistra elige.
2. Pro diario, ad "§13 Diarium & scientia civica" i, campos imple et preme **+ Observationem addere**; deinde **💾 Exportare (.json)** ut data serventur.
3. Ut diarium resumas, preme **📂 Importare** et fasciculum antea exportatum elige.
4. Pro calculatoribus, ad "§11 Calculatores & instrumenta" i; bullae "📍 Locum meum adhibere" licentiam loci a navigatro petunt.
5. In "§18 Quaestionarium scientiae" categoriam elige vel statim responde; **💾 Exportare progressum** et **📂 Importare progressum** eventa inter visitationes servant.
6. Pro testimonio: **🔑 Identitatem generare**, deinde **📜 Testimonium generare**; identitatem tamquam exemplar subsidiarium exporta.
7. Thema muta per **☾ Nox / ☀ Dies**; sectionem praesentem imprime per **🖨️ Imprimere sectionem praesentem**.

## Monitum

Contenta ad discendum/indicativa. Sectiones de casibus subitis, serpentibus, ricinis, fungis et plantis cursum primorum auxiliorum, consilium medicum vel auctoritates (112, Salvamont, ANMAP) non substituunt; plantae et fungi ex ductore non sunt edendi. Applicatio notam eiusdem sententiae in pede paginae ostendit. "Testimonia" generata sunt probationes a se ipsis subscriptae progressus tui, non diplomata officialia.

## Secretum et rete

- **Repositorium:** unus usus `localStorage` (clavis `exploratoriieco.jurnal-v1`) est exemplar diarii optionale, activum tantum si "Diarium in hoc instrumento servare" signaveris; nullum sessionStorage nec IndexedDB. Diarium (sine signo), puncta, notae glossarii et identitas cryptographica in memoria sola vivunt et pagina recarcata evanescunt, nisi ea exportaveris.
- **Rete:** pagina nullas scripturas, litterarum formas vel imagines externas onerat nec analytica habet. Sola petitio retis ad postulatum usoris fit: bulla "Integritatem fasciculi probare" fasciculum ex ipsa inscriptione qua praebetur denuo legit. Nexus in pede (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) solo pulsu aperiuntur.
- Licentiae navigatri tantum in actione petuntur: locus (GPS), orientatio/pyxis nautica, synthesis vocis, communicatio fasciculorum.

## Usus localis / sine rete

`index.html` deposita et in navigatro aperi. Applicatio sine interreti operatur; probatio integritatis a navigatro prohiberi potest pro fasciculis directe e disco apertis (applicatio eo casu nuntium ostendit).

## Licentia

MIT — vide fasciculum `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Quaecumque bibliothecae tertiarum partium in fasciculum inclusae suas licentias servant.

## Recognitio

Recognitio: 2026-10-10 — probatum cum Playwright et axe-core (omnes 20 sectiones, ambo themata); sine `localStorage`; diarium et importatio cum `<img onerror>` probata (evasa). Correcta: tituli invisibiles in themate "Diei" (textus albus in fundo claro), contrastus, index definitionum invalidus in glossario.

## Quid contineat, concrete (ex codice reali)

- **Data inclusa:** 14 taxa (regnum → familia), 14 genera vestigiorum, 12 voces avium (soni synthetici, non exceptiones), 12 species florae et 18 faunae agrestes (mammalia, aves, reptilia, invertebrata, pisces), 13 parci nationales, 70 termini glossarii, 8 insignia et 65 quaestiones quaestionarii in 13 categoriis (repetitio intervallata SM-2).
- **Calculatores et instrumenta (§11):** index Shannon–Wiener, locator Maidenhead, azimuthum et distantia, refrigeratio aeris cum altitudine, vestigium carbonis itineris, sequestratio carbonis (silva iuvenis contra maturam), ortus/occasus solis et phasis lunae, scala Beaufort (referentia), densitas in transecto vel area.
- Numeri supra ex datis in `index.html` numerati sunt; contenta ad discendum spectant et interfacies Romanice est (cum optione translationis machinalis textuum longorum).

## Vide etiam: FieldObserver et VietAR

Applicationes coniunctae eiusdem auctoris (non coniunctae): [FieldObserver](https://chiuta.github.io/FieldObserver/) — diarium observationum in agro, sine rete, in uno fasciculo; [VietAR](https://chiuta.github.io/VietAR/) — applicatio separata quae animalia et plantas ex photographia, camera vel sono agnoscit (taxa Romaniae). Nexus in README et in ductore solo pulsu aperiuntur; ductor nullas petitiones retis facit.

## Historia / Index mutationum
- **2.0.1 — 2026-10-27:** descriptio concreta (meta, manifest, app.json, README) ex datis et calculatoribus realibus; notae "vide etiam" de FieldObserver et VietAR (in ductore et README); lineae Status/Sine rete; CHANGELOG.md (antea: v2.0.0).

### 1.2.9 — 2026-10-23

- Correctio: importatio progressus repetitionis intervallatae nunc campos numericos (ef/reps/interval/due) validat et correct ≤ answered limitat; hash CSP recomputatus est.

### 1.2.8 — 2026-10-23
- Claves repositorii nunc praefixum applicationis gerunt (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); data exstantia (lingua, exemplar diarii optionale) in initio sponte migrantur, et exemplaria vetera `.fff.json` adhuc importari possunt.
- fff-kit 1.2.0: repositorium sine praefixo correctum
- alert/confirm/prompt nativa substituta sunt dialogis FFF.dialog accessibilibus et translatis (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: metae tactus et magnitudo minima textus. Metae tactus/textus in applicatione correctae.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600.000 iterationibus, protectio contra clickjacking.

### 1.2.4 — 2026-10-22
- Septem dialogi navigatri impedientes (monita et confirmationes de identitate, geolocatione et restitutione quaestionarii) substituti sunt dialogis modalibus translatis (8 linguae).
- Accessibilitas: exacte unus H1 per paginam (titulus visu occultus semper exponitur; titulus hero decorativus a lectoribus ecrani occultatur); octo campi importationis fasciculorum nomina habent a lectoribus ecrani enuntiata.
- Animatio decodificationis tituli hero nunc durat maximum 0,7 s temporis realis (in instrumentis tardis confusa manebat) et titulus contrastum sufficientem habet (atramentum obscurum) in themate claro.
- Mobile: textus parvus (pes paginae, nexus nuntiandi, tituli hero, bullae thematis) saltem 12 px est.

### 1.2.3 — 2026-10-22
- Correctio translationis: descriptio (et nomen) in tabula perspicuitatis nunc linguam interfaciei sequuntur.

### 1.2.2 — 2026-10-22
- Correctio translationis: descriptiones cantuum avium in exercitatore vocum, titulus paginae et historia in applicatione nunc linguam interfaciei sequuntur.

- v1.1.0 — 2026-10-14: fff-kit (Perspicuitas + exemplar subsidiarium unitum, diario incluso). Contenta et repetitio intervallata non mutata sunt.

- 1.0.4 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur (contenta facta ultimo probata die 2026-08-06; reorganizatio ANANP → ANMAP perquisitione in rete die 11.10.2026 reconfirmata).
- v1.0.3: **servatio optionalis diarii in instrumento** (quadratum signandi in §13, ex defectu inactivum; `localStorage`, clavis `exploratorii-eco-jurnal-v1`, cum monito pro instrumentis communibus; signo remoto exemplar deletur; cum activum est, monitum de pagina relinquenda non iam apparet); **importatio diarii observationes identicas iam praesentes praeterit** (non iam duplicatio in re-importatione). Hash CSP recomputatus; axe-core = 0 violationes ad 1280 et 360 px.
- v1.0.2: quaestio per totum ductorem; monitum cum pagina relinquitur cum observationibus non exportatis (+ index "non exportatum/exportatum" in diario); thema initiale `prefers-color-scheme` sequitur. Hash CSP recomputatus; axe-core = 0 violationes ad 1280 et 360 px, in utroque themate.
- v1.0.1: calculator Shannon–Wiener incipit exemplo praeimpleto (fagus, abies, picea, carpinus, acer) et H′ ab initio ostendit.
- Tabula categoriarum in hero in mobili in plures lineas frangitur (tituli non iam cohaerent); margines paginae initialis ad 20 px in ecranis angustis reducuntur.
- Tabula superior est `<header>`, tituli pedis sunt h2; politica CSP addita est (`connect-src 'self'` pro probatione integritatis). axe-core = 0 violationes ad 1280 et 360 px.

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Ex pede paginae applicatio ad Centrul STRING (CSPCF) nectit. Contactus: alexio@trom.tf

## Summarium

Exploratorii Eco est encyclopaedia naturalistae agrestis Romanice scripta in uno fasciculo: 20 sectiones, calculatores (index Shannon–Wiener, locator Maidenhead, azimuthum, gradiens temperaturae verticalis, carbo), diarium agreste cum exportatione/importatione JSON, quaestionarium et testimonia subscripta localiter generata (ECDSA). Nullo repositorio navigatri utitur (status recarcatione perditur nisi exportatus) nullasque petitiones retis facit praeter probationem optionalem integritatis fasciculi. Sub licentia MIT.
