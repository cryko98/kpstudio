// KP Studio – website generator (Hungarian at /, Romanian at /ro/).
// Run: node scripts/build-site.mjs
// Edit SITE below when the business data is final, then run the script again.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { legal } from './legal-content.mjs';
import { studio } from './studio.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// ── Business data: replace every [bracketed] placeholder ───────────────────
export const SITE = {
  url: 'https://kpstudio.vercel.app',                              // e.g. 'https://kpstudio.ro' – enables canonical / hreflang / social image tags
  email: 'hello@kpstudio.ro',           // PLACEHOLDER – the quote form sends here
  phone: '[+40 7xx xxx xxx]',
  legalName: 'Koncz Patrik PFA',
  cui: '[CUI]',
  reg: '[F__/____/____]',
  address: { hu: '[székhely címe]', ro: '[adresa sediului]' },
  host: { hu: '[tárhelyszolgáltató neve]', ro: '[numele furnizorului de găzduire]' },
  formEndpoint: '',                     // optional form backend URL; empty = open the visitor's e-mail app
  updated: { hu: '2026. december 7.', ro: '7 decembrie 2026' },
};

const FILES = {
  home: { hu: 'index.html', ro: 'index.html' },
  terms: { hu: 'feltetelek.html', ro: 'termeni.html' },
  privacy: { hu: 'adatkezeles.html', ro: 'confidentialitate.html' },
  cookie: { hu: 'cookie.html', ro: 'cookie.html' },
};

