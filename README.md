# KP Studio – brand

![KP Studio](assets/png/og-cover-1200x630.png)

A **KP Studio** arculata: logó, színek, tipográfia, hangnem és minden letölthető fájl egy helyen.

**Kód + kreatív.** · Cod + creativ. · Code + creative.

A teljes, képes arculati kézikönyv az [`index.html`](index.html) – nyisd meg böngészőben, vagy kapcsold be a GitHub Pages-t a repón (Settings → Pages → Branch: `main`, mappa: `/root`), és online is elérhető lesz.

**Logóváltozatok:** a [`variants.html`](variants.html) oldalon öt logóirány és hét színvilág hasonlítható össze, a színek kattintással válthatók. A kiválasztott Ablak irány hat modern változata az [`ablak.html`](ablak.html) oldalon van.

## Mit csinál a KP Studio

| # | Magyar | Română |
|---|--------|--------|
| 01 · Web | Weboldalkészítés | Creare site-uri web |
| 02 · Shop | Webshopkészítés | Magazine online |
| 03 · Video | Reklámvideók | Videoclipuri publicitare |
| 04 · Visual | Reklámképek | Imagini publicitare |
| 05 · Apps | Egyedi szoftver (leltárkezelő, nyilvántartó, belső céges appok) | Software la comandă |

## A logó

A két betű a stúdió két oldalát rejti: a **K**-ban egy kódzárójel (`<`) – ez a fejlesztés; a **P**-ben egy lejátszás gomb (▶) – ez a kreatív tartalom.

| Változat | Fájl | Mikor |
|----------|------|-------|
| Fekvő | `assets/logo/kp-studio-horizontal*.svg` | Elsődleges logó: weboldal fejléc, dokumentumok, számla |
| Álló | `assets/logo/kp-studio-stacked*.svg` | Négyzetes helyre: névjegy, matrica |
| Jel | `assets/logo/kp-mark*.svg` | Kis méretben, ahol a név már szerepel mellette |
| App ikon / favicon | `assets/icon/` | Böngészőfül, alkalmazás ikon |
| Közösségi média | `assets/social/` | Profilkép (1024×1024), borító / megosztási kép (1200×630) |
| PNG | `assets/png/` | Ahol nem tölthető fel SVG (Facebook, Instagram, Google Cégprofil) |

Utótagok: nincs utótag = világos háttérre · `-light` = sötét háttérre · `-mono-ink` / `-mono-white` = egyszínű.

## Színek

| Név | HEX | Szerep |
|-----|-----|--------|
| Ink | `#101114` | Szöveg, sötét háttér, a logó betűi |
| Paper | `#F4F1EA` | Alap világos háttér |
| Signal | `#FF4A1C` | Kiemelés: a play jel, elsődleges gomb |
| Signal Deep | `#C2330B` | Narancs szöveg világos háttéren |
| Graphite | `#2A2C31` | Kártyák sötét háttéren |
| Stone | `#6F6C66` | Másodlagos szöveg |
| Mist | `#E4E0D6` | Vonalak, elválasztók |

Arány: kb. 60% Paper, 30% Ink, 10% Signal. Narancs gombon mindig sötét (Ink) felirat legyen.

## Betűtípusok

Mind ingyenes Google Font, magyar és román ékezetekkel.

- **Bricolage Grotesque** (700) – címsorok
- **Inter** (400 / 600) – folyószöveg
- **JetBrains Mono** (400) – címkék, adatok

Webes projektben a [`brand/tokens.css`](brand/tokens.css) fájl tartalmazza a színeket és betűket CSS változóként.

## A fájlok újragenerálása

A logó geometriája egy helyen, a `scripts/build-brand.mjs` fájlban van. Módosítás után:

```
node scripts/build-brand.mjs
node scripts/export-png.mjs
```

Az első az SVG-ket, a második a PNG-ket készíti el (a másodikhoz Google Chrome kell).

## Írásmód

Mindig **KP Studio** – két szó, nagy K és P, „Studio” ékezet nélkül.
