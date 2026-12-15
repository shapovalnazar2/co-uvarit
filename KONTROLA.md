# Kontrola projektu Čo uvariť?

Kontrola prebehla 15. decembra 2026. **Splnené** označuje overený bod. Posledné dva body musí potvrdiť autor. Výsledky kontroly rozhrania pochádzajú z produkčnej verzie v prehliadači Google Chrome na Windows.

## Požiadavky a dôkazy

| Požiadavka | Stav | Dôkaz a spôsob kontroly |
| --- | --- | --- |
| Vue 3, Vite a JavaScript | Splnené | `npm list --depth=0` vypísal Vue 3.5.47, Vite 8.4.3, @vitejs/plugin-vue 6.1.1, Pinia 3.0.4 a Vue Router 4.6.5. Skontroluj `package.json`, `src/main.js` a `vite.config.js`. |
| Sémantické HTML5, CSS3 a slovenčina | Splnené | `index.html` má `lang="sk"`. V `App.vue` sú `header`, `nav` a `main`. Detail obsahuje `article`, zoznam surovín a očíslovaný postup. Prejdi stránky, texty údajov, komentáre a dokumentáciu. |
| Composition API, lokálny a odvodený stav | Splnené | V komponentoch je `<script setup>`. V `RecipesView.vue` zmeň `query` vytvorené cez `ref` a sleduj výsledok `filtered` vypočítaný cez `computed`. |
| Lokálne recepty a zhodné ID | Splnené | `src/data/recipes.js` obsahuje 12 surovín a 9 receptov. Kontrola v Node.js potvrdila 9 rôznych ID, názvy, kladné časy, známe kľúče surovín, množstvá, aspoň 3 kroky a príslušné obrázky. |
| Výber a dve presné skupiny | Splnené | `HomeView.vue` používa `Object.keys(recipe.ingredients)`. V poli `missing` sú chýbajúce ID. Porovnaj počty 0 a 1 v `ready` a `almost`. Množstvá vidno v `DetailView.vue`. Recepty s väčším počtom chýbajúcich surovín sa vo výsledkoch neobjavia. |
| Nápoveda bez výberu | Splnené | Stlač **Vymazať výber**. Úvod vysvetlí výber a namiesto vypočítaných skupín sa zobrazia tri tipy. |
| Router a štyri stránky | Splnené | `src/router.js` a `RouterView` v `src/App.vue`. Otvor `#/`, `#/recepty`, `#/recepty/hrianky` a `#/oblubene`. |
| Neznáma adresa a neexistujúci recept | Splnené | Porovnaj `#/ina-adresa` a `#/recepty/neexistuje`. Prvú obslúži `NotFoundView.vue`, druhú prázdna vetva `DetailView.vue`. Obe ponúkajú návrat. |
| Pinia a trvalé uloženie | Splnené | `src/stores/kitchen.js`, polia `selected` a `favorites`. V nástrojoch pre vývojárov nájdi v lokálnom úložisku kľúče `co-uvarit.products` a `co-uvarit.favorites`. Po obnovení ostanú výber aj srdiečko. |
| Poškodené alebo nedostupné úložisko | Splnené | Samostatný test v Node.js s náhradou úložiska overil poškodený JSON, objekt namiesto poľa, neznáme aj duplicitné ID a výnimku pri prístupe. Neplatný zoznam bol prázdny, platný sa obnovil nezávisle. Pri zablokovaní zostala funkčná zmena v pamäti. Na skúšku v samostatnom profile nastav hodnotu jedného kľúča na `{` a obnov stránku. |
| Aspoň päť opakovane použitých komponentov | Splnené | Tabuľka nižšie uvádza konkrétne dvojice použití. Skontroluj názvy komponentov v šablónach. |
| Props, emit a nemennosť vstupov | Splnené | `ProductButton.vue` prijme `selected`, nič doň nezapisuje a cez `emit('toggle', id)` odovzdá ID rodičovi. Sleduj `@toggle` na domovskej stránke aj v detaile. |
| v-model a stabilné kľúče | Splnené | `RecipesView.vue` obsahuje `v-model="query"`. `RecipeList.vue` používa `recipe.id`, tlačidlá ID suroviny a kroky jedinečný text kroku v danom recepte. Skús vyhľadávanie a jeho zrušenie. |
| Vlastné rozloženie a ovládanie | Splnené | `src/style.css` obsahuje vlastné pravidlá Grid, Flexbox, mediálne dopyty a `:focus-visible`. Skontroluj Tab, viditeľný obrys, popisy srdiečok, stav `aria-pressed` a šírky uvedené nižšie. |
| Jednoduchá štruktúra a minimum závislostí | Splnené | V aplikácii sú len Vue, Pinia a Vue Router. Zostavenie používa Vite a jeho doplnok pre Vue. Sleduj príklad jedného kliknutia v `PREZENTACIA.md`. |
| GitHub Pages v podpriečinku | Splnené | `base: '/co-uvarit/'` vo `vite.config.js` a `createWebHashHistory(import.meta.env.BASE_URL)` v smerovači. Otvor priamy odkaz nižšie a stlač F5. |
| Automatické nasadenie | Splnené | `.github/workflows/deploy.yml` spúšťa `npm ci`, `npm run build` a nasadenie `dist`. [Beh GitHub Actions](https://github.com/shapovalnazar2/co-uvarit/actions/runs/49429467819) skončil s výsledkom `success`. |
| Verejný repozitár | Splnené | [shapovalnazar2/co-uvarit](https://github.com/shapovalnazar2/co-uvarit) má označenie Public. Neprihlásená HTTP požiadavka vrátila 200. Otvor odkaz v súkromnom okne. |
| Zverejnená aplikácia | Splnené | V Chrome sa načítali [Domov](https://shapovalnazar2.github.io/co-uvarit/) aj [Hrianky s vajíčkom](https://shapovalnazar2.github.io/co-uvarit/#/recepty/hrianky) v novej karte. Obnovenie ponechalo názov, suroviny a postup. |
| Zdrojový archív a dokumentácia | Splnené | `co-uvarit.zip` obsahuje zdroje, lokálne obrázky, `package.json`, `package-lock.json`, konfiguráciu Vite, `.gitignore`, workflow, `README.md`, `KONTROLA.md` a `PREZENTACIA.md`. Over podľa postupu nižšie. |

## Opakované použitie komponentov

Cesty v tabuľke sú relatívne k `src/`. Komponenty sú v `components/`.

| Komponent | Prvé použitie | Druhé použitie |
| --- | --- | --- |
| `ProductButton.vue` | `views/HomeView.vue` pri výbere z 12 položiek | `views/DetailView.vue` pri konkrétnych množstvách |
| `FavoriteButton.vue` | `components/RecipeCard.vue` ako srdiečko na obrázku | `views/DetailView.vue` ako tlačidlo s textom |
| `RecipeTime.vue` | `components/RecipeCard.vue` pod názvom | `views/DetailView.vue` pri nadpise receptu |
| `RecipeList.vue` | `views/RecipesView.vue` pre vyhľadané recepty | `views/FavoritesView.vue` pre uložené recepty |
| `EmptyState.vue` | `components/RecipeList.vue` pri nulovom počte výsledkov | `views/NotFoundView.vue` pri nesprávnej adrese |
| `RecipeCard.vue` | Cez `RecipeList.vue` v `HomeView.vue` so zvýraznenou chýbajúcou surovinou | Cez `RecipeList.vue` v `FavoritesView.vue` pri odoberaní receptu |
| `Icon.vue` | `App.vue` pri navigácii | `views/RecipesView.vue` pri vyhľadávacom poli |

## Príkazy a produkčná verzia

Lokálne prostredie malo Node.js 26.10.0 a npm 11.19.1. Na Windows sa použil spúšťač `npm.cmd`.

| Príkaz | Stav | Skutočný výsledok |
| --- | --- | --- |
| `npm ci` | Splnené | Návratový kód 0. Pridaných 50 balíkov, skontrolovaných 51, npm hlásilo 0 známych zraniteľností. |
| `npm run build` | Splnené | Návratový kód 0. Vite spracoval 50 modulov za 997 ms. HTML 0,59 kB, CSS 5,93 kB a JavaScript 112,80 kB. Bez chýb a upozornení zostavenia. |
| `npm run preview -- --host 127.0.0.1 --port 4174 --strictPort --bypass-lock` | Splnené | Chrome načítal `http://127.0.0.1:4174/co-uvarit/`. Prvý server na porte 4173 bol izolovaný od prehliadača. Testy prebehli po spustení dostupného servera na porte 4174. |

## Skúšky v prehliadači

| Úkon | Stav | Pozorovaný výsledok |
| --- | --- | --- |
| Otvoriť Domov bez údajov, vybrať iba Mlieko | Splnené | Najprv pomôcka a tri tipy, potom obe skupiny s počtom 0 a vysvetlením. |
| Odznačiť Mlieko, vybrať Vajcia, Chlieb a Paradajky | Splnené | 1 hotový recept – Hrianky s vajíčkom. Ďalšie 2 – Syrová omeleta a Zapekaný chlieb so syrom. Na oboch kartách bolo „Chýba: Syr“. |
| Pridať a odobrať Syr | Splnené | Počty prešli z 1 a 2 na 3 a 0 a potom späť. |
| Otvoriť hrianky a pridať ich k obľúbeným | Splnené | V detaile bolo 10 minút, 2 vajcia, 2 krajce chleba, 1 paradajka a 3 kroky. Po obnovení ostali tri stlačené tlačidlá aj uložený recept. |
| Otvoriť Obľúbené a odobrať hrianky | Splnené | Jedna karta zmizla, zobrazila sa pomôcka pre prázdny zoznam. |
| Hľadať `  SPAGETY  `, potom `xyz987` a zrušiť hľadanie | Splnené | Z deviatich receptov ostali iba Paradajkové špagety, potom žiadny recept. Po zrušení sa vrátilo všetkých deväť. |
| Vymazať výber a obnoviť stránku | Splnené | Počet vybraných surovín zostal 0. |
| Otvoriť obidve chybné adresy | Splnené | `#/ina-adresa` zobrazila „404 – Stránka sa nenašla“. `#/recepty/neexistuje` zobrazila „Recept sa nenašiel“. Odkaz na návrat domov fungoval. |
| Skontrolovať rozloženie a klávesnicu | Splnené | Pri 1366 × 920, 390 × 844 aj 320 × 800 px nebolo vodorovné posúvanie. Pri 320 px sa otvorilo všetkých 9 detailov. Tab presunul fokus z vajec na chlieb s modrým obrysom. |
| Konzola a súbory | Splnené | V testovaných kartách Chrome bolo 0 chýb a 0 upozornení. Neboli viditeľné poškodené obrázky. Pri samostatnej kontrole verejnej verzie všetkých 26 súborov z `dist` vrátilo HTTP 200 a rovnaké veľkosti ako lokálne súbory. |

## Opakovanie kontroly ZIP

**Splnené.** Po rozbalení do nového prázdneho priečinka prešli `npm ci` aj `npm run build` s návratovým kódom 0. Projekt má 50 súborov vrátane troch dokumentov. Archív obsahuje iba súbory projektu sledované Gitom. Neobsahuje priečinky `node_modules`, `dist`, `.git`, súbory s tajnými údajmi, dočasné súbory ani vyrovnávaciu pamäť.

Na zopakovanie rozbaľ `co-uvarit.zip` do nového priečinka. Pred inštaláciou skontroluj aj skryté súbory a `.github/workflows/deploy.yml`. V priečinku s `package.json` spusti `npm ci`, potom `npm run build`. Výsledkom má byť `dist/index.html` so súbormi v `dist/assets` a obrázkami.

## Čo ešte potvrdí autor

| Bod | Stav | Ako ho potvrdiť |
| --- | --- | --- |
| Jedinečnosť témy v ročníku | Potvrdí autor | Porovná tému so zoznamom tém spolužiakov alebo ju overí u vyučujúceho. |
| Osobná prezentácia a vysvetlenie kódu | Potvrdí autor | Osobne predvedie projekt, vlastnými slovami vysvetlí výber podľa ID a odpovie na otázky. Pomôcka je v `PREZENTACIA.md`. |
