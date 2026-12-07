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