const T = {
  hu: {
    title: 'Weboldalkészítés, webshop, SEO és motion reklám | KP Studio',
    desc: 'Weboldalkészítés, webshop készítés, SEO, motion design reklámvideók és egyedi céges szoftver Romániában – magyarul és románul. Kérj ajánlatot!',
    nav: ['Szolgáltatások', 'Motion', 'Munkáim', 'Egyedi szoftver', 'Folyamat'], cta: 'Ajánlatot kérek', menu: 'Menü',
    eyebrow: 'Digitális stúdió · Románia',
    h1: 'Weboldal, webshop, motion reklám és egyedi szoftver – <em>egy kézből.</em>',
    lead: 'Koncz Patrik vagyok. A KP Studio mögött egy ember áll: megtervezem, megépítem és élesítem, amire a vállalkozásodnak online szüksége van – magyarul és románul is.',
    cta2: 'Munkáim', fast: 'Szolgáltatástól függően <b>néhány nap vagy 1–2 hét alatt</b> megkapod, amire szükséged van.', mockCta: 'Ajánlatkérés', mockToast: 'Ajánlatkérés elküldve', badge: 'Web · Shop · Motion · Apps',
    marquee: ['Weboldalkészítés', 'Webshopkészítés', 'Motion design reklámvideók', 'Reklámképek', 'Egyedi céges szoftver'],
    sHead: ['Szolgáltatások', 'Hét dolog, amiben segíteni tudok', 'Külön-külön is kérheted, de együtt működnek a legjobban: ugyanaz a kéz tervezi a weboldalt, a hirdetést és a mögötte futó rendszert. Szolgáltatástól függően néhány nap vagy 1–2 hét alatt kész.'],
    services: [
      ['Web', 'Weboldalkészítés', 'Bemutatkozó és céges weboldalak, landing page-ek – gyorsak, telefonon is jól használhatók, keresőbarátok.', ['Céges oldal', 'Landing page', 'Többnyelvű', 'SEO alapok']],
      ['Shop', 'Webshopkészítés', 'Online áruházak fizetéssel, szállítással és készletkezeléssel – Shopify alapon vagy egyedi megoldással.', ['Shopify', 'Online fizetés', 'Futárintegráció', 'Többnyelvű']],
      ['SEO', 'SEO optimalizálás', 'Meglévő weboldalad vagy webshopod keresőoptimalizálása, hogy többen találjanak rád a Google-ben: technikai hibák javítása, gyorsítás, címek és leírások rendbetétele.', ['Technikai audit', 'Gyorsítás', 'Kulcsszavak', 'Címek és leírások']],
      ['Refresh', 'Webshop- és weboldal-korszerűsítés', 'Elavult webshop vagy weboldal felújítása: mai megjelenés, gyorsabb működés, telefonon is kényelmes vásárlás – a meglévő termékek és tartalmak megtartásával.', ['Új megjelenés', 'Mobilbarát', 'Gyorsabb betöltés', 'Adatok megtartása']],
      ['Motion', 'Motion design reklámvideók', 'Animált reklámvideók forgatás nélkül: a terméked, ajánlatod vagy márkád mozgó grafikával, közösségi médiára és weboldalra.', ['Közösségi hirdetés', 'Termékanimáció', 'Logóanimáció', 'Magyarázó videó']],
      ['Visual', 'Reklámképek', 'Hirdetéskreatívok, bannerek, közösségi posztok és termékvizuálok egységes arculattal.', ['Hirdetéskreatív', 'Banner', 'Posztsablonok', 'Termékvizuál']],
      ['Apps', 'Egyedi céges szoftver', 'Cégre szabott belső programok: leltárkezelő, nyilvántartó, munkalap- vagy ajánlatkezelő – vagy bármi más, amire a vállalkozásodban szükség van. Megbeszéljük, megtervezzük, és én kivitelezem.', ['Leltár', 'Nyilvántartás', 'Riportok', 'Jogosultságok']],
    ],
    mHead: ['Motion design', 'Reklámvideó, amit nem kell leforgatni', 'A motion design animált grafika: nincs kamera, nincs stáb, a jelenetek számítógépen készülnek. Az alábbi bemutató jelenetek kitalált márkákhoz készültek, és élőben futnak a böngésződben.'],
    fict: 'Fiktív márka', caps: ['Termékreklám · 16:9', 'Közösségi hirdetés · 9:16', 'Logóanimáció'], pause: 'Lejátszás / szünet',
    z: { tag: 'kézműves limonádé', l1: 'Valódi <em>citrom.</em>', l2: 'Semmi más.', sub: 'Frissen facsart citrom, forrásvíz, egy csipet menta.', chips: [['0%', 'hozzáadott cukor'], ['100%', 'gyümölcs'], ['4°C', 'hűtve a legjobb']], big: 'Kóstold meg!', cta: 'Rendelj online' },
    u: { lines: ['Edzés.', 'Bárhol.', 'Bármikor.'], tagl: 'PULZ fitnesz app', cap: '20 perc naponta', sm: 'Próbáld ki', cta: 'Letöltöm' },
    n: { tagl: 'szállítmányozás' },
    mList: ['Mire jó a motion reklám?', ['Közösségi hirdetések (Facebook, Instagram, TikTok)', 'Termék- és ajánlatbemutatók', 'Logóanimáció és intro', 'Magyarázó videók szolgáltatásokhoz', 'Weboldalba épített animációk']],
    wHead: ['Munkáim', 'Élő referenciák', 'Három működő oldal, amit én készítettem – kattints, és nézd meg élesben.'], go: 'Megnézem',
    work: [
      ['Webshop · Shopify', 'STIGA kerti gépek romániai webáruháza: fűnyíró traktorok, robotfűnyírók, trimmerek és tartozékok.'],
      ['Webshop · Shopify · RO/HU/EN', 'Prémium pálinkák webáruháza Székelyhídról: háromnyelvű bolt korellenőrzéssel és online rendeléssel.'],
      ['Weboldal · HU/RO', 'Villanybekötéssel foglalkozó Hargita megyei cég kétnyelvű weboldala, ajánlatkéréssel.'],
    ],
    aHead: ['Egyedi szoftver', 'Program, ami úgy működik, ahogy a céged', 'Ha a táblázatok és a papírok már nem elegek, készítek egy saját belső alkalmazást: böngészőből és telefonról is elérhető, és csak azt tudja, amire szükségetek van.'],
    aAny: 'Vagy bármi más, amire a vállalkozásodban szükség van: megbeszéljük, megtervezzük, és én kivitelezem.',
    aList: ['Leltár- és készletkezelés', 'Ügyfél- és partnernyilvántartás', 'Munkalapok, feladatok', 'Ajánlat- és rendeléskezelés', 'Riportok, kimutatások', 'Felhasználói jogosultságok'],
    inv: { title: 'Raktár – készlet', add: '+ Új tétel', k: [['Cikkek', '248'], ['Készletérték', '84 200 lei'], ['Alacsony készlet', '3']], th: ['Cikk', 'Készlet', 'Szint', 'Állapot'], rows: [['Csavar M8 × 40', '1 240 db', 85, 'Rendben'], ['Tömítőgyűrű 22 mm', '36 db', 12, 'Rendelni kell'], ['Kábel 3 × 2,5', '410 m', 60, 'Rendben'], ['Szűrőbetét A4', '92 db', 44, 'Rendben']], cap: 'Illusztráció – példa egy leltárkezelő felületére' },
    pHead: ['Folyamat', 'Négy lépés az ötlettől az élesítésig', 'A legtöbb munka néhány nap vagy 1–2 hét alatt elkészül, szolgáltatástól függően. A pontos határidőt az ajánlatban rögzítem.'],
    steps: [['Egyeztetés', 'Megbeszéljük, mire van szükséged, kinek szól és mi a cél.'], ['Ajánlat és terv', 'Írásos ajánlatot kapsz árral, határidővel és a munka tartalmával.'], ['Készítés', 'Dolgozom, közben látod a haladást, és bármikor visszajelezhetsz.'], ['Átadás és támogatás', 'Élesítés, betanítás – és utána is elérsz, ha kérdés vagy módosítás van.']],
    faq: ['GYIK', 'Gyakori kérdések', [
      ['Mennyi idő alatt készül el egy weboldal vagy webshop?', 'Szolgáltatástól függően néhány nap vagy 1–2 hét. Egy egyszerűbb weboldal vagy reklámanyag napok alatt elkészülhet, egy webshop vagy egyedi szoftver jellemzően 1–2 hét. A pontos határidőt az írásos ajánlat tartalmazza.'],
      ['Mennyibe kerül a weboldalkészítés vagy a webshop készítés?', 'Az ár a munka méretétől és tartalmától függ, ezért minden megkeresésre egyedi, írásos ajánlatot adok. Az ajánlatkérés ingyenes, és semmire nem kötelez.'],
      ['Meglévő weboldalt vagy webshopot is vállalsz?', 'Igen. Kérhetsz SEO optimalizálást, gyorsítást vagy teljes korszerűsítést is – a meglévő termékek és tartalmak megtartásával, hogy ne kelljen mindent elölről kezdeni.'],
      ['Milyen nyelven készül az oldal, és hol dolgozol?', 'Magyarul, románul vagy többnyelvűen készítek oldalakat. Online dolgozom, így Románia bármely részéről tudunk együtt dolgozni; a kapcsolattartás magyarul és románul megy.'],
      ['Mi az a motion design reklámvideó?', 'Animált grafikából készülő reklám: nincs forgatás, a jelenetek számítógépen készülnek a terméked képeiből, a logódból és a szövegeidből. Közösségi hirdetésnek, termékbemutatónak és weboldalra is jó.'],
    ]],
    qHead: ['Ajánlatkérés', 'Mondd el, mire van szükséged', 'Az ajánlatkérés ingyenes, és semmire nem kötelez. Írd le pár mondatban a tervedet, és visszajelzek.'],
    f: { name: 'Név', email: 'E-mail', phone: 'Telefon', company: 'Cég', service: 'Milyen szolgáltatás érdekel?', budget: 'Költségkeret (nem kötelező)', budgets: ['Még nem tudom', '1 000 lej alatt', '1 000 – 5 000 lej', '5 000 – 15 000 lej', '15 000 lej felett'], message: 'Miben segíthetek?', consent: ['Elolvastam és tudomásul vettem az ', 'adatkezelési tájékoztatót', '.'], send: 'Ajánlatkérés elküldése', subject: 'Ajánlatkérés', ok: 'Köszönöm! Megkaptam az üzeneted, hamarosan jelentkezem.', mail: 'Megnyílt a levelezőprogramod az előre kitöltött üzenettel – ott kattints a Küldés gombra.', err: 'Nem sikerült elküldeni. Kérlek, írj közvetlenül e-mailben.' },
    foot: { about: 'Weboldal, webshop, motion reklám, reklámkép és egyedi szoftver – magyarul és románul.', c1: 'Oldal', c2: 'Jogi információk', c3: 'Cégadatok', terms: 'Felhasználási feltételek', privacy: 'Adatkezelési tájékoztató', cookie: 'Cookie szabályzat', anpc: 'ANPC – fogyasztóvédelem', sal: 'ANPC – SAL (alternatív vitarendezés)', seat: 'Székhely', slogan: 'Kód + kreatív.', back: 'Vissza a főoldalra' },
  },
  ro: {
    title: 'Creare site-uri, magazine online, SEO, motion | KP Studio',
    desc: 'Creare site-uri web, magazine online, optimizare SEO, reclame motion design și software la comandă în România. Cere ofertă gratuită!',
    nav: ['Servicii', 'Motion', 'Portofoliu', 'Software la comandă', 'Proces'], cta: 'Cere ofertă', menu: 'Meniu',
    eyebrow: 'Studio digital · România',
    h1: 'Site-uri, magazine online, reclame motion și software la comandă – <em>dintr-un singur loc.</em>',
    lead: 'Sunt Koncz Patrik. În spatele KP Studio este un singur om: proiectez, construiesc și lansez ce are nevoie afacerea ta în online – în română și în maghiară.',
    cta2: 'Portofoliu', fast: 'În funcție de serviciu, primești ce ai nevoie <b>în câteva zile sau în 1–2 săptămâni</b>.', mockCta: 'Cere ofertă', mockToast: 'Cerere de ofertă trimisă', badge: 'Web · Shop · Motion · Apps',
    marquee: ['Creare site-uri web', 'Magazine online', 'Reclame video motion design', 'Imagini publicitare', 'Software la comandă'],
    sHead: ['Servicii', 'Șapte lucruri cu care te pot ajuta', 'Le poți cere și separat, dar funcționează cel mai bine împreună: aceeași mână proiectează site-ul, reclama și sistemul din spate. În funcție de serviciu, gata în câteva zile sau în 1–2 săptămâni.'],
    services: [
      ['Web', 'Creare site-uri web', 'Site-uri de prezentare, site-uri de firmă și landing page-uri – rapide, ușor de folosit pe telefon, prietenoase cu motoarele de căutare.', ['Site de firmă', 'Landing page', 'Multilingv', 'SEO de bază']],
      ['Shop', 'Magazine online', 'Magazine online cu plată, livrare și gestiune de stoc – pe Shopify sau cu soluție personalizată.', ['Shopify', 'Plată online', 'Integrare curier', 'Multilingv']],
      ['SEO', 'Optimizare SEO', 'Optimizarea site-ului sau a magazinului tău online existent, ca să te găsească mai mulți clienți pe Google: remedierea problemelor tehnice, viteză, titluri și descrieri puse la punct.', ['Audit tehnic', 'Viteză', 'Cuvinte cheie', 'Titluri și descrieri']],
      ['Refresh', 'Modernizare magazin online și site', 'Modernizarea unui magazin online sau a unui site învechit: aspect actual, funcționare mai rapidă, cumpărături comode și pe telefon – cu păstrarea produselor și a conținutului existent.', ['Design nou', 'Optimizat pentru mobil', 'Încărcare mai rapidă', 'Păstrarea datelor']],
      ['Motion', 'Reclame video motion design', 'Reclame video animate, fără filmare: produsul, oferta sau brandul tău în grafică animată, pentru social media și site.', ['Reclamă social media', 'Animație de produs', 'Animație de logo', 'Video explicativ']],
      ['Visual', 'Imagini publicitare', 'Creative pentru reclame, bannere, postări social media și vizualuri de produs, cu identitate unitară.', ['Creative reclame', 'Bannere', 'Șabloane postări', 'Vizual de produs']],
      ['Apps', 'Software la comandă', 'Aplicații interne făcute pe măsura firmei: gestiune de stoc, evidențe, fișe de lucru sau oferte – sau orice altceva are nevoie afacerea ta. Discutăm, proiectăm, iar eu realizez.', ['Stocuri', 'Evidențe', 'Rapoarte', 'Roluri și permisiuni']],
    ],
    mHead: ['Motion design', 'Reclame video fără filmare', 'Motion design înseamnă grafică animată: fără cameră și fără echipă de filmare, scenele se construiesc pe calculator. Scenele demonstrative de mai jos sunt făcute pentru branduri fictive și rulează live în browserul tău.'],
    fict: 'Brand fictiv', caps: ['Reclamă de produs · 16:9', 'Reclamă social media · 9:16', 'Animație de logo'], pause: 'Redare / pauză',
    z: { tag: 'limonadă artizanală', l1: 'Lămâie <em>adevărată.</em>', l2: 'Nimic altceva.', sub: 'Lămâie proaspăt stoarsă, apă de izvor, un strop de mentă.', chips: [['0%', 'zahăr adăugat'], ['100%', 'fruct'], ['4°C', 'cel mai bun rece']], big: 'Gustă acum!', cta: 'Comandă online' },
    u: { lines: ['Mișcare.', 'Oriunde.', 'Oricând.'], tagl: 'aplicația PULZ', cap: '20 de minute pe zi', sm: 'Încearcă', cta: 'Descarcă' },
    n: { tagl: 'transport și logistică' },
    mList: ['La ce ajută reclama motion?', ['Reclame pentru social media (Facebook, Instagram, TikTok)', 'Prezentări de produs și de ofertă', 'Animație de logo și intro', 'Videoclipuri explicative pentru servicii', 'Animații integrate în site']],
    wHead: ['Portofoliu', 'Proiecte live', 'Trei site-uri funcționale realizate de mine – dă click și vezi-le live.'], go: 'Vezi site-ul',
    work: [
      ['Magazin online · Shopify', 'Magazin online pentru utilaje de grădină STIGA: tractorașe de tuns gazon, roboți, trimmere și accesorii.'],
      ['Magazin online · Shopify · RO/HU/EN', 'Magazin online de pălincă premium din Săcueni: în trei limbi, cu verificare de vârstă și comandă online.'],
      ['Site de prezentare · HU/RO', 'Site bilingv pentru o firmă de branșamente electrice din județul Harghita, cu cerere de ofertă.'],
    ],
    aHead: ['Software la comandă', 'Aplicații care lucrează ca firma ta', 'Când tabelele și hârtiile nu mai ajung, construiesc o aplicație internă proprie: accesibilă din browser și de pe telefon, cu exact funcțiile de care aveți nevoie.'],
    aAny: 'Sau orice altceva are nevoie afacerea ta: discutăm, proiectăm, iar eu realizez.',
    aList: ['Gestiune de stoc și inventar', 'Evidența clienților și partenerilor', 'Fișe de lucru, sarcini', 'Oferte și comenzi', 'Rapoarte și situații', 'Roluri și permisiuni'],
    inv: { title: 'Depozit – stoc', add: '+ Articol nou', k: [['Articole', '248'], ['Valoare stoc', '84 200 lei'], ['Stoc redus', '3']], th: ['Articol', 'Stoc', 'Nivel', 'Stare'], rows: [['Șurub M8 × 40', '1 240 buc', 85, 'În regulă'], ['Garnitură 22 mm', '36 buc', 12, 'De comandat'], ['Cablu 3 × 2,5', '410 m', 60, 'În regulă'], ['Filtru A4', '92 buc', 44, 'În regulă']], cap: 'Ilustrație – exemplu de interfață pentru gestiune de stoc' },
    pHead: ['Proces', 'Patru pași de la idee la lansare', 'Majoritatea lucrărilor sunt gata în câteva zile sau în 1–2 săptămâni, în funcție de serviciu. Termenul exact îl trec în ofertă.'],
    steps: [['Discuție', 'Stabilim ce ai nevoie, cui te adresezi și care este scopul.'], ['Ofertă și plan', 'Primești o ofertă scrisă cu preț, termen și conținutul lucrării.'], ['Realizare', 'Lucrez, iar tu vezi progresul și poți da feedback oricând.'], ['Lansare și suport', 'Lansare, instruire – și rămân disponibil pentru întrebări sau modificări.']],
    faq: ['Întrebări frecvente', 'Întrebări frecvente', [
      ['În cât timp este gata un site sau un magazin online?', 'În funcție de serviciu, în câteva zile sau în 1–2 săptămâni. Un site simplu sau un material publicitar poate fi gata în câteva zile, iar un magazin online sau o aplicație la comandă durează de obicei 1–2 săptămâni. Termenul exact este trecut în oferta scrisă.'],
      ['Cât costă crearea unui site web sau a unui magazin online?', 'Prețul depinde de dimensiunea și conținutul lucrării, de aceea pentru fiecare solicitare fac o ofertă scrisă, personalizată. Cererea de ofertă este gratuită și nu te obligă la nimic.'],
      ['Lucrezi și cu site-uri sau magazine online existente?', 'Da. Poți cere optimizare SEO, îmbunătățirea vitezei sau o modernizare completă – cu păstrarea produselor și a conținutului existent, ca să nu o iei de la zero.'],
      ['În ce limbă se face site-ul și unde lucrezi?', 'Fac site-uri în română, în maghiară sau multilingve. Lucrez online, deci putem colabora din orice parte a României; comunicarea se face în română sau în maghiară.'],
      ['Ce este o reclamă video motion design?', 'O reclamă realizată din grafică animată: fără filmare, scenele se construiesc pe calculator din imaginile produsului, din logo și din textele tale. Potrivită pentru reclame pe social media, prezentări de produs și pentru site.'],
    ]],
    qHead: ['Cere ofertă', 'Spune-mi de ce ai nevoie', 'Cererea de ofertă este gratuită și nu te obligă la nimic. Descrie pe scurt proiectul și revin cu un răspuns.'],
    f: { name: 'Nume', email: 'E-mail', phone: 'Telefon', company: 'Firmă', service: 'Ce serviciu te interesează?', budget: 'Buget (opțional)', budgets: ['Încă nu știu', 'Sub 1 000 lei', '1 000 – 5 000 lei', '5 000 – 15 000 lei', 'Peste 15 000 lei'], message: 'Cu ce te pot ajuta?', consent: ['Am citit și am luat la cunoștință ', 'Politica de confidențialitate', '.'], send: 'Trimite cererea', subject: 'Cerere de ofertă', ok: 'Mulțumesc! Am primit mesajul și revin în curând.', mail: 'S-a deschis aplicația ta de e-mail cu mesajul precompletat – apasă Trimite acolo.', err: 'Trimiterea nu a reușit. Te rog scrie-mi direct pe e-mail.' },
    foot: { about: 'Site-uri, magazine online, reclame motion, imagini publicitare și software la comandă – în română și maghiară.', c1: 'Pagină', c2: 'Informații legale', c3: 'Date de identificare', terms: 'Termeni și condiții', privacy: 'Politica de confidențialitate', cookie: 'Politica de cookie-uri', anpc: 'ANPC – protecția consumatorilor', sal: 'ANPC – SAL (soluționarea alternativă a litigiilor)', seat: 'Sediu', slogan: 'Cod + creativ.', back: 'Înapoi la pagina principală' },
  },
};

