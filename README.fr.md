# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · **Français** · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Version :** 2.1.4 · **Dernière mise à jour :** 2026-11-30

**État:** stable · **Hors ligne:** complet

Langues de l'interface : **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

L'encyclopédie de l'explorateur de terrain : guide de la nature, carnet d'observations et outils de terrain dans un seul fichier HTML.

**En ligne :** https://chiuta.github.io/ExploratoriiEco/

![Capture d'écran](screenshot.fr.png)

## De quoi s'agit-il

Un guide complet pour explorer la nature, en 20 sections (§0–§19) : classification du vivant, signes et traces, chants et cris, biomes de Roumanie, méthodes d'observation, flore et faune de terrain, équipement, calculateurs, procédures de terrain, carnet et sciences participatives, éthique (Leave No Trace), badges, urgences, aires protégées, test de connaissances et glossaire A–Z. Le contenu est éducatif ; pour les décisions importantes (accès aux aires protégées, espèces strictement protégées, urgences), l'application renvoie à l'ANMAP et à Salvamont România comme sources faisant autorité.

## Fonctionnalités

- Navigation par section depuis le menu latéral (☰ sur mobile) ; thème **Nuit / Jour** (boutons ☾ / ☀ ; à la première ouverture, il suit la préférence du système).
- **Recherche dans le guide** (menu latéral) : cherche dans le texte intégral des 20 sections, sans diacritiques (p. ex. « bufnita », « Shannon ») ; filtre le menu, Entrée ouvre la section la plus pertinente, Échap vide le champ.
- **Calculateurs et outils** (§11) : indice de biodiversité de Shannon–Wiener, locator Maidenhead, azimut et distance vers une cible (avec boussole en direct, si l'appareil le permet), refroidissement de l'air avec l'altitude, empreinte carbone d'un déplacement, séquestration de carbone par les arbres. Les calculs se font localement, dans la page.
- **Entraîneur aux cris et chants** (§4) : tons synthétisés (et non des enregistrements réels) pour reconnaître certains motifs, ainsi que la lecture à voix haute du nom onomatopéique via la synthèse vocale du navigateur, si elle est disponible.
- **Carnet de terrain** (§13) : vous ajoutez des observations (espèce, nombre, date, heure, lieu, comportement, notes), avec complétion du lieu par GPS sur demande ; export et import `.json`, partage sous forme de fichier. Le compteur indique « non exporté » jusqu'à l'export, et lorsque vous quittez la page avec des observations non exportées, le navigateur demande une confirmation (le carnet n'est conservé dans le navigateur que si vous cochez « Conserver le carnet sur cet appareil »).
- **Test de connaissances** (§18) : mode aléatoire ou par catégorie, score, progression par catégorie avec export/import.
- **Identité locale et certificats** : génération d'une clé ECDSA P-256 dans le navigateur, certificat auto-signé des catégories maîtrisées (au moins 80 % de réponses correctes et 5 questions par catégorie), vérification, « témoin », révocation. Ce n'est pas un diplôme officiel.
- **Glossaire A–Z** avec recherche et notes personnelles (export/import).
- Badges calculés à partir du carnet et du test de connaissances, tant que la page est ouverte.
- **Imprimer la section courante**, mode plein écran pour le test, bouton « Signaler une erreur » (ouvre le formulaire d'issues GitHub).
- **Vérifier l'intégrité du fichier** : sur demande, calcule le SHA-256 du fichier servi.

## Nouveautés (v1.1.0, 14 octobre 2026)

Pas de nouvelles fonctions d'apprentissage dans cette version : **la répétition espacée existe déjà** (section Test de connaissances, SM-2 avec export/import) et n'a pas été dupliquée. L'ajout est le kit ci-dessous ; la sauvegarde inclut **le carnet d'observations** si vous l'avez conservé sur l'appareil (`exploratorii-eco-jurnal-v1`).

### Transparence et sauvegarde (fff-kit)

Un clic (ou Entrée) sur la version affichée (`v 1.1.0 · 2026-10-14`) ouvre la fenêtre « Transparence » : les hôtes réseau déclarés (0 requête externe), les clés de stockage local avec leurs tailles, les API utilisées, la taille et le SHA-256 du fichier (avec un vérificateur pour un fichier téléchargé) et la **sauvegarde** des données de l'application dans un fichier `.fff.json` (éventuellement chiffré par mot de passe, AES-GCM 256 / PBKDF2 ; le mot de passe ne peut pas être récupéré), l'import avec confirmation et la suppression des données de l'application. Le kit (`fff-kit`, modules : core, label, bundle) est collé dans `index.html`, ne fait aucune requête réseau et ne modifie pas les données existantes ; sans lui, l'application fonctionne de la même manière. Le carnet peut contenir des localisations et des observations personnelles : utilisez « Exporter chiffré » pour les fichiers qui circulent. Les textes du kit sont en 8 langues (ro, en, fr, it, es, pt, hu, de) ; **les traductions fr/it/es/pt/hu/de sont automatiques et non vérifiées par des locuteurs natifs**. L'interface de l'application elle-même reste en roumain.

## Mode d'emploi

1. Ouvrez la page et choisissez une section dans le menu de gauche.
2. Pour le carnet, allez à « §13 Carnet & sciences participatives », remplissez les champs et appuyez sur **+ Ajouter une observation** ; puis **💾 Exporter (.json)** pour conserver les données.
3. Pour reprendre le carnet, appuyez sur **📂 Importer** et choisissez le fichier exporté précédemment.
4. Pour les calculateurs, allez à « §11 Calculateurs & outils » ; les boutons « 📍 Utiliser ma position » demandent l'autorisation de localisation du navigateur.
5. Dans « §18 Test de connaissances », choisissez une catégorie ou répondez directement ; **💾 Exporter la progression** et **📂 Importer la progression** conservent les résultats entre les visites.
6. Pour un certificat : **🔑 Générer une identité**, puis **📜 Générer un certificat** ; exportez l'identité comme sauvegarde.
7. Changez de thème avec **☾ Nuit / ☀ Jour** ; imprimez la section courante avec **🖨️ Imprimer la section courante**.

## Avertissement

Contenu éducatif/indicatif. Les sections sur les urgences, les serpents, les tiques, les champignons et les plantes ne remplacent ni un cours de premiers secours, ni un avis médical, ni les autorités (112, Salvamont, ANMAP) ; les plantes et les champignons ne se consomment pas sur la base du guide. L'application affiche une note en ce sens dans le pied de page. Les « certificats » générés sont des preuves auto-signées de votre propre progression, non des diplômes officiels.

## Confidentialité et réseau

- **Stockage :** le seul usage de `localStorage` (clé `exploratoriieco.jurnal-v1`) est la copie facultative du carnet, active uniquement si vous cochez « Conserver le carnet sur cet appareil » ; ni sessionStorage ni IndexedDB. Le carnet (sans la case cochée), les scores, les notes du glossaire et l'identité cryptographique ne résident qu'en mémoire et disparaissent au rechargement de la page, sauf si vous les exportez.
- **Réseau :** la page ne charge aucun script, police ou image externe et n'a pas d'outil d'analyse. La seule requête réseau se fait à la demande de l'utilisateur : le bouton « Vérifier l'intégrité du fichier » relit le fichier à l'adresse d'où il est servi. Les liens du pied de page (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) ne s'ouvrent qu'au clic.
- Autorisations du navigateur demandées uniquement à l'action : localisation (GPS), orientation/boussole, synthèse vocale, partage de fichiers.

## Utilisation locale / hors ligne

Téléchargez `index.html` et ouvrez-le dans un navigateur. L'application fonctionne sans Internet ; la vérification d'intégrité peut être bloquée par le navigateur pour les fichiers ouverts directement depuis le disque (l'application affiche alors un message).

## Licence

Apache-2.0 — voir le fichier `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Les éventuelles bibliothèques tierces incluses dans le fichier conservent leurs propres licences.

## Audit

Audit : 2026-10-10 — vérifié avec Playwright et axe-core (les 20 sections, les deux thèmes) ; pas de `localStorage` ; le carnet et l'import testés avec `<img onerror>` (échappé). Corrigés : titres invisibles dans le thème « Jour » (texte blanc sur fond clair), contraste, liste de définitions invalide dans le glossaire.

## Ce qu’il contient, concrètement (d’après le code réel)

- **Données intégrées :** 14 taxons (règne → famille), 14 types de traces, 12 appels d’oiseaux (tons synthétisés, pas des enregistrements), 12 espèces de flore et 18 de faune de terrain (mammifères, oiseaux, reptiles, invertébrés, poissons), 13 parcs nationaux, 70 termes de glossaire, 8 badges et 65 questions de quiz en 13 catégories (répétition espacée SM-2).
- **Calculateurs et outils (§11) :** indice de Shannon–Wiener, localisateur Maidenhead, azimut et distance, gradient thermique avec l’altitude, empreinte carbone d’un trajet, séquestration du carbone (forêt jeune vs mature), lever/coucher du soleil et phase lunaire, échelle de Beaufort (référence), densité sur transect ou parcelle.
- Les chiffres ci-dessus sont comptés à partir des données de `index.html` ; le contenu est éducatif et l’interface est en roumain (avec traduction automatique facultative des textes longs).

## Voir aussi : FieldObserver et VietAR

Applications voisines du même auteur (non fusionnées) : [FieldObserver](https://chiuta.github.io/FieldObserver/) — carnet d’observations de terrain, hors ligne, en un seul fichier ; [VietAR](https://chiuta.github.io/VietAR/) — application distincte qui reconnaît animaux et plantes à partir d’une photo, de la caméra ou du son (taxons de Roumanie). Les liens du README et du guide ne s’ouvrent qu’au clic ; le guide n’effectue aucune requête réseau.

## Historique / Changelog
- **2.0.1 — 2026-10-27 :** description concrète (meta, manifeste, app.json, README) d’après les données et calculateurs réels ; notes « voir aussi » FieldObserver et VietAR (dans le guide et le README) ; lignes État/Hors ligne ; CHANGELOG.md (précédente : v2.0.0).

### 1.2.9 — 2026-10-23

- Fix: spaced-repetition progress import now validates numeric fields (ef/reps/interval/due) and caps correct ≤ answered; CSP hash recalculated.

### 1.2.8 — 2026-10-23
- Les clés de stockage portent désormais le préfixe de l'application (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`) ; les données existantes (langue, copie facultative du carnet) sont migrées automatiquement au démarrage, et les anciennes copies `.fff.json` restent importables.
- fff-kit 1.2.0 : stockage sans préfixe corrigé
- Les boîtes natives alert/confirm/prompt sont remplacées par des dialogues FFF.dialog accessibles et traduits (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4 : cibles tactiles et taille de texte minimale. Cibles tactiles/texte corrigés dans l’application.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2 : PBKDF2 600 000 itérations, protection anti-clickjacking.

### 1.2.4 — 2026-10-22
- Les sept boîtes de dialogue bloquantes du navigateur (alertes d'identité, de géolocalisation et de réinitialisation du test, plus la confirmation) sont remplacées par des dialogues modaux traduits (8 langues).
- Accessibilité : exactement un H1 par page (le titre masqué visuellement est toujours exposé ; le titre décoratif du hero est masqué aux lecteurs d'écran) ; les huit champs d'import de fichier ont un nom annoncé par les lecteurs d'écran.
- L'animation de décodage du titre du hero dure au plus 0,7 s en temps réel (elle restait illisible sur les appareils lents) et le titre a un contraste suffisant (encre foncée) dans le thème clair.
- Mobile : le petit texte (pied de page, liens de rapport, étiquettes du hero, boutons de thème) fait au moins 12 px.

### 1.2.3 — 2026-10-22
- Correctif de traduction : la description (et le nom) du panneau de transparence suivent désormais la langue de l'interface.

### 1.2.2 — 2026-10-22
- Correction de traduction : les descriptions des chants dans l'entraîneur de cris, le titre de la page et l'historique de l'application suivent désormais la langue de l'interface.

- v1.1.0 — 2026-10-14 : fff-kit (Transparence + sauvegarde unifiée, y compris le carnet). Le contenu et la répétition espacée n'ont pas changé.

- 1.0.4 — 2026-10-12 : la version et la date de la dernière mise à jour sont affichées dans l'application (contenu factuel vérifié pour la dernière fois le 2026-08-06 ; la réorganisation ANANP → ANMAP reconfirmée par une recherche web le 11.10.2026).
- v1.0.3 : **conservation facultative du carnet sur l'appareil** (case à cocher dans §13, désactivée par défaut ; `localStorage`, clé `exploratorii-eco-jurnal-v1`, avec avertissement pour les appareils partagés ; la décocher supprime la copie ; lorsqu'elle est active, l'avertissement à la fermeture de la page n'apparaît plus) ; **l'import du carnet ignore les observations identiques déjà présentes** (plus de doublons à la réimportation). Empreinte CSP recalculée ; axe-core = 0 violation à 1280 et 360 px.
- v1.0.2 : recherche dans tout le guide ; avertissement à la fermeture de la page avec des observations non exportées (+ indicateur « non exporté/exporté » dans le carnet) ; le thème initial suit `prefers-color-scheme`. Empreinte CSP recalculée ; axe-core = 0 violation à 1280 et 360 px, dans les deux thèmes.
- v1.0.1 : le calculateur de Shannon–Wiener démarre avec un exemple prérempli (hêtre, sapin, épicéa, charme, érable sycomore) et affiche H′ dès le début.
- La barre de catégories du bandeau d'accueil passe à la ligne sur mobile (les étiquettes ne se collent plus) ; les marges de la page d'accueil sont réduites à 20 px sur les écrans étroits.
- La barre supérieure est un `<header>`, les titres du pied de page sont des h2 ; politique CSP ajoutée (`connect-src 'self'` pour la vérification d'intégrité). axe-core = 0 violation à 1280 et 360 px.

## Auteur

Alexio — Alexandru-Ionuț Chiuță. Depuis le pied de page, l'application renvoie au Centrul STRING (CSPCF). Contact : alexio@trom.tf

## Résumé

Exploratorii Eco est une encyclopédie du naturaliste de terrain en roumain, en un seul fichier : 20 sections, calculateurs (indice de Shannon–Wiener, locator Maidenhead, azimut, gradient thermique, carbone), un carnet de terrain avec export/import JSON, un test, et des certificats signés générés localement (ECDSA). Elle n'utilise aucun stockage du navigateur (l'état est perdu au rechargement sauf export) et ne fait aucune requête réseau, hormis une vérification facultative de l'intégrité du fichier. Sous licence Apache-2.0.
