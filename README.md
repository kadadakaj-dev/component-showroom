# Blueprint Showroom PWA

Táto aplikácia je progresívna webová aplikácia (PWA), ktorá slúži ako vizuálny showroom pre komponenty knižnice **BlueprintJS**. Umožňuje ti prehliadať a interaktívne testovať vybrané komponenty a získať predstavu o ich vzhľade a možnostiach, ktoré môžeš využiť vo svojich projektoch.

## Inštalácia

1. **Klonovanie projektu**

   ```bash
   git clone <url-tvojho-repo>
   cd blueprint-showroom-pwa
   ```

2. **Inštalácia závislostí**

   ```bash
   npm install
   ```

3. **Spustenie v režime vývoja**

   ```bash
   npm run dev
   ```

4. **Build pre produkciu**

   ```bash
   npm run build
   npm run preview
   ```

Aplikácia bude bežať na `http://localhost:5173` (predvolené nastavenie Vite).

## PWA Funkcionalita

- Aplikácia obsahuje súbor `manifest.json` a jednoduchý `service worker` (`sw.js`), aby bola inštalovateľná ako PWA a fungovala offline pre základné zdroje.
- Pri prvom načítaní sa cacheujú hlavné súbory a pri opätovnom načítaní sa budú servovať z cache.

## Komponenty v showroome

Showroom obsahuje ukážky týchto skupín komponentov:

- **Buttons** – rôzne varianty tlačidiel (primary, minimal, outlined…)
- **Select & Dropdown** – výber z možností pomocou komponentu `Select`
- **Table** – interaktívna tabuľka s riadkami a stĺpcami
- **Date/Time** – kalendár a výber času pomocou `DatePicker`
- **Cards** – karty na prezentáciu obsahu

Každá sekcia obsahuje krátky príklad kódu a interaktívny náhľad.

## Štruktúra projektu

```
blueprint-showroom-pwa/
├── public/
│   ├── manifest.json   # definícia PWA (ikony, názov, farby)
│   └── sw.js           # jednoduchý service worker pre cacheovanie
├── src/
│   ├── components/
│   │   ├── ButtonsDemo.jsx
│   │   ├── SelectDemo.jsx
│   │   ├── TableDemo.jsx
│   │   ├── DateTimeDemo.jsx
│   │   └── CardDemo.jsx
│   ├── App.jsx         # hlavný komponent s navigáciou medzi ukážkami
│   └── main.jsx        # vstupná brána Reactu a registrácia service workeru
├── index.html          # HTML šablóna
├── package.json        # závislosti a skripty
└── vite.config.js      # konfigurácia pre Vite
```

## Ďalšie zdroje

- Dokumentácia BlueprintJS: <https://blueprintjs.com/docs>
- Repozitár BlueprintJS na GitHube: <https://github.com/palantir/blueprint>

Tento showroom je základný a môžeš ho rozšíriť o ďalšie komponenty podľa vlastných potrieb.