const IDS = ['services', 'motion', 'work', 'apps', 'process'];
const WORK = [
  ['Tractorașe STIGA', 'tractorasestiga.ro', 'https://www.tractorasestiga.ro/', 'tractorasestiga.jpg'],
  ['Zekulhyda', 'zeku.ro', 'https://zeku.ro/', 'zeku.jpg'],
  ['APBAN Electric', 'bransamentek.ro', 'https://bransamentek.ro/', 'bransamentek.jpg'],
];
const ICONS = ['web', 'shop', 'video', 'image', 'software'].map(n => readFileSync(join(root, 'assets/icons', n + '.svg'), 'utf8').replace(/ width="24" height="24"/, ''));
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const d = (anim, delay) => `data-a="${anim}" style="--d:${delay}s"`;
const letters = (word, start, step) => [...word].map((ch, i) => `<span class="clip"><b ${d('up', (start + i * step).toFixed(2))}>${ch}</b></span>`).join('');
const SLICE = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#F6C21C"/><circle cx="50" cy="50" r="42" fill="#FFF3B0"/><g stroke="#F6C21C" stroke-width="3">${[0, 45, 90, 135].map(a => `<path d="M50,10V90" transform="rotate(${a} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="5" fill="#F6C21C"/></svg>`;
const CAN = `<svg viewBox="0 0 120 220"><rect x="8" y="10" width="104" height="200" rx="20" fill="#FFD84A"/><rect x="8" y="10" width="104" height="22" rx="11" fill="#C9D3CF"/><rect x="8" y="190" width="104" height="20" rx="10" fill="#C9D3CF"/><rect x="84" y="32" width="28" height="158" fill="#F6C21C" opacity=".55"/><circle cx="60" cy="96" r="30" fill="#FFF3B0" stroke="#F6C21C" stroke-width="5"/><g stroke="#F6C21C" stroke-width="2.5">${[0, 45, 90, 135].map(a => `<path d="M60,70V122" transform="rotate(${a} 60 96)"/>`).join('')}</g><text x="60" y="158" text-anchor="middle" font-family="Bricolage Grotesque,Arial" font-weight="800" font-size="19" fill="#0F3D2E">ZESTRA</text></svg>`;
const PTR = `<svg class="bw-cur" viewBox="0 0 40 54"><polygon points="3,3 3,47 15,36 34,36" fill="#0C2226" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;

function players(t) {
  const bubbles = [[12, 3, 0], [22, 2, 1.2], [70, 2.6, .5], [84, 1.8, 2.1], [92, 3.2, 1.6], [48, 1.6, 2.8]].map(([l, s, dl]) => `<i class="bub" style="left:${l}%;width:${s}cqw;height:${s}cqw;animation-delay:${dl}s"></i>`).join('');
  const bar = `<div class="pbar"><button type="button" data-toggle aria-label="${t.pause}"><i></i></button><div class="track"><i></i></div><span class="mono">`;
  const wide = `<div class="player p-wide" data-player style="--dur:12s"><div class="stage" aria-hidden="true">
    <div class="sc z1"><span class="blob" ${d('pop', .1)}></span><span class="slice spin">${SLICE}</span><span class="slice spin">${SLICE}</span>
      <div class="zlogo">${letters('ZESTRA', .5, .07)}</div><p class="ztag"><span class="clip"><span ${d('up', 1.3)}>${t.z.tag}</span></span></p></div>
    <div class="sc z2" ${d('wipe-up', 3)}>${bubbles}<div class="can" ${d('rise', 3.3)}><div class="float">${CAN}</div></div>
      <div><div class="txt"><span class="clip"><span ${d('up', 3.9)}>${t.z.l1}</span></span><span class="clip"><span ${d('up', 4.15)}>${t.z.l2}</span></span></div><p class="sub" ${d('fade', 4.8)}>${t.z.sub}</p></div></div>
    <div class="sc z3" ${d('wipe-circle', 6.4)}>${t.z.chips.map(([b, s], i) => `<div class="chip" ${d('pop', (6.9 + i * .35).toFixed(2))}><b>${b}</b><span>${s}</span></div>`).join('')}</div>
    <div class="sc z4" ${d('wipe-left', 9.3)}><div class="big"><span class="clip"><span ${d('up', 9.6)}>${t.z.big}</span></span></div><div><span class="cta" ${d('pop', 10.2)}>${t.z.cta}</span></div><div class="url" ${d('fade', 10.6)}>ZESTRA.EXAMPLE</div></div>
    <div class="sc z5 end" ${d('wipe-down', 11.5)}></div>
  </div>${bar}0:12</span></div></div>`;
  const tall = `<div class="player p-tall" data-player style="--dur:9s"><div class="stage" aria-hidden="true">
    <div class="sc u1">${t.u.lines.map((l, i) => `<span class="clip"><span ${d('up', (.2 + i * .3).toFixed(1))}>${l}</span></span>`).join('')}<span class="tagl" ${d('fade', 1.4)}>${t.u.tagl}</span></div>
    <div class="sc u2" ${d('wipe-up', 2.7)}><div class="phone" ${d('rise', 3)}><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#2A1D52" stroke-width="10"/><circle cx="50" cy="50" r="40" fill="none" stroke="#C8FF4D" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset=".26" transform="rotate(-90 50 50)" ${d('ring', 3.6)}/><text x="50" y="58" text-anchor="middle" font-family="Bricolage Grotesque,Arial" font-weight="800" font-size="24" fill="#fff">74%</text></svg>
      <div class="row"><i style="width:82%;--d:4s" data-a="grow"></i></div><div class="row"><i style="width:56%;--d:4.2s" data-a="grow"></i></div></div><div class="cap" ${d('fade', 4.4)}>${t.u.cap}</div></div>
    <div class="sc u3" ${d('wipe-circle', 5.8)}><span class="sm" ${d('fade', 6.3)}>${t.u.sm}</span><div class="big"><span class="clip"><span ${d('up', 6.4)}>PULZ</span></span></div><div><span class="cta" ${d('pop', 7)}>${t.u.cta}</span></div></div>
    <div class="sc u5 end" ${d('wipe-down', 8.5)}></div>
  </div>${bar}0:09</span></div></div>`;
  const sq = `<div class="player p-sq" data-player style="--dur:7s"><div class="stage" aria-hidden="true">
    <div class="sc n1"><svg viewBox="0 0 100 100" fill="none" stroke="#14213D" stroke-width="6" stroke-linejoin="round"><polygon points="10,30 50,10 90,30 50,50" fill="#E4572E" stroke="none" ${d('fade', 1.5)}/><path pathLength="1" stroke-dasharray="1" d="M10,30L50,10L90,30V70L50,90L10,70Z" ${d('draw', .2)}/><path pathLength="1" stroke-dasharray="1" d="M10,30L50,50L90,30M50,50V90" ${d('draw', .9)}/></svg>
      <div class="word">${letters('NORDVIK', 1.9, .06)}</div><span class="tagl" ${d('fade', 2.9)}>${t.n.tagl}</span><i class="line" ${d('grow', 3.1)}></i></div>
    <div class="sc n5 end" ${d('wipe-down', 6.5)}></div>
  </div>${bar}0:07</span></div></div>`;
  return { wide, tall, sq };
}

function home(lang) {
  const t = T[lang], base = lang === 'ro' ? '../' : '', p = players(t);
  const head = ([m, h, pp], cls = '') => `<div class="head reveal ${cls}"><span class="mono">${m}</span><h2>${h}</h2>${pp ? `<p>${pp}</p>` : ''}</div>`;
  const mq = `<span>${t.marquee.map(m => `<span>${m}</span>`).join('')}</span>`;
  return `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="eyebrow mono">${t.eyebrow}</p>
      <h1>${t.h1}</h1>
      <p class="lead">${t.lead}</p>
      <div class="cta-row"><a class="btn primary" href="#quote">${t.cta}<i class="tri"></i></a><a class="btn ghost" href="#work">${t.cta2}</a></div>
      <p class="fast"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg><span>${t.fast}</span></p>
    </div>
    <div class="hv">
      <div class="player" data-player style="--dur:9s"><div class="stage" aria-hidden="true"><i class="clock"></i>
        <div data-a="out" style="position:absolute;inset:0;--d:8.5s">
          <div class="bw-bar"><i></i><i></i><i></i><b>kpstudio.ro</b></div>
          <div class="bw-body">
            <div class="bw-col"><div class="sk h w90" ${d('grow', .3)}></div><div class="sk h w70" ${d('grow', .45)}></div><div class="sk w90" ${d('grow', .75)}></div><div class="sk w50" ${d('grow', .85)}></div><div class="bw-btn" ${d('pop', 1.3)}>${t.mockCta}</div></div>
            <div class="bw-img" ${d('pop', .9)}><span></span></div>
            <div class="bw-cards">${[1.6, 1.75, 1.9].map(x => `<div ${d('fade', x)}><i class="sk w70"></i><i class="sk w50"></i></div>`).join('')}</div>
          </div>
          ${PTR}
          <div class="bw-toast" ${d('pop', 4.7)}>${t.mockToast}</div>
        </div>
      </div></div>
    </div>
  </div>
