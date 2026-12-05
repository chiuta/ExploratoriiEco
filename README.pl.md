# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.1.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** w pełni

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Encyklopedia badacza terenowego: przewodnik przyrodniczy, dziennik obserwacji i narzędzia terenowe w jednym pliku HTML.

**Na żywo:** https://chiuta.github.io/ExploratoriiEco/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Kompletny przewodnik po poznawaniu przyrody, w 20 sekcjach (§0–§19): klasyfikacja życia, tropy i ślady, śpiew i głosy, biomy Rumunii, metody obserwacji, flora i fauna terenowa, wyposażenie, kalkulatory, procedury terenowe, dziennik i nauka obywatelska, etyka (Leave No Trace), odznaki, sytuacje awaryjne, obszary chronione, quiz wiedzy i słowniczek A–Z. Treść ma charakter edukacyjny; w ważnych sprawach (dostęp do obszarów chronionych, gatunki ściśle chronione, sytuacje awaryjne) aplikacja odsyła do ANMAP i Salvamont România jako źródeł wiążących.

## Funkcje

- Nawigacja po sekcjach z menu bocznego (☰ na telefonie); motyw **Noc / Dzień** (przyciski ☾ / ☀; przy pierwszym otwarciu podąża za ustawieniem systemu).
- **Wyszukiwanie w przewodniku** (menu boczne): przeszukuje pełny tekst 20 sekcji, bez znaków diakrytycznych (np. „bufnita”, „Shannon”); filtruje menu, Enter otwiera najlepiej pasującą sekcję, Esc czyści pole.
- **Kalkulatory i narzędzia** (§11): indeks bioróżnorodności Shannona–Wienera, lokator Maidenhead, azymut i odległość do celu (z kompasem na żywo, jeśli urządzenie go obsługuje), chłodzenie powietrza wraz z wysokością, ślad węglowy podróży, sekwestracja węgla przez drzewa. Obliczenia wykonywane są lokalnie, na stronie.
- **Trener głosów** (§4): syntezowane tony (nie prawdziwe nagrania) do rozpoznawania niektórych wzorców, a także odczytanie na głos nazwy dźwiękonaśladowczej za pomocą syntezy mowy przeglądarki, jeśli jest dostępna.
- **Dziennik terenowy** (§13): dodajesz obserwacje (gatunek, liczba, data, godzina, miejsce, zachowanie, notatki), z miejscem uzupełnianym z GPS na żądanie; eksport i import `.json`, udostępnianie jako plik. Licznik pokazuje „niewyeksportowane”, dopóki nie dokonasz eksportu, a przy opuszczaniu strony z niewyeksportowanymi obserwacjami przeglądarka prosi o potwierdzenie (dziennik nie jest przechowywany w przeglądarce, chyba że zaznaczysz „Zachowaj dziennik na tym urządzeniu”).
- **Quiz wiedzy** (§18): tryb losowy lub według kategorii, wynik, postęp według kategorii z eksportem/importem.
- **Lokalna tożsamość i certyfikaty**: generowanie klucza ECDSA P-256 w przeglądarce, samopodpisany certyfikat opanowanych kategorii (co najmniej 80% poprawnych odpowiedzi i 5 pytań na kategorię), weryfikacja, „świadek”, unieważnienie. To nie jest oficjalny dyplom.
- **Słowniczek A–Z** z wyszukiwaniem i własnymi notatkami (eksport/import).
- Odznaki obliczane na podstawie dziennika i quizu wiedzy, gdy strona jest otwarta.
- **Drukowanie bieżącej sekcji**, tryb pełnoekranowy dla quizu, przycisk „Zgłoś błąd” (otwiera formularz zgłoszeń GitHub).
- **Sprawdzanie integralności pliku**: na żądanie oblicza SHA-256 serwowanego pliku.

## Nowe funkcje (v1.1.0, 14 października 2026)

