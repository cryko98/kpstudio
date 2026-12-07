// Interactive services showcase: five tabs on the left, a live animated demo for each on the right.
const L = {
  hu: { cart: 'Kosárba', order: 'Rendelés leadva', k: ['Rendelések', 'Bevétel', 'Feladatok'], tasks: ['Számla kiállítva', 'Készlet frissítve', 'Ajánlat elküldve'], tl: ['Logó', 'Szöveg', 'Háttér'], q: 'amit az ügyfeled keres', mine: 'A te oldalad', vis: 'Látogatók', before: 'Előtte', after: 'Utána', hint: 'Válassz egy szolgáltatást – a bemutató élőben mutatja, miről van szó.' },
  ro: { cart: 'În coș', order: 'Comandă plasată', k: ['Comenzi', 'Venituri', 'Sarcini'], tasks: ['Factură emisă', 'Stoc actualizat', 'Ofertă trimisă'], tl: ['Logo', 'Text', 'Fundal'], q: 'ce caută clientul tău', mine: 'Site-ul tău', vis: 'Vizitatori', before: 'Înainte', after: 'După', hint: 'Alege un serviciu – demonstrația îți arată live despre ce este vorba.' },
};

export function studio(lang, t, d) {
  const s = L[lang];
  const sk = (cls, delay) => `<div class="sk ${cls}" ${d('grow', delay)}></div>`;
  const cur = `<svg class="st-cur" viewBox="0 0 40 54"><polygon points="3,3 3,47 15,36 34,36" fill="#0C2226" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;
  const ad = (cls, delay, size) => `<figure class="ad ${cls}" ${d('pop', delay)}><div><i></i><b>ZESTRA</b></div><figcaption>${size}</figcaption></figure>`;

  const panels = [
    // 1 – website: desktop and phone build themselves
    `<div class="p-web">
      <div class="win" ${d('fade', .1)}><div class="wbar"><i></i><i></i><i></i></div><div class="wbody"><div>${sk('h w90', .4)}${sk('h w70', .55)}${sk('w90', .8)}${sk('w50', .9)}<div class="wbtn" ${d('pop', 1.2)}></div></div><div class="wimg" ${d('pop', .9)}></div></div></div>
      <div class="ph" ${d('rise', 1.5)}><div class="wimg" ${d('pop', 2.2)}></div>${sk('h w90', 2.4)}${sk('w70', 2.55)}${sk('w50', 2.65)}<div class="wbtn" ${d('pop', 2.9)}></div></div>
      <span class="lbl a" ${d('fade', 1.3)}>1440 px</span><span class="lbl b" ${d('fade', 3)}>390 px</span>
    </div>`,
    // 2 – webshop: add to cart, order placed
    `<div class="p-shop">
      <div class="shead"><div class="sk h" style="width:18cqw"></div><div class="cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4.5 8h15l-1.2 12H5.7L4.5 8z"/><path d="M9 11V6.5a3 3 0 0 1 6 0V11"/></svg><b ${d('pop', 3)}>1</b></div></div>
      <div class="prods">${[['#2ED3B7', '50%', '89'], ['#FF7A59', '22%', '129'], ['#FFD84A', '50% 50% 0 0', '59']].map(([c, r, p], i) => `<div class="prod" ${d('fade', (.2 + i * .15).toFixed(2))}><div class="pimg"><i style="background:${c};border-radius:${r}"></i></div><div class="sk w70"></div><div class="prow"><b>${p} lei</b><span class="pbtn">${s.cart}${i === 1 ? `<em ${d('fade', 2.8)}>✓</em>` : ''}</span></div></div>`).join('')}</div>
      ${cur}<div class="stoast" ${d('pop', 4)}>${s.order}</div>
    </div>`,
    // SEO – the client's page climbs the result list
    `<div class="p-seo">
      <div class="sbar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><span>${s.q}</span></div>
      <div class="serp"><div class="res mine" data-a="seoup" style="--d:1.6s"><em ${d('pop', 2.9)}>1.</em><b>${s.mine}</b><i class="sk w70"></i></div>${[0, 1, 2].map(() => `<div class="res" data-a="seodn" style="--d:1.6s"><i class="sk w50"></i><i class="sk w90"></i></div>`).join('')}</div>
      <div class="trend" ${d('fade', .3)}><small>${s.vis}</small><svg viewBox="0 0 100 44" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" stroke-dasharray="1" d="M3,40 L20,36 L38,37 L56,25 L74,18 L97,4" ${d('draw', 2.6)}/></svg></div>
    </div>`,
    // modernisation – the old shop is wiped over by the renewed one
    `<div class="p-mod">
      <div class="old"><div class="obar"><i></i><i></i><i></i><i></i></div><div class="otxt">${'<i></i>'.repeat(8)}</div><div class="oimgs"><i></i><i></i><i></i><i></i></div><div class="otxt">${'<i></i>'.repeat(6)}</div><span class="tag">${s.before}</span></div>
      <div class="new" data-a="reveal" style="--d:1.4s"><div class="nbar"><b></b><i></i><i></i><em></em></div><div class="nhero"><div><div class="sk h w90"></div><div class="sk h w70"></div><div class="sk w90"></div><div class="wbtn"></div></div><div class="wimg"></div></div><div class="ncards"><i></i><i></i><i></i></div><span class="tag">${s.after}</span></div><i class="split"></i>
    </div>`,
    // 3 – motion: preview + timeline with a moving playhead
    `<div class="p-motion">
      <div class="prev"><i class="m1"></i><i class="m2"></i><i class="m3"></i></div>
      <div class="tl"><div class="ruler">${[0, 1, 2, 3, 4].map(n => `<span>${n}s</span>`).join('')}</div>
        ${s.tl.map((name, i) => `<div class="trk"><span>${name}</span><div><i class="clipb c${i}" ${d('grow', (.2 + i * .15).toFixed(2))}></i><b style="left:${[18, 30, 6][i]}%"></b><b style="left:${[58, 74, 88][i]}%"></b></div></div>`).join('')}
        <div class="head"></div></div>
    </div>`,
    // 4 – ad images: one creative in three formats
    `<div class="p-visual">${ad('sq', .2, '1080 × 1080')}${ad('st', .45, '1080 × 1920')}${ad('wd', .7, '1920 × 1080')}</div>`,
    // 5 – custom software: a small dashboard
    `<div class="p-apps"><aside><i class="on"></i><i></i><i></i><i></i></aside><div class="amain">
      <div class="akpi">${[['128', s.k[0]], ['12 400 lei', s.k[1]], ['7', s.k[2]]].map(([v, l], i) => `<div ${d('fade', (.2 + i * .12).toFixed(2))}><small>${l}</small><b>${v}</b></div>`).join('')}</div>
      <div class="chart">${[38, 56, 44, 72, 63, 90, 78].map((h, i) => `<i style="height:${h}%;--d:${(.7 + i * .08).toFixed(2)}s" data-a="growy"></i>`).join('')}</div>
      <ul>${s.tasks.map((x, i) => `<li ${d('fade', (1.6 + i * .5).toFixed(1))}><em ${d('pop', (1.9 + i * .5).toFixed(1))}>✓</em>${x}</li>`).join('')}</ul>
    </div></div>`,
  ];

  return `<div class="studio reveal" data-studio>
    <div class="tabs" role="tablist" aria-label="${t.sHead[0]}">${t.services.map(([, name, text, chips], i) => `
      <button class="tab${i ? '' : ' on'}" type="button" role="tab" aria-selected="${!i}" aria-controls="st-${i}" id="tab-${i}"><span class="n mono">0${i + 1}</span><span class="nm">${name}</span><span class="more"><span><span class="tx">${text}</span><span class="incl">${chips.join(' · ')}</span></span></span><i class="prog"></i></button>`).join('')}
    </div>
    <div class="st-wrap"><div class="st-stage" aria-live="off">${panels.map((p, i) => `<div class="st-panel${i ? '' : ' on'}" id="st-${i}" role="tabpanel" aria-labelledby="tab-${i}" aria-hidden="true">${p}</div>`).join('')}</div><p class="st-hint mono">${s.hint}</p></div>
  </div>`;
}