</section>

<section id="services"><div class="wrap">
  ${head(t.sHead)}
  ${studio(lang, t, d)}
</div></section>

<section id="motion" class="s-ink"><div class="wrap">
  ${head(t.mHead)}
  <div class="motion-grid">
    <div class="m-wide reveal">${p.wide}<div class="pcap mono"><b>${t.caps[0]}</b><span>${t.fict}: Zestra</span></div></div>
    <div class="m-tall reveal">${p.tall}<div class="pcap mono"><b>${t.caps[1]}</b><span>Pulz</span></div></div>
    <div class="m-sq reveal" style="--rd:.1s">${p.sq}<div class="pcap mono"><b>${t.caps[2]}</b><span>${t.fict}: Nordvik</span></div></div>
    <div class="m-list reveal" style="--rd:.15s"><h3>${t.mList[0]}</h3><ul>${t.mList[1].map(x => `<li>${x}</li>`).join('')}</ul><a class="btn primary" href="#quote">${t.cta}</a></div>
  </div>
</div></section>

<section id="work" class="s-white"><div class="wrap">
  ${head(t.wHead)}
  <div class="work">${WORK.map(([name, dom, url, img], i) => `
    <a class="wk reveal" style="--rd:${i * .08}s" href="${url}" target="_blank" rel="noopener">
      <div class="frame"><div class="top mono"><i></i><i></i><i></i><span>${dom}</span></div><div class="shot"><img src="${base}assets/work/${img}" alt="${esc(name)} – ${dom}" width="960" height="600" loading="lazy"></div></div>
      <span class="mono">${t.work[i][0]}</span><h3>${name}</h3><p>${t.work[i][1]}</p><span class="go">${t.go}</span>
    </a>`).join('')}
  </div>
