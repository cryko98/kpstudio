// Demo scenes: the hero mock and the interactive services showcase.
// Every demo shows a realistic page for a made-up business (Tecton, Bruma, Verde, Zestra) – no wireframe placeholders.
const L = {
  hu: {
    hint: 'Válassz egy szolgáltatást – a bemutató élőben mutatja, miről van szó.',
    tec: { tab: 'Tecton – Felújítás kulcsrakészen', nav: ['Szolgáltatások', 'Referenciák', 'Rólunk'], contact: 'Kapcsolat', h: 'Felújítás kulcsrakészen, határidőre', p: 'A tetőtől a burkolatig egy csapat végzi a munkát – ingyenes helyszíni felméréssel.', link: 'Referenciáink', cards: [['Tetőfedés', 'Csere és javítás'], ['Burkolás', 'Fürdő, konyha, terasz'], ['Festés', 'Kül- és beltér']] },
    bru: { nav: ['Kávék', 'Előfizetés', 'Rólunk'], h: 'Frissen pörkölt kávé minden reggelre', p: 'Kis tételben pörköljük, és két napon belül nálad van.', btn: 'Megrendelem', tag: 'Kézműves pörkölő' },
    ver: { nav: ['Szobanövények', 'Kaspók', 'Ajándék'], search: 'Keresés…', title: 'Népszerű növények', all: 'Összes termék', cart: 'Kosárba', added: 'Hozzáadva a kosárhoz', notes: ['Könnyen tartható', 'Világos helyre', 'Kevés vizet kér'], h: 'Zöldebb otthon, házhoz szállítva', p: 'Egészséges szobanövények, gondosan csomagolva.', btn: 'Vásárlás' },
    seo: { q: 'szobanövény rendelés online', mine: 'A te oldalad', vis: 'Látogatók', res: [['Verde', 'verde · szobanövények', 'Verde – szobanövények házhoz szállítva', 'Egészséges szobanövények és kaspók, gondos csomagolásban, 2 napon belül.'], ['Levélke', 'levélke · webáruház', 'Szobanövények széles választékban – Levélke', 'Növények kezdőknek és gyűjtőknek, ápolási tanácsokkal.'], ['Páfrányos', 'páfrányos · növények', 'Páfrányos – növények és kiegészítők', 'Virágföld, tápoldat és kaspók egy helyen.'], ['Kaspó & Co', 'kaspó & co · bolt', 'Kaspók és növénytartók – Kaspó & Co', 'Kerámia és fém kaspók minden méretben.']] },
    old: { title: 'VERDE NÖVÉNYBOLT', hello: '*** Üdvözöljük honlapunkon! ***', menu: ['Főoldal', 'Termékek', 'Árlista', 'Kapcsolat', 'Vendégkönyv'], text: 'Kedves Látogató! Üzletünkben szobanövények, kaspók és virágföld kaphatók. Rendelésfelvétel telefonon vagy személyesen, hétköznap 8-tól 16 óráig. Az árak tájékoztató jellegűek.', count: 'Látogatók száma: 004217', best: 'Ajánlott felbontás: 800×600', before: 'Előtte', after: 'Utána' },
    tl: ['Logó', 'Szöveg', 'Háttér'],
    ad: { h: 'Valódi citrom.', s: 'Kézműves limonádé', c: 'Kóstold meg' },
    app: { name: 'Rendeléskezelő', menu: ['Áttekintés', 'Rendelések', 'Készlet', 'Ügyfelek', 'Riportok'], week: 'Ez a hét', k: ['Rendelések', 'Bevétel', 'Nyitott feladat'], days: ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'], latest: 'Legutóbbi rendelések', rows: [['#1042', 'Kovács B.', '320 lei', 'Kész'], ['#1041', 'Popescu A.', '1 150 lei', 'Szállítás alatt'], ['#1040', 'Nagy T.', '89 lei', 'Kész']] },
  },
  ro: {
    hint: 'Alege un serviciu – demonstrația îți arată live despre ce este vorba.',
    tec: { tab: 'Tecton – Renovări la cheie', nav: ['Servicii', 'Portofoliu', 'Despre noi'], contact: 'Contact', h: 'Renovări la cheie, la termen', p: 'De la acoperiș la gresie, o singură echipă – cu evaluare gratuită la fața locului.', link: 'Lucrările noastre', cards: [['Acoperișuri', 'Înlocuire și reparații'], ['Gresie și faianță', 'Baie, bucătărie, terasă'], ['Zugrăveli', 'Interior și exterior']] },
    bru: { nav: ['Cafele', 'Abonament', 'Despre noi'], h: 'Cafea proaspăt prăjită, în fiecare dimineață', p: 'Prăjim în loturi mici și ajunge la tine în două zile.', btn: 'Comandă', tag: 'Prăjitorie artizanală' },
    ver: { nav: ['Plante', 'Ghivece', 'Cadouri'], search: 'Caută…', title: 'Plante populare', all: 'Toate produsele', cart: 'În coș', added: 'Adăugat în coș', notes: ['Ușor de îngrijit', 'Loc luminos', 'Puțină apă'], h: 'O casă mai verde, livrată la ușă', p: 'Plante de apartament sănătoase, ambalate cu grijă.', btn: 'Cumpără' },
    seo: { q: 'plante de apartament online', mine: 'Site-ul tău', vis: 'Vizitatori', res: [['Verde', 'verde · plante de apartament', 'Verde – plante de apartament cu livrare', 'Plante sănătoase și ghivece, ambalate cu grijă, livrate în 2 zile.'], ['Frunzar', 'frunzar · magazin online', 'Plante de apartament pentru orice casă – Frunzar', 'Plante pentru începători și colecționari, cu sfaturi de îngrijire.'], ['Ferigărie', 'ferigărie · plante', 'Ferigărie – plante și accesorii', 'Pământ de flori, îngrășăminte și ghivece într-un singur loc.'], ['Ghiveci & Co', 'ghiveci & co · magazin', 'Ghivece și suporturi – Ghiveci & Co', 'Ghivece din ceramică și metal, în toate mărimile.']] },
    old: { title: 'MAGAZINUL DE PLANTE VERDE', hello: '*** Bine ați venit pe site-ul nostru! ***', menu: ['Acasă', 'Produse', 'Lista de prețuri', 'Contact', 'Carte de oaspeți'], text: 'Stimate vizitator! În magazinul nostru găsiți plante de apartament, ghivece și pământ de flori. Comenzile se preiau telefonic sau personal, de luni până vineri, între orele 8 și 16. Prețurile sunt orientative.', count: 'Număr vizitatori: 004217', best: 'Rezoluție recomandată: 800×600', before: 'Înainte', after: 'După' },
    tl: ['Logo', 'Text', 'Fundal'],
    ad: { h: 'Lămâie adevărată.', s: 'Limonadă artizanală', c: 'Gustă acum' },
    app: { name: 'Gestiune comenzi', menu: ['Panou', 'Comenzi', 'Stoc', 'Clienți', 'Rapoarte'], week: 'Săptămâna aceasta', k: ['Comenzi', 'Venituri', 'Sarcini deschise'], days: ['L', 'Ma', 'Mi', 'J', 'V', 'S', 'D'], latest: 'Ultimele comenzi', rows: [['#1042', 'Kovács B.', '320 lei', 'Finalizată'], ['#1041', 'Popescu A.', '1 150 lei', 'În livrare'], ['#1040', 'Nagy T.', '89 lei', 'Finalizată']] },
  },
};

// ── illustrations ──────────────────────────────────────────────────────────
const HOUSE = `<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="tc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE0F2"/><stop offset="1" stop-color="#FBE9D4"/></linearGradient></defs><rect width="200" height="150" fill="url(#tc-sky)"/><circle cx="162" cy="32" r="15" fill="#FFD27A"/><path d="M0 116Q60 98 120 112T200 106V150H0Z" fill="#9CC28B"/><rect x="52" y="68" width="92" height="58" fill="#FFF8EE"/><polygon points="40,70 98,28 156,70" fill="#C8492A"/><rect x="118" y="36" width="12" height="22" fill="#8F3A24"/><rect x="88" y="92" width="20" height="34" rx="2" fill="#2F4858"/><g fill="#9FD0E6" stroke="#fff" stroke-width="2"><rect x="62" y="82" width="18" height="18"/><rect x="118" y="82" width="18" height="18"/></g><rect x="22" y="106" width="4" height="20" fill="#6B4A32"/><circle cx="24" cy="98" r="16" fill="#5E9A62"/><rect x="176" y="108" width="4" height="14" fill="#6B4A32"/><circle cx="178" cy="100" r="12" fill="#6FAE72"/></svg>`;
const COFFEE = `<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice"><rect width="160" height="120" fill="#E7D3BC"/><circle cx="96" cy="64" r="52" fill="#DCC1A3"/><rect x="40" y="20" width="52" height="82" rx="5" fill="#3B2A20"/><rect x="40" y="20" width="52" height="12" rx="5" fill="#57402F"/><rect x="48" y="48" width="36" height="30" rx="2" fill="#F6EFE6"/><text x="66" y="62" text-anchor="middle" font-family="Bricolage Grotesque,Arial" font-weight="800" font-size="8" fill="#3B2A20">BRUMA</text><rect x="54" y="67" width="24" height="2" fill="#C8763A"/><path d="M100 78h34v10a17 17 0 0 1-34 0z" fill="#FFF8EE"/><path d="M134 80h5a6 6 0 0 1 0 12h-6" fill="none" stroke="#FFF8EE" stroke-width="3.5"/><ellipse cx="117" cy="78" rx="17" ry="4" fill="#4B3426"/><path d="M110 68q-4-6 0-12M120 68q-4-6 0-12" fill="none" stroke="#FFF8EE" stroke-width="2" stroke-linecap="round" opacity=".8"/><g fill="#57402F"><ellipse cx="24" cy="100" rx="6" ry="4" transform="rotate(-30 24 100)"/><ellipse cx="146" cy="24" rx="6" ry="4" transform="rotate(25 146 24)"/><ellipse cx="132" cy="110" rx="5" ry="3.4" transform="rotate(-15 132 110)"/></g></svg>`;
const POT = `<polygon points="36,64 64,64 60,90 40,90" fill="#C8763A"/><rect x="33" y="60" width="34" height="7" rx="2" fill="#B5652E"/>`;
const PLANTS = [
  [`#E3EEDD`, `<g fill="#2F6B45"><ellipse cx="50" cy="36" rx="13" ry="22" transform="rotate(-34 50 62)"/><ellipse cx="50" cy="36" rx="13" ry="22" transform="rotate(34 50 62)"/></g><ellipse cx="50" cy="34" rx="13" ry="23" fill="#3F8A58"/><path d="M50 14v46" stroke="#2F6B45" stroke-width="1.6"/>`],
  [`#F1E8DC`, `<path d="M50 62V18" stroke="#6B4A32" stroke-width="2.4"/><g fill="#3F8A58"><ellipse cx="40" cy="24" rx="9" ry="6" transform="rotate(-25 40 24)"/><ellipse cx="60" cy="30" rx="9" ry="6" transform="rotate(25 60 30)"/><ellipse cx="39" cy="40" rx="10" ry="6.5" transform="rotate(-20 39 40)"/><ellipse cx="61" cy="46" rx="10" ry="6.5" transform="rotate(20 61 46)"/><ellipse cx="50" cy="15" rx="7" ry="9"/></g>`],
  [`#E6ECE9`, `<g fill="#4E9A6A">${[-44, -22, 0, 22, 44].map(a => `<polygon points="45,64 50,${a ? 22 : 12} 55,64" transform="rotate(${a} 50 64)"/>`).join('')}</g>`],
].map(([bg, body]) => `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="${bg}"/>${body}${POT}</svg>`);
const CAN = `<svg viewBox="0 0 60 110"><rect x="4" y="5" width="52" height="100" rx="10" fill="#FFF7DC"/><rect x="4" y="5" width="52" height="11" rx="5.5" fill="#C9D3CF"/><rect x="4" y="95" width="52" height="10" rx="5" fill="#C9D3CF"/><circle cx="30" cy="48" r="15" fill="#FFE98A" stroke="#F6C21C" stroke-width="2.5"/><g stroke="#F6C21C" stroke-width="1.3">${[0, 45, 90, 135].map(a => `<path d="M30,35V61" transform="rotate(${a} 30 48)"/>`).join('')}</g><text x="30" y="80" text-anchor="middle" font-family="Bricolage Grotesque,Arial" font-weight="800" font-size="9.5" fill="#0F3D2E">ZESTRA</text></svg>`;
const CUR = cls => `<svg class="${cls}" viewBox="0 0 40 54"><polygon points="3,3 3,47 15,36 34,36" fill="#0C2226" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;
const ICO = [
  'M3 12 12 4l9 8M6 10v9h12v-9',
  'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  'M4 4h13v6H4zM17 7h3v6h-8v3M11 16h2v5h-2z',
].map(p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="${p}"/></svg>`);
const BAG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4.5 8h15l-1.2 12H5.7L4.5 8z"/><path d="M9 11V6.5a3 3 0 0 1 6 0V11"/></svg>`;
const GLASS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>`;
const LEAF = `<svg viewBox="0 0 24 24"><path d="M4 20C4 9 10 4 20 4c0 10-5 16-16 16z" fill="#7BB661"/><path d="M4 20 14 10" stroke="#23422F" stroke-width="1.6"/></svg>`;

// ── hero: a renovation company's website, the visitor sends a quote request ──
export function heroMock(lang, t, d) {
  const s = L[lang].tec;
  return `<div class="hv">
      <div class="player" data-player style="--dur:9s"><div class="stage" aria-hidden="true"><i class="clock"></i>
        <div data-a="out" style="position:absolute;inset:0;--d:8.5s">
          <div class="bw-bar"><i></i><i></i><i></i><b>${s.tab}</b></div>
          <div class="tc">
            <div class="tc-nav" ${d('fade', .2)}><b>TECTON</b>${s.nav.map(n => `<span>${n}</span>`).join('')}<span class="out">${s.contact}</span></div>
            <div class="tc-hero">
              <div><div class="tc-h" ${d('fade', .45)}>${s.h}</div><p ${d('fade', .7)}>${s.p}</p><div class="tc-cta"><span class="tc-btn" ${d('pop', 1.1)}>${t.mockCta}</span><span ${d('fade', 1.3)}>${s.link} →</span></div></div>
              <div class="tc-img" ${d('fade', .8)}>${HOUSE}</div>
            </div>
            <div class="tc-cards">${s.cards.map(([a, b], i) => `<div ${d('fade', (1.5 + i * .15).toFixed(2))}><i>${ICO[i]}</i><b>${a}</b><small>${b}</small></div>`).join('')}</div>
          </div>
          ${CUR('bw-cur')}
          <div class="bw-toast" ${d('pop', 4.7)}>${t.mockToast}</div>
        </div>
      </div></div>
    </div>`;
}

// ── services showcase ──────────────────────────────────────────────────────
export function studio(lang, t, d) {
  const s = L[lang];
  const verdeNav = `<div class="vd-nav"><b>${LEAF}verde</b>${s.ver.nav.map(n => `<span>${n}</span>`).join('')}`;
  const ad = (cls, delay, size) => `<figure class="ad ${cls}" ${d('pop', delay)}><div><i></i><span class="adt"><small>ZESTRA</small><b>${s.ad.h}</b><em>${s.ad.c}</em></span><span class="adc">${CAN}</span></div><figcaption>${size}</figcaption></figure>`;

  const panels = [
    // website – the same coffee roastery site on desktop and on a phone
    `<div class="p-web">
      <div class="win" ${d('fade', .1)}><div class="wbar"><i></i><i></i><i></i></div><div class="br">
        <div class="br-nav" ${d('fade', .4)}><b>Bruma</b>${s.bru.nav.map(n => `<span>${n}</span>`).join('')}</div>
        <div class="br-hero"><div><small ${d('fade', .55)}>${s.bru.tag}</small><div class="br-h" ${d('fade', .65)}>${s.bru.h}</div><p ${d('fade', .85)}>${s.bru.p}</p><span class="br-btn" ${d('pop', 1.15)}>${s.bru.btn}</span></div><div class="br-img" ${d('fade', .8)}>${COFFEE}</div></div>
      </div></div>
      <div class="ph" ${d('rise', 1.5)}><div class="br-nav"><b>Bruma</b><u></u></div><div class="br-img" ${d('fade', 2.2)}>${COFFEE}</div><div class="br-h" ${d('fade', 2.4)}>${s.bru.h}</div><span class="br-btn" ${d('pop', 2.8)}>${s.bru.btn}</span></div>
      <span class="lbl a" ${d('fade', 1.3)}>1440 px</span><span class="lbl b" ${d('fade', 3)}>390 px</span>
    </div>`,
    // webshop – a plant shop: add to cart
    `<div class="p-shop">
      ${verdeNav}<span class="vd-search">${GLASS}${s.ver.search}</span><span class="cart">${BAG}<b ${d('pop', 3)}>1</b></span></div>
      <div class="vd-title"><b>${s.ver.title}</b><span>${s.ver.all} →</span></div>
      <div class="prods">${[['Monstera', '89'], ['Ficus lyrata', '129'], ['Aloe vera', '59']].map(([name, p], i) => `<div class="prod" ${d('fade', (.2 + i * .15).toFixed(2))}><div class="pimg">${PLANTS[i]}</div><b>${name}</b><small>${s.ver.notes[i]}</small><div class="prow"><strong>${p} lei</strong><span class="pbtn">${s.ver.cart}${i === 1 ? `<em ${d('fade', 2.8)}>✓</em>` : ''}</span></div></div>`).join('')}</div>
      ${CUR('st-cur')}<div class="stoast" ${d('pop', 4)}>${s.ver.added}</div>
    </div>`,
    // SEO – the client's page climbs a search result list
    `<div class="p-seo">
      <div class="sbar">${GLASS}<span>${s.seo.q}</span></div>
      <div class="serp">${s.seo.res.map(([site, url, title, snip], i) => `<div class="res${i ? '' : ' mine'}" data-a="${i ? 'seodn' : 'seoup'}" style="--d:1.6s"><span class="fav">${site[0]}</span><span class="site"><b>${site}</b>${url}</span><span class="ttl">${title}</span><span class="snip">${snip}</span>${i ? '' : `<em ${d('pop', 2.9)}>1.</em><u>${s.seo.mine}</u>`}</div>`).join('')}</div>
      <div class="trend" ${d('fade', .3)}><small>${s.seo.vis}</small><svg viewBox="0 0 100 44" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" stroke-dasharray="1" d="M3,40 L20,36 L38,37 L56,25 L74,18 L97,4" ${d('draw', 2.6)}/></svg></div>
    </div>`,
    // modernisation – a dated shop page is replaced by the renewed one
    `<div class="p-mod">
      <div class="old"><div class="o-head">${s.old.title}</div><div class="o-hello">${s.old.hello}</div><div class="o-body"><div class="o-menu">${s.old.menu.map(m => `<span>${m}</span>`).join('')}</div><div class="o-main"><p>${s.old.text}</p><div class="o-imgs">${PLANTS.map(p => `<i>${p}</i>`).join('')}</div><p class="o-foot">${s.old.count}<br>${s.old.best}</p></div></div><span class="tag">${s.old.before}</span></div>
      <div class="new" data-a="reveal" style="--d:1.4s">${verdeNav}<span class="cart">${BAG}</span></div><div class="n-hero"><div class="pimg">${PLANTS[0]}</div><div><div class="n-h">${s.ver.h}</div><p>${s.ver.p}</p><span class="pbtn">${s.ver.btn}</span></div></div><div class="n-row">${PLANTS.map((p, i) => `<div><i>${p}</i><b>${['Monstera', 'Ficus lyrata', 'Aloe vera'][i]}</b><small>${['89', '129', '59'][i]} lei</small></div>`).join('')}</div><span class="tag">${s.old.after}</span></div><i class="split"></i>
    </div>`,
    // motion – preview + timeline with a moving playhead
    `<div class="p-motion">
      <div class="prev"><i class="m1"></i><i class="m2"></i><i class="m3"></i></div>
      <div class="tl"><div class="ruler">${[0, 1, 2, 3, 4].map(n => `<span>${n}s</span>`).join('')}</div>
        ${s.tl.map((name, i) => `<div class="trk"><span>${name}</span><div><i class="clipb c${i}" ${d('grow', (.2 + i * .15).toFixed(2))}></i><b style="left:${[18, 30, 6][i]}%"></b><b style="left:${[58, 74, 88][i]}%"></b></div></div>`).join('')}
        <div class="head"></div></div>
    </div>`,
    // ad images – one creative in three formats
    `<div class="p-visual">${ad('sq', .2, '1080 × 1080')}${ad('st', .45, '1080 × 1920')}${ad('wd', .7, '1920 × 1080')}</div>`,
    // custom software – an order management dashboard
    `<div class="p-apps"><aside><b><i></i>${s.app.name}</b>${s.app.menu.map((m, i) => `<span${i ? '' : ' class="on"'}>${m}</span>`).join('')}</aside><div class="amain">
      <div class="ahead"><b>${s.app.menu[0]}</b><span>${s.app.week}</span></div>
      <div class="akpi">${[['128', s.app.k[0]], ['12 400 lei', s.app.k[1]], ['7', s.app.k[2]]].map(([v, l], i) => `<div ${d('fade', (.2 + i * .12).toFixed(2))}><small>${l}</small><b>${v}</b></div>`).join('')}</div>
      <div class="chart">${[38, 56, 44, 72, 63, 90, 78].map((h, i) => `<span><i style="height:${Math.round(h * .8)}%;--d:${(.7 + i * .08).toFixed(2)}s" data-a="growy"></i>${s.app.days[i]}</span>`).join('')}</div>
      <div class="atable"><b>${s.app.latest}</b>${s.app.rows.map(([id, name, sum, st], i) => `<div ${d('fade', (1.6 + i * .3).toFixed(1))}><span>${id}</span><span>${name}</span><span>${sum}</span><em${i === 1 ? ' class="go"' : ''}>${st}</em></div>`).join('')}</div>
    </div></div>`,
  ];

  return `<div class="studio reveal" data-studio>
    <div class="tabs" role="tablist" aria-label="${t.sHead[0]}">${t.services.map(([, name, text, chips], i) => `
      <button class="tab${i ? '' : ' on'}" type="button" role="tab" aria-selected="${!i}" aria-controls="st-${i}" id="tab-${i}"><span class="n mono">0${i + 1}</span><span class="nm">${name}</span><span class="more"><span><span class="tx">${text}</span><span class="incl">${chips.join(' · ')}</span></span></span><i class="prog"></i></button>`).join('')}
    </div>
    <div class="st-wrap"><div class="st-stage" aria-live="off">${panels.map((p, i) => `<div class="st-panel${i ? '' : ' on'}" id="st-${i}" role="tabpanel" aria-labelledby="tab-${i}" aria-hidden="true">${p}</div>`).join('')}</div><p class="st-hint mono">${s.hint}</p></div>
  </div>`;
}
