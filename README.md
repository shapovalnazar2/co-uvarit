# Čo uvariť?

Semestrálny projekt z predmetu Frontendové technológie. Aplikácia v slovenčine porovná zásoby v kuchyni s deviatimi receptami. Pri každom recepte spočíta, koľko rôznych surovín chýba. Množstvá slúžia na varenie a neovplyvňujú výsledok. Na varenie vo vode sa predpokladá dostupnosť vody.

[Otvoriť aplikáciu](https://shapovalnazar2.github.io/co-uvarit/) · [Hrianky s vajíčkom](https://shapovalnazar2.github.io/co-uvarit/#/recepty/hrianky) · [Zdrojový kód](https://github.com/shapovalnazar2/co-uvarit)

## Spustenie na počítači

Odporúčam Node.js 24 LTS s npm. Rozbaľ ZIP a v priečinku s `package.json` otvor terminál.

```sh
npm ci
npm run dev
```

Otvor adresu z terminálu, zvyčajne `http://localhost:5173/co-uvarit/`. Server zastavíš klávesmi Ctrl+C. Ak PowerShell blokuje súbor `npm.ps1`, použi `npm.cmd` namiesto `npm`.

Na kontrolu produkčnej verzie spusti tieto príkazy.

```sh
npm run build
npm run preview
```

Vite vytvorí priečinok `dist` a sprístupní ho zvyčajne na `http://localhost:4173/co-uvarit/`. Súbor `index.html` otváraj cez server. Výber a obľúbené recepty sa ukladajú v konkrétnom prehliadači pre daný protokol, hostiteľa a port. Lokálna a verejná stránka majú samostatné údaje.

## Prvý pokus

Na stránke **Domov** označ **Vajcia**, **Chlieb** a **Paradajky**. Hrianky môžeš hneď pripraviť. Syrovej omelete a zapekanému chlebu chýba syr. Označ **Syr** a sleduj presun oboch receptov. Na stránke **Recepty** vyskúšaj výraz `spagety`. Srdiečkom uložíš recept do časti **Obľúbené**.

## Kde nájdem kód

| Súbor alebo priečinok | Úloha |
| --- | --- |
| `index.html`, `src/main.js` | Slovenský dokument, vytvorenie aplikácie, zapojenie Pinie a smerovača. |
| `src/App.vue`, `src/router.js` | Spoločná navigácia, miesto pre stránku a pravidlá adries. |
| `src/views/` | Domov, zoznam s vyhľadávaním, detail, obľúbené a neznáma adresa. |
| `src/components/` | Tlačidlá, karta, zoznam, čas, ikony a oznam pri prázdnom zozname. |
| `src/data/recipes.js` | Slovník 12 surovín a deväť receptov s množstvami a postupmi. |
| `src/stores/kitchen.js` | Spoločný výber surovín, obľúbené recepty a práca s úložiskom. |
| `src/style.css`, `public/` | Vlastné štýly a lokálne obrázky. Ilustrácie a obrázky jedál vznikli pomocou generovania obrázkov. |
| `vite.config.js`, `.github/workflows/deploy.yml` | Podpriečinok webu a automatické zverejnenie. |

[Kontrola požiadaviek](KONTROLA.md) a [scenár prezentácie](PREZENTACIA.md) sú súčasťou projektu.

## Publikovanie na GitHub Pages

V existujúcom repozitári stačí odoslať zmenu aplikácie do vetvy `main`. Ak zakladáš vlastnú kópiu, postupuj takto.

1. Na GitHube vytvor prázdny verejný repozitár `co-uvarit` bez úvodných súborov. Pri inom názve uprav aj `base` vo `vite.config.js` na `'/nazov-repozitara/'`. Router a obrázky používajú túto hodnotu.
2. V repozitári otvor **Settings → Pages → Build and deployment → Source** a vyber **GitHub Actions**. Ak GitHub žiada najprv obsah, urob ďalší krok a potom spusti workflow ručne.
3. V rozbalenom projekte nahraď `TVOJE_MENO` svojím menom na GitHube a spusti príkazy.

```sh
git init -b main
git add .github .gitignore index.html package.json package-lock.json vite.config.js public src README.md KONTROLA.md PREZENTACIA.md
git commit -m "Pridať aplikáciu Čo uvariť"
git remote add origin https://github.com/TVOJE_MENO/co-uvarit.git
git push -u origin main
```

4. V **Actions → Zverejnenie na GitHub Pages** skontroluj výsledok úlohy `deploy`. Workflow nainštaluje závislosti, zostaví projekt a odošle obsah `dist`. Samostatná zmena dokumentácie v koreňovom priečinku nespustí zostavenie. Ručné spustenie je dostupné cez **Run workflow → main → Run workflow**.
5. V súkromnom okne otvor `https://TVOJE_MENO.github.io/co-uvarit/` a potom `https://TVOJE_MENO.github.io/co-uvarit/#/recepty/hrianky`. Obnov detail cez F5. Musí zostať otvorený ten istý recept. Pri vlastnej kópii aktualizuj odkazy v dokumentácii.

Nastavenie vychádza z [návodu Vite pre GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages) a [dokumentácie GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