</div></section>

<section id="apps"><div class="wrap apps">
  <div class="reveal">
    <div class="head" style="margin-bottom:0"><span class="mono">${t.aHead[0]}</span><h2>${t.aHead[1]}</h2><p>${t.aHead[2]}</p></div>
    <ul>${t.aList.map(x => `<li>${x}</li>`).join('')}</ul>
    <p class="any">${t.aAny}</p>
    <a class="btn dark" href="#quote">${t.cta}</a>
  </div>
  <figure class="reveal" style="margin:0;--rd:.1s">
    <div class="inv reveal">
      <div class="inv-top"><b>${t.inv.title}</b><span>${t.inv.add}</span></div>
      <div class="kpis">${t.inv.k.map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
      <table><thead><tr><th>${t.inv.th[0]}</th><th>${t.inv.th[1]}</th><th class="hide-s">${t.inv.th[2]}</th><th>${t.inv.th[3]}</th></tr></thead><tbody>
      ${t.inv.rows.map(([a, b, pct, st]) => `<tr${pct < 20 ? ' class="low"' : ''}><td>${a}</td><td>${b}</td><td class="hide-s"><div class="bar"><i style="width:${pct}%"></i></div></td><td><span class="pill">${st}</span></td></tr>`).join('')}
      </tbody></table>
    </div>
    <figcaption class="mono" style="color:var(--stone);margin-top:12px">${t.inv.cap}</figcaption>
  </figure>
</div></section>

<section id="process" class="s-white"><div class="wrap">
  ${head(t.pHead)}
  <div class="steps">${t.steps.map(([a, b], i) => `<div class="step reveal" style="--rd:${i * .08}s"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>
</div></section>

<section id="faq"><div class="wrap">
  ${head([t.faq[0], t.faq[1]])}
  <div class="faq-list">${t.faq[2].map(([q, a]) => `<details class="reveal"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section id="quote" class="s-ink"><div class="wrap quote">
  <div class="info reveal">
    <div class="head" style="margin-bottom:0"><span class="mono">${t.qHead[0]}</span><h2>${t.qHead[1]}</h2><p>${t.qHead[2]}</p></div>
    <ul class="contact"><li><span class="mono">E-mail</span><a href="mailto:${SITE.email}">${SITE.email}</a></li><li><span class="mono">${t.f.phone}</span><span style="font-size:19px">${SITE.phone}</span></li></ul>
  </div>
  <form class="reveal" data-quote data-endpoint="${SITE.formEndpoint}" data-to="${SITE.email}" data-subject="${t.f.subject}" data-ok="${esc(t.f.ok)}" data-mail="${esc(t.f.mail)}" data-err="${esc(t.f.err)}" data-l-name="${t.f.name}" data-l-phone="${t.f.phone}" data-l-company="${t.f.company}" data-l-service="${esc(t.f.service)}" data-l-budget="${esc(t.f.budget)}">
    <div class="f"><label for="q-name">${t.f.name} *</label><input id="q-name" name="name" type="text" autocomplete="name" required></div>
    <div class="f"><label for="q-email">${t.f.email} *</label><input id="q-email" name="email" type="email" autocomplete="email" required></div>
    <div class="f"><label for="q-phone">${t.f.phone}</label><input id="q-phone" name="phone" type="tel" autocomplete="tel"></div>
    <div class="f"><label for="q-company">${t.f.company}</label><input id="q-company" name="company" type="text" autocomplete="organization"></div>
    <fieldset class="f full"><legend>${t.f.service}</legend><div class="chips">${t.services.map(([, name]) => `<label><input type="checkbox" name="service" value="${esc(name)}"><span>${name}</span></label>`).join('')}</div></fieldset>
    <div class="f full"><label for="q-budget">${t.f.budget}</label><select id="q-budget" name="budget"><option value=""></option>${t.f.budgets.map(b => `<option>${b}</option>`).join('')}</select></div>
    <div class="f full"><label for="q-message">${t.f.message} *</label><textarea id="q-message" name="message" required></textarea></div>
    <div class="hp" aria-hidden="true"><label>Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
    <label class="consent f full"><input type="checkbox" name="consent" required><span>${t.f.consent[0]}<a href="${FILES.privacy[lang]}" target="_blank" rel="noopener">${t.f.consent[1]}</a>${t.f.consent[2]}</span></label>
    <div class="f full"><button class="btn primary" type="submit">${t.f.send}</button></div>
    <p class="form-msg" role="status" aria-live="polite"></p>
  </form>
</div></section>`;
}

function page(lang, key, { title, desc, body, head = '' }) {
  const t = T[lang], base = lang === 'ro' ? '../' : '';
  const link = (l, k) => (lang === 'ro' ? (l === 'ro' ? '' : '../') : (l === 'ro' ? 'ro/' : '')) + FILES[k][l];
  const homeHref = key === 'home' ? '' : FILES.home[lang];
  const abs = (l, k) => SITE.url ? `${SITE.url}/${l === 'ro' ? 'ro/' : ''}${FILES[k][l] === 'index.html' ? '' : FILES[k][l]}` : '';
  const seo = SITE.url ? `
<link rel="canonical" href="${abs(lang, key)}">
<link rel="alternate" hreflang="hu" href="${abs('hu', key)}">
<link rel="alternate" hreflang="ro" href="${abs('ro', key)}">
<link rel="alternate" hreflang="x-default" href="${abs('hu', key)}">
<meta property="og:url" content="${abs(lang, key)}">
<meta property="og:image" content="${SITE.url}/assets/png/og-cover-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="KP Studio">
<meta name="twitter:image" content="${SITE.url}/assets/png/og-cover-1200x630.png">` : '';
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0C2226">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="author" content="Koncz Patrik">
<meta property="og:type" content="website">
<meta property="og:site_name" content="KP Studio">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta property="og:locale:alternate" content="${lang === 'ro' ? 'hu_HU' : 'ro_RO'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="${lang === 'ro' ? 'ro_RO' : 'hu_HU'}">${seo}
<link rel="icon" href="${base}assets/icon/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}assets/png/apple-touch-icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}assets/site.css">${head}
</head>
<body>
<a class="sr" href="#main">${lang === 'ro' ? 'Sari la conținut' : 'Ugrás a tartalomra'}</a>
<header class="nav"><div class="wrap">
  <a class="logo" href="${homeHref || '#main'}" aria-label="KP Studio"><img src="${base}assets/logo/kp-studio-horizontal-light.svg" alt="KP Studio" width="742" height="100"></a>
  <nav aria-label="${t.menu}">${t.nav.map((n, i) => `<a href="${homeHref}#${IDS[i]}">${n}</a>`).join('')}<a class="m-cta" href="${homeHref}#quote">${t.cta}</a></nav>
  <div class="lang" aria-label="Language"><a href="${link('hu', key)}" lang="hu" hreflang="hu"${lang === 'hu' ? ' aria-current="true"' : ''}>HU</a><a href="${link('ro', key)}" lang="ro" hreflang="ro"${lang === 'ro' ? ' aria-current="true"' : ''}>RO</a></div>
  <a class="btn primary" href="${homeHref}#quote">${t.cta}</a>
  <button class="burger" type="button" aria-label="${t.menu}" aria-expanded="false"><span></span></button>
</div></header>
<main id="main">${body}</main>
<footer><div class="wrap">
  <div class="foot">
    <div><img src="${base}assets/logo/kp-studio-horizontal-light.svg" alt="KP Studio" width="742" height="100"><p style="max-width:34ch">${t.foot.about}</p></div>
    <div><h4>${t.foot.c1}</h4><ul>${t.nav.map((n, i) => `<li><a href="${homeHref}#${IDS[i]}">${n}</a></li>`).join('')}<li><a href="${homeHref}#quote">${t.cta}</a></li></ul></div>
    <div><h4>${t.foot.c2}</h4><ul><li><a href="${FILES.terms[lang]}">${t.foot.terms}</a></li><li><a href="${FILES.privacy[lang]}">${t.foot.privacy}</a></li><li><a href="${FILES.cookie[lang]}">${t.foot.cookie}</a></li><li><a href="https://anpc.ro/" target="_blank" rel="noopener">${t.foot.anpc}</a></li><li><a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener">${t.foot.sal}</a></li></ul></div>
    <div><h4>${t.foot.c3}</h4><ul><li>${SITE.legalName}</li><li>CUI: ${SITE.cui}</li><li>Reg. Com.: ${SITE.reg}</li><li>${t.foot.seat}: ${SITE.address[lang]}</li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© 2026 KP Studio · ${SITE.legalName}</span><span class="mono">${t.foot.slogan}</span></div>
</div></footer>
<script src="${base}assets/site.js" defer></script>
</body>
</html>
`;
}

function structured(lang) {
  const t = T[lang], u = SITE.url, home = u + (lang === 'ro' ? '/ro/' : '/');
  const data = [
    { '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': u + '/#business', name: 'KP Studio', legalName: SITE.legalName, url: home,
      logo: u + '/assets/png/app-icon-512.png', image: u + '/assets/png/og-cover-1200x630.png', description: t.desc, slogan: t.foot.slogan,
      founder: { '@type': 'Person', name: 'Koncz Patrik' }, address: { '@type': 'PostalAddress', addressCountry: 'RO' },
      areaServed: { '@type': 'Country', name: 'Romania' }, knowsLanguage: ['hu', 'ro'],
      hasOfferCatalog: { '@type': 'OfferCatalog', name: t.sHead[0], itemListElement: t.services.map(([, name, text]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description: text, areaServed: 'RO' } })) } },
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': u + '/#website', url: u + '/', name: 'KP Studio', inLanguage: ['hu', 'ro'], publisher: { '@id': u + '/#business' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang, mainEntity: t.faq[2].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  return data.map(x => `\n<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('');
}

const out = (rel, html) => { const f = join(root, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); console.log('wrote', rel); };
for (const lang of ['hu', 'ro']) {
  const dir = lang === 'ro' ? 'ro/' : '';
  out(dir + FILES.home[lang], page(lang, 'home', { title: T[lang].title, desc: T[lang].desc, body: home(lang), head: SITE.url ? structured(lang) : '' }));
  for (const key of ['terms', 'privacy', 'cookie']) {
    const doc = legal(lang, key, SITE, FILES);
    out(dir + FILES[key][lang], page(lang, key, {
      title: `${doc.title} – KP Studio`, desc: doc.title + ' – KP Studio',
      body: `<article class="legal"><div class="wrap"><h1>${doc.title}</h1><span class="upd mono">${doc.updated}</span>${doc.html}<p style="margin-top:48px"><a href="${FILES.home[lang]}">← ${T[lang].foot.back}</a></p></div></article>`,
    }));
  }
}

// robots.txt, sitemap.xml (with language alternates) and a 404 page
if (SITE.url) {
  const loc = (l, k) => `${SITE.url}/${l === 'ro' ? 'ro/' : ''}${FILES[k][l] === 'index.html' ? '' : FILES[k][l]}`;
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.keys(FILES).flatMap(k => ['hu', 'ro'].map(l => `  <url>
    <loc>${loc(l, k)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="hu" href="${loc('hu', k)}"/>
    <xhtml:link rel="alternate" hreflang="ro" href="${loc('ro', k)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('hu', k)}"/>
    <priority>${k === 'home' ? '1.0' : '0.3'}</priority>
  </url>`)).join('\n');
  out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
  out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
}
out('404.html', `<!doctype html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>404 – KP Studio</title><link rel="icon" href="/assets/icon/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css"></head><body style="background:var(--ink);color:var(--paper);min-height:100vh;display:grid;place-items:center;text-align:center"><main class="wrap"><img src="/assets/logo/kp-studio-horizontal-light.svg" alt="KP Studio" width="742" height="100" style="height:28px;width:auto;margin:0 auto 40px"><h1 style="font-size:clamp(40px,8vw,84px)">404</h1><p style="color:var(--soft);margin:18px 0 32px">Ez az oldal nem található. · Pagina nu a fost găsită.</p><p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn primary" href="/">Főoldal</a><a class="btn ghost" href="/ro/">Pagina principală</a></p></main></body></html>\n`);
