# Čo uvariť? – scenár na štyri minúty

Pred vystúpením otvor [Domov](https://shapovalnazar2.github.io/co-uvarit/) a editor s projektom. Ak už sú označené suroviny, použi **Vymazať výber**. Skontroluj, či hrianky ešte nemáš v obľúbených. Priprav si aj lokálnu verziu podľa README pre prípad výpadku siete.

## Ukážka

### 0:00 – 0:35 | Problém

„Otvorím chladničku, vidím vajcia a paradajky, ale neviem, čo pripraviť. V aplikácii označím potraviny, ktoré mám doma. Dostanem aj tipy na jedlá, pri ktorých mi stačí dokúpiť jedinú surovinu.“

Ukáž úvodnú pomôcku a tri tipy. Vysvetli, že bez výberu ešte nejde o výsledky porovnania.

### 0:35 – 1:30 | Dve skupiny

Klikni postupne na **Vajcia → Chlieb → Paradajky**. Posuň stránku k výsledkom.

| Skupina | Čo ukážem |
| --- | --- |
| Môžem uvariť (1) | Hrianky s vajíčkom. Mám všetky tri suroviny. |
| Chýba jedna surovina (2) | Syrová omeleta a Zapekaný chlieb so syrom. Na oboch kartách je „Chýba: Syr“. |

Pridaj **Syr**. Teraz sú pripravené tri recepty a druhej skupine zostane nula. Odznač syr, aby sa výsledok vrátil na 1 a 2.

„Pri omelete porovnávam zoznam `['vajcia', 'syr']` s výberom. Vajcia mám, takže v poli `missing` ostane iba `'syr'`. Recepty, ktorým chýbajú aspoň dve suroviny, tu nezobrazujem.“

### 1:30 – 2:20 | Detail a obľúbené

Otvor **Hrianky s vajíčkom**. Ukáž čas 10 minút, dva krajce chleba a očíslovaný postup. Stlač **Pridať k obľúbeným**. Obnov stránku cez F5. Ukáž zvýraznené srdiečko, tri označené suroviny a rovnakú adresu detailu.

„Po obnovení načítam výber aj obľúbené z prehliadača. Každá stránka používa ten istý stav.“

Otvor **Obľúbené** a stlač srdiečko na karte. Ukáž prázdny zoznam.

### 2:20 – 2:55 | Hľadanie

Prejdi na **Recepty**, napíš `spagety` a ukáž jediný výsledok **Paradajkové špagety**. Zmeň výraz na `xyz987` a stlač **Zrušiť hľadanie**. Počet sa vráti na deväť.

### 2:55 – 4:00 | Krátka cesta kódom

1. V `src/data/recipes.js` porovnaj identifikátor `vajcia` v slovníku a v recepte. Ukáž, kde je množstvo.
2. V `src/components/ProductButton.vue` ukáž kliknutie a `emit('toggle', id)`. V `src/views/HomeView.vue` nájdi `@toggle="kitchen.toggleProduct"`.
3. V `src/stores/kitchen.js` ukáž, ako `toggleProduct` zmení pole `selected`.
4. V `src/views/HomeView.vue` ukáž `matches`, `ready` a `almost`. „Keď zmením výber, Vue prepočíta výsledky a obnoví karty. Nemusím ich ručne pridávať do stránky.“

## Otázky pri obhajobe

| Otázka | Krátka odpoveď s príkladom |
| --- | --- |
| Načo je Vue Router? | V `src/router.js` spájam cestu `/recepty/:id` s `DetailView`. V `src/views/DetailView.vue` čítam `route.params.id` a cez `find` vyberiem jeden recept. V `src/App.vue` ho zobrazí `RouterView`. |
| Prečo je v adrese znak #? | `createWebHashHistory` v `src/router.js` ponechá cestu receptu za znakom # v prehliadači. Server dostane cestu `/co-uvarit/` a po načítaní aplikácie smerovač vyberie správny detail. |
| Načo je Pinia? | `useKitchenStore` v `src/stores/kitchen.js` zdieľa dve polia ID. Keď `FavoriteButton.vue` zavolá `toggleFavorite`, zmenu vidí aj `FavoritesView.vue`. |
| Čo je Composition API a ref? | V `src/views/RecipesView.vue` píšem logiku v `<script setup>`. Pomocou `ref('')` vytvorím reaktívnu hodnotu `query`. V JavaScripte čítam `query.value`, v šablóne stačí `query`. |
| Ako fungujú props? | V `src/views/HomeView.vue` posielam do `ProductButton.vue` hodnoty `id`, `name` a `selected`. Dieťa ich prijme cez `defineProps`. Stav mení rodič cez akciu v úložisku. |
| Načo je emit? | `src/components/ProductButton.vue` ohlási udalosť `toggle` s ID. Napríklad po kliknutí na syr dostane rodič `'syr'`. Aj v `DetailView.vue` sa tá istá udalosť spracuje cez `@toggle`. |
| Čo robí v-model? | V `src/views/RecipesView.vue` prepája `v-model="query"` pole s premennou. Písanie mení premennú a tlačidlo s `query = ''` vyčistí aj text v poli. |
| Prečo computed? | V `src/views/HomeView.vue` je `ready` odvodené z `matches`. Obsahuje iba recepty s `missing.length === 0`. Vue výsledok uchováva, kým sa nezmení jeho reaktívny vstup. |
| Ako funguje localStorage? | V `src/stores/kitchen.js` sledujem zmeny cez `watch`. Funkcia `saveIds` uloží pole ako text cez `JSON.stringify`. Funkcia `loadIds` použije `JSON.parse`, overí pole a vráti iba známe ID. Pri chybe vráti prázdne pole. |
| Prečo používam :key? | V `src/components/RecipeList.vue` má každá karta `:key="recipe.id"`. Vue podľa neho vie, ktorá karta zostala po filtrovaní. |
| Ako pridám ďalší recept? | Do `src/data/recipes.js` doplním objekt s jedinečným ID, názvom, časom, surovinami a krokmi. Do `public/recepty/` uložím obrázok s názvom podľa ID. Novú surovinu doplním aj do `products` a `public/suroviny/`. |

## Pred odovzdaním

- Overím vo svojom ročníku, či niekto nemá rovnakú tému.
- Prejdem si ukážku bez čítania a vlastnými slovami vysvetlím, kadiaľ putuje ID suroviny po kliknutí.
- Dokážem vysvetliť pôvod kódu a obrázkov aj použité nástroje podľa pravidiel predmetu.
