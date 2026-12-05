# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.1.3 · **Naposledy aktualizováno:** 22. listopadu 2026

**Stav:** stabilní · **Offline:** plně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Encyklopedie terénního badatele: přírodovědný průvodce, deník pozorování a terénní nástroje v jediném souboru HTML.

**Naživo:** https://chiuta.github.io/ExploratoriiEco/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Kompletní průvodce poznáváním přírody ve 20 oddílech (§0–§19): klasifikace života, stopy a znamení, zpěv a hlasy, biomy Rumunska, metody pozorování, terénní flóra a fauna, vybavení, kalkulačky, terénní postupy, deník a občanská věda, etika (Leave No Trace), odznaky, nouzové situace, chráněná území, znalostní kvíz a glosář A–Z. Obsah je vzdělávací; pro důležitá rozhodnutí (přístup do chráněných území, přísně chráněné druhy, nouzové situace) aplikace odkazuje na ANMAP a Salvamont România jako na závazné zdroje.

## Funkce

- Navigace po oddílech z bočního menu (☰ na mobilu); motiv **Noc / Den** (tlačítka ☾ / ☀; při prvním otevření se řídí systémovým nastavením).
- **Hledání v průvodci** (boční menu): prohledává celý text 20 oddílů bez diakritiky (např. „bufnita“, „Shannon“); filtruje menu, Enter otevře nejlépe odpovídající oddíl, Esc vymaže pole.
- **Kalkulačky a nástroje** (§11): index biodiverzity Shannon–Wiener, lokátor Maidenhead, azimut a vzdálenost k cíli (s živým kompasem, pokud jej zařízení podporuje), ochlazování vzduchu s nadmořskou výškou, uhlíková stopa cesty, ukládání uhlíku stromy. Výpočty probíhají lokálně, na stránce.
- **Trenažér hlasů** (§4): syntetizované tóny (nikoli skutečné nahrávky) pro rozpoznávání některých vzorců, plus hlasité přečtení zvukomalebného názvu pomocí řečové syntézy prohlížeče, je-li k dispozici.
- **Terénní deník** (§13): přidáváte pozorování (druh, počet, datum, čas, místo, chování, poznámky), přičemž místo se na požádání doplní z GPS; export a import `.json`, sdílení jako soubor. Počítadlo zobrazuje „neexportováno“, dokud se neexportuje, a při opuštění stránky s neexportovanými pozorováními prohlížeč požádá o potvrzení (deník se v prohlížeči neuchovává, pokud nezaškrtnete „Uchovat deník v tomto zařízení“).
- **Znalostní kvíz** (§18): náhodný režim nebo podle kategorie, skóre, pokrok podle kategorií s exportem/importem.
- **Místní identita a certifikáty**: vygenerování klíče ECDSA P-256 v prohlížeči, svépodepsaný certifikát o zvládnutých kategoriích (alespoň 80 % správných odpovědí a 5 otázek na kategorii), ověření, „svědek“, odvolání. Nejde o oficiální diplom.
- **Glosář A–Z** s vyhledáváním a vlastními poznámkami (export/import).
- Odznaky vypočítané z deníku a ze znalostního kvízu, dokud je stránka otevřená.
- **Tisk aktuálního oddílu**, režim celé obrazovky pro kvíz, tlačítko „Nahlásit chybu“ (otevře formulář GitHub issues).
- **Kontrola integrity souboru**: na požádání vypočítá SHA-256 poskytovaného souboru.

## Nové funkce (v1.1.0, 14. října 2026)

V této verzi nejsou žádné nové výukové funkce: **rozložené opakování již existuje** (oddíl Znalostní kvíz, SM-2 s exportem/importem) a nebylo duplikováno. Přidána byla níže uvedená sada; záloha zahrnuje **deník pozorování**, pokud jste jej uchovali v zařízení (`exploratorii-eco-jurnal-v1`).

### Transparentnost a záloha (fff-kit)

Kliknutí (nebo Enter) na zobrazenou verzi (`v 1.1.0 · 2026-10-14`) otevře okno „Transparentnost“: deklarované síťové hostitele (0 externích požadavků), klíče lokálního úložiště s velikostmi, použitá API, velikost a SHA-256 souboru (s ověřovačem pro stažený soubor) a **zálohu** dat aplikace do souboru `.fff.json` (volitelně zašifrovanou heslem, AES-GCM 256 / PBKDF2; heslo nelze obnovit), import s potvrzením a smazání dat aplikace. Sada (`fff-kit`, moduly: core, label, bundle) je vložena do `index.html`, neprovádí žádné síťové požadavky a nemění existující data; bez ní aplikace funguje stejně. Deník může obsahovat polohy a osobní pozorování: pro soubory, které se šíří, použijte „Exportovat šifrovaně“. Texty sady jsou v 8 jazycích (ro, en, fr, it, es, pt, hu, de); **překlady fr/it/es/pt/hu/de jsou strojově vytvořené a nekontrolované rodilými mluvčími**. Vlastní rozhraní aplikace zůstává v rumunštině.

