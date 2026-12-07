# KP Studio

![KP Studio](assets/png/og-cover-1200x630.png)

A **KP Studio** weboldala és arculata egy helyen.

**Kód + kreatív.** · Cod + creativ. · Code + creative.

## Weboldal

A repó gyökerében a KP Studio weboldala van: magyarul az [`index.html`](index.html), románul a [`ro/index.html`](ro/index.html). Statikus oldal, nincs szükség szerverre – GitHub Pages-en, Vercelen vagy bármilyen tárhelyen futtatható.

| Fájl | Mi ez |
|------|-------|
| `scripts/build-site.mjs` | A főoldal szövegei (HU + RO) és a cégadatok – **itt kell szerkeszteni** |
| `scripts/legal-content.mjs` | A jogi oldalak szövege (HU + RO) |
| `assets/site.css`, `assets/site.js` | Megjelenés, animációk, űrlap |
| `assets/work/` | A referenciák képernyőképei |

Szerkesztés után futtasd ezt, ez írja újra a HTML fájlokat:

```
node scripts/build-site.mjs
```

### Élesítés előtt kitöltendő

A `scripts/build-site.mjs` elején lévő `SITE` blokkban:

- `email` – most helykitöltő (`hello@kpstudio.ro`); az ajánlatkérő űrlap erre a címre küld
- `phone`, `cui`, `reg`, `address` – a PFA bejegyzése után
- `host` – a tárhelyszolgáltató neve (az adatkezelési tájékoztatóba kerül)
- `url` – a végleges domain (ettől kerülnek be a canonical / hreflang / megosztási kép címkék)
- `formEndpoint` – ha üres, az űrlap a látogató levelezőprogramját nyitja meg; ha megadsz egy űrlapfogadó címet, oda küldi az adatokat

A jogi oldalak (felhasználási feltételek, adatkezelési tájékoztató, cookie szabályzat) gondosan megírt sablonok, de nem helyettesítik a jogi ellenőrzést – élesítés előtt nézesd át ügyvéddel vagy a könyvelőddel.

## Arculat

A képes arculati kézikönyv a [`brand-guide.html`](brand-guide.html). A korábbi logóváltozatok: [`variants.html`](variants.html), [`ablak.html`](ablak.html).

## Mit csinál a KP Studio

| # | Magyar | Română |
|---|--------|--------|
| 01 · Web | Weboldalkészítés | Creare site-uri web |
| 02 · Shop | Webshopkészítés | Magazine online |
| 03 · SEO | SEO optimalizálás meglévő weboldalhoz, webshophoz | Optimizare SEO |
| 04 · Refresh | Webshop- és weboldal-korszerűsítés | Modernizare magazin online și site |
| 05 · Motion | Motion design reklámvideók | Reclame video motion design |
| 06 · Visual | Reklámképek | Imagini publicitare |
| 07 · Apps | Egyedi szoftver (leltárkezelő, nyilvántartó, belső céges appok) | Software la comandă |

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
| Ink | `#0C2226` | Szöveg, sötét háttér, a logó betűi |
| Paper | `#EFF5F2` | Alap világos háttér |
| Signal | `#2ED3B7` | Kiemelés sötét háttéren: a play jel, elsődleges gomb |
| Signal (világos háttéren) | `#0B8A7C` | A play jel világos háttéren |
| Signal Deep | `#08695F` | Türkiz szöveg világos háttéren |
| Graphite | `#123036` | Kártyák sötét háttéren |
| Stone | `#4F6462` | Másodlagos szöveg |
| Mist | `#D5E0DB` | Vonalak, elválasztók |

Türkiz gombon mindig sötét (Ink) felirat legyen.

## Betűtípusok

Mind ingyenes Google Font, magyar és román ékezetekkel.

- **Bricolage Grotesque** (700) – címsorok
- **Inter** (400 / 600) – folyószöveg
- **JetBrains Mono** (400) – címkék, adatok

Webes projektben a [`brand/tokens.css`](brand/tokens.css) fájl tartalmazza a színeket és betűket CSS változóként.

## A logófájlok újragenerálása

A logó geometriája egy helyen, a `scripts/build-brand.mjs` fájlban van. Módosítás után:

```
node scripts/build-brand.mjs
node scripts/export-png.mjs
```

Az első az SVG-ket, a második a PNG-ket készíti el (a másodikhoz Google Chrome kell).

## Írásmód

Mindig **KP Studio** – két szó, nagy K és P, „Studio” ékezet nélkül.
