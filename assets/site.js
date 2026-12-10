// KP Studio – website behaviour (no dependencies)
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // mobile menu
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
    nav.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));
  }

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // motion players: every animation inside a player is a one-shot driven by --d (delay);
  // an invisible "clock" animation marks the end of the loop and restarts everything in sync.
  document.querySelectorAll('[data-player]').forEach(p => {
    if (reduce) return;
    let userPaused = false;
    const clock = p.querySelector('.clock') || p.querySelector('.track i');
    const restart = () => { p.classList.remove('run'); void p.offsetWidth; p.classList.add('run'); };
    clock.addEventListener('animationend', e => { if (e.target === clock) restart(); });
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !p.classList.contains('run')) p.classList.add('run');
      p.classList.toggle('paused', !e.isIntersecting || userPaused);
    }, { threshold: .25 }).observe(p);
    const btn = p.querySelector('[data-toggle]');
    if (btn) btn.addEventListener('click', () => {
      userPaused = !userPaused;
      p.classList.toggle('paused', userPaused);
      btn.setAttribute('aria-pressed', userPaused);
    });
  });

  // services showcase: tabs switch the live demo; the active tab's progress bar drives auto-advance
  document.querySelectorAll('[data-studio]').forEach(st => {
    const tabs = [...st.querySelectorAll('.tab')], panels = [...st.querySelectorAll('.st-panel')];
    let hover = false, visible = false;
    const sync = () => { st.classList.toggle('paused', !visible); st.classList.toggle('hold', hover); };
    const wrap = st.querySelector('.st-wrap'), list = st.querySelector('.tabs'), narrow = matchMedia('(max-width: 980px)');
    let current = 0;
    // on narrow screens the demo lives inside the list, directly under the open service
    const place = () => { if (narrow.matches) tabs[current].after(wrap); else st.append(wrap); };
    narrow.addEventListener('change', place);
    const show = i => {
      current = i; place();
      tabs.forEach((tb, k) => { tb.classList.toggle('on', k === i); tb.setAttribute('aria-selected', k === i); });
      panels.forEach((p, k) => { p.classList.remove('on', 'run'); if (k === i) { void p.offsetWidth; p.classList.add('on'); if (!reduce) p.classList.add('run'); } });
    };
    tabs.forEach((tb, i) => {
      tb.addEventListener('click', () => { show(i); if (narrow.matches) setTimeout(() => tb.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' }), 480); });
      tb.querySelector('.prog').addEventListener('animationend', () => show((i + 1) % tabs.length));
    });
    st.addEventListener('mouseenter', () => { hover = true; sync(); });
    st.addEventListener('mouseleave', () => { hover = false; sync(); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !st.dataset.started) { st.dataset.started = 1; st.classList.add('live'); show(0); } sync(); }, { threshold: .15 }).observe(st);
    place();
  });

  // word-by-word heading reveal
  const splitIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); splitIO.unobserve(e.target); } }), { threshold: .3 });
  if (!reduce) document.querySelectorAll('[data-split]').forEach(el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'), inner = document.createElement('span');
          w.className = 'w'; inner.textContent = part; inner.style.setProperty('--i', i++);
          w.append(inner); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el); el.classList.add('split'); splitIO.observe(el);
  });

  // text that lights up word by word while it scrolls through the screen
  const lit = [...document.querySelectorAll('[data-lit]')].map(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, k) => { const sp = document.createElement('span'); sp.textContent = w; el.append(sp, k < words.length - 1 ? ' ' : ''); });
    return { el, spans: [...el.children] };
  });

  // one animation frame drives mouse parallax, scroll parallax, lit text and progress lines
  const par = [...document.querySelectorAll('[data-parallax]')], steps = document.querySelector('.steps');
  let mx = 0, my = 0, cx = 0, cy = 0, ticking = false;
  const frame = () => {
    ticking = false;
    cx += (mx - cx) * .12; cy += (my - cy) * .12;
    const vh = innerHeight;
    par.forEach(p => {
      const r = p.getBoundingClientRect();
      if (r.bottom < -300 || r.top > vh + 300) return;
      p.style.setProperty('--mx', cx.toFixed(3)); p.style.setProperty('--my', cy.toFixed(3));
      p.style.setProperty('--sy', ((r.top + r.height / 2 - vh / 2) / vh).toFixed(3));
    });
    lit.forEach(({ el, spans }) => {
      const r = el.getBoundingClientRect();
      const n = Math.round(Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .4))) * spans.length);
      spans.forEach((sp, k) => sp.classList.toggle('lit', k < n));
    });
    if (steps) { const r = steps.getBoundingClientRect(); steps.style.setProperty('--p', Math.min(1, Math.max(0, (vh * .8 - r.top) / (vh * .5))).toFixed(3)); }
    document.documentElement.style.setProperty('--page', (scrollY / Math.max(1, document.documentElement.scrollHeight - vh)).toFixed(4));
    if (Math.abs(mx - cx) > .002 || Math.abs(my - cy) > .002) request();
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  if (reduce) lit.forEach(({ spans }) => spans.forEach(sp => sp.classList.add('lit')));
  else {
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; request(); } });
    request();
  }

  // reference cards tilt towards the pointer
  if (!reduce && matchMedia('(hover: hover)').matches) document.querySelectorAll('.wk').forEach(card => {
    const f = card.querySelector('.frame');
    card.addEventListener('pointermove', e => {
      const r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      f.style.transform = `perspective(900px) rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 9).toFixed(2)}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', () => { f.style.transform = ''; });
  });

  // quote form: posts to data-endpoint when one is configured, otherwise opens the visitor's mail app
  const form = document.querySelector('form[data-quote]');
  if (form) {
    const msg = form.querySelector('.form-msg');
    const say = (text, err) => { msg.textContent = text; msg.classList.toggle('err', !!err); };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (form.website.value) return; // honeypot
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      const services = fd.getAll('service').join(', ') || '–';
      const L = form.dataset;
      const lines = [
        `${L.lName}: ${fd.get('name')}`, `E-mail: ${fd.get('email')}`, `${L.lPhone}: ${fd.get('phone') || '–'}`,
        `${L.lCompany}: ${fd.get('company') || '–'}`, `${L.lService}: ${services}`, `${L.lBudget}: ${fd.get('budget') || '–'}`,
        '', fd.get('message'),
      ];
      const subject = `${L.subject} – ${fd.get('name')}`;
      if (L.endpoint) {
        try {
          const r = await fetch(L.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ subject, name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'), company: fd.get('company'), services, budget: fd.get('budget'), message: fd.get('message') }) });
          if (!r.ok) throw new Error(r.status);
          form.reset(); say(L.ok);
        } catch { say(L.err, true); }
      } else {
        location.href = `mailto:${L.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
        say(L.mail);
      }
    });
  }
})();