Brak nowych funkcji edukacyjnych w tej wersji: **powtarzanie w odstępach już istnieje** (sekcja Quiz wiedzy, SM-2 z eksportem/importem) i nie zostało zduplikowane. Dodatkiem jest poniższy zestaw; kopia zapasowa obejmuje **dziennik obserwacji**, jeśli przechowywałeś go na urządzeniu (`exploratorii-eco-jurnal-v1`).

### Przejrzystość i kopia zapasowa (fff-kit)

Kliknięcie (lub Enter) na wyświetlanej wersji (`v 1.1.0 · 2026-10-14`) otwiera okno „Przejrzystość”: zadeklarowane hosty sieciowe (0 żądań zewnętrznych), klucze pamięci lokalnej z rozmiarami, używane API, rozmiar i SHA-256 pliku (z weryfikatorem dla pobranego pliku) oraz **kopię zapasową** danych aplikacji do pliku `.fff.json` (opcjonalnie szyfrowaną hasłem, AES-GCM 256 / PBKDF2; hasła nie można odzyskać), import z potwierdzeniem i usunięcie danych aplikacji. Zestaw (`fff-kit`, moduły: core, label, bundle) jest wklejony do `index.html`, nie wykonuje żądań sieciowych i nie zmienia istniejących danych; bez niego aplikacja działa tak samo. Dziennik może zawierać lokalizacje i osobiste obserwacje: dla plików, które krążą, użyj „Eksportuj zaszyfrowane”. Teksty zestawu są w 8 językach (ro, en, fr, it, es, pt, hu, de); **tłumaczenia fr/it/es/pt/hu/de są generowane maszynowo i nie były sprawdzane przez native speakerów**. Własny interfejs aplikacji pozostaje po rumuńsku.

## Instrukcja obsługi

1. Otwórz stronę i wybierz sekcję z menu po lewej stronie.
2. Dla dziennika przejdź do „§13 Dziennik i nauka obywatelska”, wypełnij pola i naciśnij **+ Dodaj obserwację**; następnie **💾 Eksportuj (.json)**, aby zachować dane.
3. Aby wznowić dziennik, naciśnij **📂 Importuj** i wybierz wcześniej wyeksportowany plik.
4. Dla kalkulatorów przejdź do „§11 Kalkulatory i narzędzia”; przyciski „📍 Użyj mojej lokalizacji” proszą o uprawnienie do lokalizacji w przeglądarce.
5. W „§18 Quiz wiedzy” wybierz kategorię lub odpowiadaj od razu; **💾 Eksportuj postęp** i **📂 Importuj postęp** zachowują wyniki między wizytami.
6. Aby uzyskać certyfikat: **🔑 Wygeneruj tożsamość**, następnie **📜 Wygeneruj certyfikat**; wyeksportuj tożsamość jako kopię zapasową.
7. Zmień motyw przyciskiem **☾ Noc / ☀ Dzień**; wydrukuj bieżącą sekcję przyciskiem **🖨️ Drukuj bieżącą sekcję**.

## Ostrzeżenie

Treść edukacyjna/orientacyjna. Sekcje o sytuacjach awaryjnych, wężach, kleszczach, grzybach i roślinach nie zastępują kursu pierwszej pomocy, porady lekarskiej ani służb (112, Salvamont, ANMAP); roślin i grzybów nie wolno spożywać na podstawie przewodnika. Aplikacja wyświetla w stopce odpowiednią uwagę. Generowane „certyfikaty” są samopodpisanymi dowodami własnego postępu, a nie oficjalnymi dyplomami.

## Prywatność i sieć

- **Przechowywanie:** jedynym użyciem `localStorage` (klucz `exploratoriieco.jurnal-v1`) jest opcjonalna kopia dziennika, aktywna tylko po zaznaczeniu „Zachowaj dziennik na tym urządzeniu”; brak sessionStorage i IndexedDB. Dziennik (bez zaznaczenia), wyniki, notatki do słowniczka i tożsamość kryptograficzna istnieją tylko w pamięci i znikają po ponownym wczytaniu strony, chyba że je wyeksportujesz.
- **Sieć:** strona nie ładuje zewnętrznych skryptów, czcionek ani obrazów i nie ma analityki. Jedyne żądanie sieciowe następuje na prośbę użytkownika: przycisk „Sprawdź integralność pliku” ponownie odczytuje plik z adresu, z którego jest serwowany. Linki w stopce (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) otwierają się tylko po kliknięciu.
- Uprawnienia przeglądarki żądane tylko przy akcji: lokalizacja (GPS), orientacja/kompas, synteza mowy, udostępnianie plików.

