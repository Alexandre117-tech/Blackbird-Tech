/* BlackBird — animacoes.js (corrigido: o cabeçalho é <header id="nav">, não <nav>).
   Também controla o menu: REMOVA o código do menu do seu js/index.js para não abrir/fechar duas vezes. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const nav = document.getElementById('nav');
  const btn = document.getElementById('menuBtn');

  /* Barra de progresso + cabeçalho que encolhe */
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY, max = root.scrollHeight - innerHeight;
      nav && nav.classList.toggle('scrolled', y > 40);
      bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menu lateral */
  if (nav && btn) {
    const ov = document.createElement('div');
    ov.className = 'nav-overlay';
    ov.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ov);
    const set = (open) => {
      nav.classList.toggle('open', open);
      ov.classList.toggle('show', open);
      root.classList.toggle('lock', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    ov.addEventListener('click', () => set(false));
    nav.addEventListener('click', e => { if (e.target.closest('#menuList a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    matchMedia('(min-width: 1001px)').addEventListener('change', e => { if (e.matches) set(false); });
  }

  /* Marca a página atual no menu */
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#menuList a').forEach(a => {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });

  /* Faixa de parceiros: duplica para o loop ser contínuo */
  const logos = document.querySelector('.partner-logos');
  if (logos && !reduce) {
    [...logos.children].forEach(s => { const c = s.cloneNode(true); c.setAttribute('aria-hidden', 'true'); logos.appendChild(c); });
    logos.classList.add('marquee');
  }

  /* Palavra rotativa no hero (escreve e apaga) */
  const swap = document.getElementById('swap');
  if (swap) {
    const words = ['Websites', 'Sistemas', 'Plataformas', 'Automação'];
    if (reduce) { swap.textContent = words[0]; }
    else {
      let w = 0, i = 0, del = false;
      const tick = () => {
        const word = words[w];
        i += del ? -1 : 1;
        swap.textContent = word.slice(0, i);
        let t = del ? 45 : 95;
        if (!del && i === word.length) { del = true; t = 1500; }
        else if (del && i === 0) { del = false; w = (w + 1) % words.length; t = 350; }
        setTimeout(tick, t);
      };
      tick();
    }
  }

  /* Revelar ao rolar */
  if (reduce || !('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.chip,section h2,section .lead,.partner-box,.service-card,.project-card,.why-card,.news-card,.content-card,.steps article,.feature-photo,.banner-art,.contact-form,.contact-details div,.faq details,.footer-grid > *,.closing > *');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('in');
      io.unobserve(el);
      const done = ev => {
        if (ev.propertyName !== 'transform') return;
        el.classList.remove('reveal', 'in');
        el.style.transitionDelay = '';
        el.removeEventListener('transitionend', done);
      };
      el.addEventListener('transitionend', done);
    });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => {
    if (el.closest('.home-hero, .page-hero, header')) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * .9 && r.bottom > 0) return;
    const i = Math.min(el.parentElement ? [...el.parentElement.children].indexOf(el) : 0, 5);
    el.style.transitionDelay = `${i * 90}ms`;
    el.classList.add('reveal');
    io.observe(el);
  });
})();