## Návod k použití

1. Otevřete stránku a vyberte oddíl z menu vlevo.
2. U deníku přejděte do „§13 Deník a občanská věda“, vyplňte pole a stiskněte **+ Přidat pozorování**; poté **💾 Exportovat (.json)**, abyste data uchovali.
3. Chcete-li v deníku pokračovat, stiskněte **📂 Importovat** a vyberte dříve exportovaný soubor.
4. U kalkulaček přejděte do „§11 Kalkulačky a nástroje“; tlačítka „📍 Použít moji polohu“ žádají o oprávnění k poloze v prohlížeči.
5. V „§18 Znalostní kvíz“ vyberte kategorii nebo odpovídejte přímo; **💾 Exportovat pokrok** a **📂 Importovat pokrok** uchovávají výsledky mezi návštěvami.
6. Pro certifikát: **🔑 Vygenerovat identitu**, poté **📜 Vygenerovat certifikát**; identitu exportujte jako zálohu.
7. Motiv změníte tlačítkem **☾ Noc / ☀ Den**; aktuální oddíl vytisknete tlačítkem **🖨️ Tisk aktuálního oddílu**.

## Upozornění

Vzdělávací/orientační obsah. Oddíly o nouzových situacích, hadech, klíšťatech, houbách a rostlinách nenahrazují kurz první pomoci, lékařskou radu ani úřady (112, Salvamont, ANMAP); rostliny a houby se nesmějí jíst na základě průvodce. Aplikace v zápatí zobrazuje odpovídající upozornění. Vygenerované „certifikáty“ jsou svépodepsané doklady vlastního pokroku, nikoli oficiální diplomy.

## Soukromí a síť

- **Úložiště:** jediné použití `localStorage` (klíč `exploratoriieco.jurnal-v1`) je volitelná kopie deníku, aktivní pouze po zaškrtnutí „Uchovat deník v tomto zařízení“; žádné sessionStorage ani IndexedDB. Deník (bez zaškrtnutí), skóre, poznámky ke glosáři a kryptografická identita existují pouze v paměti a po opětovném načtení stránky zmizí, pokud je neexportujete.
- **Síť:** stránka nenačítá žádné externí skripty, písma ani obrázky a nemá žádnou analytiku. Jediný síťový požadavek je na žádost uživatele: tlačítko „Kontrola integrity souboru“ znovu přečte soubor z adresy, ze které je poskytován. Odkazy v zápatí (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) se otevřou pouze po kliknutí.
- Oprávnění prohlížeče žádaná pouze při akci: poloha (GPS), orientace/kompas, řečová syntéza, sdílení souborů.

## Místní / offline použití

Stáhněte `index.html` a otevřete jej v prohlížeči. Aplikace funguje bez internetu; kontrola integrity může být prohlížečem zablokována u souborů otevřených přímo z disku (aplikace v takovém případě zobrazí zprávu).

## Licence

MIT — viz soubor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Případné knihovny třetích stran zahrnuté v souboru si zachovávají vlastní licence.

## Audit

Audit: 2026-10-10 — ověřeno pomocí Playwright a axe-core (všech 20 oddílů, oba motivy); žádné `localStorage`; deník a import testovány s `<img onerror>` (escapováno). Opraveno: neviditelné nadpisy v motivu „Den“ (bílý text na světlém pozadí), kontrast, neplatný seznam definic v glosáři.

## Co obsahuje, konkrétně (ze skutečného kódu)

- **Vestavěná data:** 14 taxonů (říše → čeleď), 14 druhů stop, 12 ptačích hlasů (syntetizované tóny, nikoli nahrávky), 12 druhů flóry a 18 druhů fauny v terénu (savci, ptáci, plazi, bezobratlí, ryby), 13 národních parků, 70 pojmů glosáře, 8 odznaků a 65 kvízových otázek ve 13 kategoriích (rozložené opakování SM-2).
- **Kalkulačky a nástroje (§11):** index Shannon–Wiener, lokátor Maidenhead, azimut a vzdálenost, ochlazování vzduchu s nadmořskou výškou, uhlíková stopa cesty, ukládání uhlíku (mladý vs. zralý les), východ/západ slunce a fáze měsíce, Beaufortova stupnice (reference), hustota na transektu nebo ploše.
- Výše uvedené údaje jsou spočítány z dat v `index.html`; obsah je vzdělávací a rozhraní je v rumunštině (s volitelným strojovým překladem dlouhých textů).

## Viz také: FieldObserver a VietAR