## Użycie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Aplikacja działa bez internetu; sprawdzanie integralności może być zablokowane przez przeglądarkę dla plików otwieranych bezpośrednio z dysku (aplikacja wyświetla wtedy komunikat).

## Licencja

MIT — zob. plik `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Ewentualne biblioteki stron trzecich dołączone do pliku zachowują własne licencje.

## Audyt

Audyt: 2026-10-10 — zweryfikowano za pomocą Playwright i axe-core (wszystkie 20 sekcji, oba motywy); brak `localStorage`; dziennik i import przetestowane z `<img onerror>` (zneutralizowane). Naprawiono: niewidoczne nagłówki w motywie „Dzień” (biały tekst na jasnym tle), kontrast, nieprawidłowa lista definicji w słowniczku.

## Co zawiera, konkretnie (z rzeczywistego kodu)

- **Wbudowane dane:** 14 taksonów (królestwo → rodzina), 14 rodzajów tropów, 12 głosów ptaków (syntezowane tony, nie nagrania), 12 gatunków flory i 18 gatunków fauny terenowej (ssaki, ptaki, gady, bezkręgowce, ryby), 13 parków narodowych, 70 haseł słowniczka, 8 odznak i 65 pytań quizowych w 13 kategoriach (powtarzanie w odstępach SM-2).
- **Kalkulatory i narzędzia (§11):** indeks Shannona–Wienera, lokator Maidenhead, azymut i odległość, chłodzenie powietrza wraz z wysokością, ślad węglowy podróży, sekwestracja węgla (młody vs. dojrzały las), wschód/zachód słońca i faza księżyca, skala Beauforta (odniesienie), zagęszczenie na transekcie lub powierzchni.
- Powyższe liczby zostały policzone na podstawie danych w `index.html`; treść jest edukacyjna, a interfejs jest po rumuńsku (z opcjonalnym tłumaczeniem maszynowym długich tekstów).

## Zobacz też: FieldObserver i VietAR

Powiązane aplikacje tego samego autora (niepołączone): [FieldObserver](https://chiuta.github.io/FieldObserver/) — dziennik obserwacji terenowych, offline, w jednym pliku; [VietAR](https://chiuta.github.io/VietAR/) — osobna aplikacja rozpoznająca zwierzęta i rośliny ze zdjęcia, aparatu lub dźwięku (taksony Rumunii). Linki w README i w przewodniku otwierają się tylko po kliknięciu; przewodnik nie wykonuje żadnych żądań sieciowych.

## Historia / Dziennik zmian
- **2.0.1 — 2026-10-27:** konkretny opis (meta, manifest, app.json, README) na podstawie rzeczywistych danych i kalkulatorów; uwagi „zobacz też” dla FieldObserver i VietAR (w przewodniku i README); wiersze Status/Offline; CHANGELOG.md (poprzednia: v2.0.0).

### 1.2.9 — 2026-10-23

- Poprawka: import postępu powtarzania w odstępach waliduje teraz pola liczbowe (ef/reps/interval/due) i ogranicza correct ≤ answered; hash CSP przeliczony.

### 1.2.8 — 2026-10-23
- Klucze pamięci mają teraz prefiks aplikacji (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); istniejące dane (język, opcjonalna kopia dziennika) są automatycznie migrowane przy starcie, a stare kopie `.fff.json` można nadal importować.
- fff-kit 1.2.0: naprawiono pamięć bez prefiksu
- Natywne alert/confirm/prompt zastąpione dostępnymi, przetłumaczonymi oknami dialogowymi FFF.dialog (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst naprawione w aplikacji.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.4 — 2026-10-22
- Siedem blokujących okien dialogowych przeglądarki (alerty i potwierdzenia dotyczące tożsamości, geolokalizacji i resetu quizu) zastąpiono przetłumaczonymi oknami modalnymi (8 języków).
- Dostępność: dokładnie jeden H1 na stronę (wizualnie ukryty nagłówek jest zawsze udostępniany; dekoracyjny tytuł hero jest ukryty przed czytnikami ekranu); osiem pól importu plików ma nazwy odczytywane przez czytniki ekranu.
- Animacja dekodowania tytułu hero trwa teraz najwyżej 0,7 s czasu rzeczywistego (na wolnych urządzeniach pozostawał zniekształcony), a tytuł ma wystarczający kontrast (ciemny tusz) w jasnym motywie.
- Telefon: mały tekst (stopka, linki zgłoszeń, etykiety hero, przyciski motywu) ma co najmniej 12 px.

### 1.2.3 — 2026-10-22
- Poprawka tłumaczenia: opis (i nazwa) w panelu przejrzystości podążają teraz za językiem interfejsu.

### 1.2.2 — 2026-10-22
- Poprawka tłumaczenia: opisy śpiewu ptaków w trenerze głosów, tytuł strony i historia w aplikacji podążają teraz za językiem interfejsu.

- v1.1.0 — 2026-10-14: fff-kit (Przejrzystość + ujednolicona kopia zapasowa, w tym dziennik). Treść i powtarzanie w odstępach nie uległy zmianie.

- 1.0.4 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (treść merytoryczna ostatnio zweryfikowana 2026-08-06; reorganizacja ANANP → ANMAP potwierdzona ponownie wyszukiwaniem w sieci 11.10.2026).
- v1.0.3: **opcjonalne przechowywanie dziennika na urządzeniu** (pole wyboru w §13, domyślnie wyłączone; `localStorage`, klucz `exploratorii-eco-jurnal-v1`, z ostrzeżeniem dla urządzeń współdzielonych; odznaczenie usuwa kopię; gdy jest aktywne, ostrzeżenie przy opuszczaniu strony już się nie pojawia); **import dziennika pomija identyczne obserwacje, które już istnieją** (koniec z duplikowaniem przy ponownym imporcie). Hash CSP przeliczony; axe-core = 0 naruszeń przy 1280 i 360 px.
- v1.0.2: wyszukiwanie w całym przewodniku; ostrzeżenie przy opuszczaniu strony z niewyeksportowanymi obserwacjami (+ wskaźnik „niewyeksportowane/wyeksportowane” w dzienniku); początkowy motyw podąża za `prefers-color-scheme`. Hash CSP przeliczony; axe-core = 0 naruszeń przy 1280 i 360 px, w obu motywach.
- v1.0.1: kalkulator Shannona–Wienera startuje z wstępnie wypełnionym przykładem (buk, jodła, świerk, grab, jawor) i od początku pokazuje H′.
- Pasek kategorii w hero zawija się na telefonie (etykiety już nie sklejają się ze sobą); marginesy strony startowej zmniejszono do 20 px na wąskich ekranach.
- Górny pasek to `<header>`, nagłówki stopki to h2; dodano politykę CSP (`connect-src 'self'` dla sprawdzania integralności). axe-core = 0 naruszeń przy 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Ze stopki aplikacja odsyła do Centrul STRING (CSPCF). Kontakt: alexio@trom.tf

## Podsumowanie

Exploratorii Eco to jednoplikowa encyklopedia przyrodnika terenowego w języku rumuńskim: 20 sekcji, kalkulatory (indeks Shannona–Wienera, lokator Maidenhead, azymut, gradient temperatury, węgiel), dziennik terenowy z eksportem/importem JSON, quiz i lokalnie generowane podpisane certyfikaty (ECDSA). Nie używa pamięci przeglądarki (stan jest tracony po ponownym wczytaniu, jeśli nie zostanie wyeksportowany) i nie wykonuje żądań sieciowych poza opcjonalnym sprawdzeniem integralności pliku. Licencja MIT.
