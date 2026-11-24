(() => {
 const btn=document.querySelector('#menuBtn'),nav=document.querySelector('#menu');
 if(btn&&nav){
  const close=()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='☰';};
  btn.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'×':'☰';});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  window.addEventListener('resize',()=>{if(innerWidth>1000)close();});
 }
 const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
})();



(() => {
  const page = document.body.classList.contains("sobre-page");
  if (!page) return;

  const targets = [
    ...document.querySelectorAll(
      ".story-text, .story-media, .mission-card, .mini-stat, .section-center, .timeline-item, .value-card, .quote-banner .wrap > *"
    )
  ];

  targets.forEach((el, idx) => {
    if (!el.hasAttribute("data-anim")) {
      el.setAttribute("data-anim", el.classList.contains("timeline-item") ? "slide-left" : "rise");
    }
    const stagger = (idx % 4) * 80;
    el.style.setProperty("--delay", `${stagger}ms`);
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.body.classList.add("anim-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));

  // Garante que nada fica escondido se o utilizador saltar direto por âncora ou fim da página
  window.addEventListener("scroll", () => {
    const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 80;
    if (nearBottom) {
      targets.forEach((el) => el.classList.add("is-visible"));
    }
  }, { passive: true });
})();
