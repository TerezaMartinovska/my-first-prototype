# my-first-prototype

Minimální funkční prototyp pro `PRD_Sportovni_vyzvy.md`.

## Spuštění

Otevřete `index.html` v prohlížeči.

Pokud chcete lokální server:

```bash
python3 -m http.server 8000
```

Poté otevřete `http://localhost:8000`.

## Rozsah prototypu

- Simulované přihlášení přes Slack
- Přehled aktivní i archivní výzvy
- Přihlášení do aktivní výzvy nebo režim pouhého nahlížení
- Zápis aktivit s validací, jednotkami a výpočtem bodů
- Automatický leaderboard
- Read-only archiv a viditelná auditní stopa

## Aktuální stav

Prototyp aktuálně pokrývá hlavní uživatelský tok z PRD:

1. Přihlášení přes simulovaný Slack login
2. Zobrazení aktuální výzvy jako hlavní položky
3. Rozhodnutí, zda se uživatel do výzvy zapojí, nebo ji bude jen sledovat
4. Přístup do osobního dashboardu pouze pro účastníky výzvy
5. Zadávání aktivit do aktivní výzvy
6. Průběžné sledování pořadí, bodů, osobního cíle a vlastních zápisů

## Implementováno

- Aktuální výzva je zvýrazněná a archiv je odsunutý do méně důležité části stránky.
- Uživatel, který se nepřihlásí jako účastník, vidí pouze přehled výzvy a výsledky.
- Účastník po přihlášení do výzvy získá vlastní dashboard.
- Dashboard obsahuje:
  - osobní body, pořadí a počet zápisů
  - osobní výzvu s vlastním cílem
  - vyhodnocení cíle jako průběžné plnění
  - formulář pro zadání aktivit
  - vlastní zápisy
  - srovnání s ostatními přes jednoduchý graf
- Leaderboard se přepočítává automaticky.
- První tři místa mají medaile.
- Katalog aktivit je rozdělený do skupin a obsahuje i kulturní aktivity rozepsané na konkrétní položky.
- U aktivit jsou vidět jednotky a v katalogu i emoji podle typu aktivity.
- Poslední zápisy a auditní stopa jsou v pravém panelu jako doplňkové informace.
- Obecná pravidla jsou shrnutá až na konci detailu výzvy.

## Progres vůči PRD

Hotovo v prototypové podobě:

- přihlášení uživatele
- přehled výzev
- aktivní vs. historická výzva
- přihlášení do výzvy
- zapisování aktivit
- automatický leaderboard
- read-only archiv
- auditní stopa
- transparentní výpočet bodů

Zjednodušeno oproti PRD:

- Slack login je pouze simulovaný
- data jsou uložená jen v paměti v `app.js`
- neexistuje backend, databáze ani role-based administrace mimo seedovaná data
- administrátorské zásahy nejsou zpracované jako samostatné workflow
- historická data nejsou importovaná z Excelu, ale ručně nasazená jako demo data
- katalog aktivit a kulturní položky jsou částečně doplněné jako produktový návrh tam, kde PRD není úplně konkrétní

## Otevřené body

- napojení na skutečný Slack OAuth
- perzistence dat
- přesnější pravidla pro zimní katalog podle zdrojového Excelu
- rozlišení administrátorských oprávnění a zásahů
- jemnější definice kulturních aktivit a jejich bodování, pokud bude doplněna ve vstupních podkladech