Související aplikace stejného autora (nesloučené): [FieldObserver](https://chiuta.github.io/FieldObserver/) — deník terénních pozorování, offline, v jediném souboru; [VietAR](https://chiuta.github.io/VietAR/) — samostatná aplikace, která rozpoznává zvířata a rostliny z fotografie, kamery nebo zvuku (taxony Rumunska). Odkazy v README a v průvodci se otevřou pouze po kliknutí; průvodce neprovádí žádné síťové požadavky.

## Historie / Seznam změn
- **2.0.1 — 2026-10-27:** konkrétní popis (meta, manifest, app.json, README) podle skutečných dat a kalkulaček; poznámky „viz také“ pro FieldObserver a VietAR (v průvodci a README); řádky Stav/Offline; CHANGELOG.md (předchozí: v2.0.0).

### 1.2.9 — 2026-10-23

- Oprava: import pokroku rozloženého opakování nyní ověřuje číselná pole (ef/reps/interval/due) a omezuje correct ≤ answered; hash CSP přepočítán.

### 1.2.8 — 2026-10-23
- Klíče úložiště nyní nesou předponu aplikace (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); existující data (jazyk, volitelná kopie deníku) se při spuštění automaticky migrují a staré kopie `.fff.json` lze stále importovat.
- fff-kit 1.2.0: opraveno úložiště bez předpony
- Nativní alert/confirm/prompt nahrazeny přístupnými, přeloženými dialogy FFF.dialog (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu. Dotykové plochy/text opraveny v aplikaci.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.2.4 — 2026-10-22
- Sedm blokujících dialogů prohlížeče (upozornění a potvrzení u identity, geolokace a resetu kvízu) je nahrazeno přeloženými modálními dialogy (8 jazyků).
- Přístupnost: přesně jeden H1 na stránku (vizuálně skrytý nadpis je vždy zpřístupněn; dekorativní nadpis hero je skryt před čtečkami obrazovky); osm polí pro import souborů má názvy hlášené čtečkami obrazovky.
- Animace dekódování nadpisu hero nyní trvá nejvýše 0,7 s reálného času (na pomalých zařízeních zůstával zkomolený) a nadpis má ve světlém motivu dostatečný kontrast (tmavý inkoust).
- Mobil: malý text (zápatí, odkazy pro hlášení, popisky hero, tlačítka motivu) má nejméně 12 px.

### 1.2.3 — 2026-10-22
- Oprava překladu: popis (a název) v panelu transparentnosti nyní sledují jazyk rozhraní.

### 1.2.2 — 2026-10-22
- Oprava překladu: popisy ptačího zpěvu v trenažéru hlasů, název stránky a historie v aplikaci nyní sledují jazyk rozhraní.

- v1.1.0 — 2026-10-14: fff-kit (Transparentnost + jednotná záloha včetně deníku). Obsah a rozložené opakování se nezměnily.

- 1.0.4 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci (věcný obsah naposledy ověřen 2026-08-06; reorganizace ANANP → ANMAP znovu potvrzena vyhledáváním na webu dne 11.10.2026).
- v1.0.3: **volitelné uchovávání deníku v zařízení** (zaškrtávací pole v §13, ve výchozím stavu vypnuto; `localStorage`, klíč `exploratorii-eco-jurnal-v1`, s varováním pro sdílená zařízení; odškrtnutí kopii smaže; když je aktivní, varování při opuštění stránky se již nezobrazuje); **import deníku přeskakuje shodná pozorování, která již existují** (při opakovaném importu se už neduplikuje). Hash CSP přepočítán; axe-core = 0 porušení při 1280 a 360 px.
- v1.0.2: vyhledávání v celém průvodci; varování při opuštění stránky s neexportovanými pozorováními (+ indikátor „neexportováno/exportováno“ v deníku); počáteční motiv se řídí `prefers-color-scheme`. Hash CSP přepočítán; axe-core = 0 porušení při 1280 a 360 px, v obou motivech.
- v1.0.1: kalkulačka Shannon–Wiener začíná s předvyplněným příkladem (buk, jedle, smrk, habr, javor klen) a H′ ukazuje hned od začátku.
- Pruh kategorií v hero se na mobilu zalamuje (popisky se již nelepí k sobě); okraje úvodní stránky jsou na úzkých obrazovkách sníženy na 20 px.
- Horní lišta je `<header>`, nadpisy v zápatí jsou h2; byla přidána politika CSP (`connect-src 'self'` pro kontrolu integrity). axe-core = 0 porušení při 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Ze zápatí aplikace odkazuje na Centrul STRING (CSPCF). Kontakt: alexio@trom.tf

## Shrnutí

Exploratorii Eco je encyklopedie terénního přírodovědce v jediném souboru v rumunštině: 20 oddílů, kalkulačky (index Shannon–Wiener, lokátor Maidenhead, azimut, teplotní gradient, uhlík), terénní deník s exportem/importem JSON, kvíz a lokálně generované podepsané certifikáty (ECDSA). Nepoužívá žádné úložiště prohlížeče (stav se při opětovném načtení ztratí, pokud není exportován) a neprovádí žádné síťové požadavky kromě volitelné kontroly integrity souboru. Licence MIT.
