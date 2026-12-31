/* ==========================================================================
   Lógica del sitio: lee SITE_CONFIG y renderiza menú, catálogos, slider,
   FAQ, footer, formularios y modal. No requiere servidor ni dependencias.
   ========================================================================== */
(function () {
  'use strict';

  const C = window.SITE_CONFIG;
  if (!C) return;

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const ICONS = {
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l.5-3H13v-2c0-.6.4-1 1-1z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.8s0 3.5-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.7-.1-4.8s0-3.5.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.3-.1 1.7-.1 4.9-.1zm0 3.2a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2zm0 10.9a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6zm6.8-11.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15.1V8.9l5.4 3.1-5.4 3.1z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.4-.12-.56.12-.17.25-.64.81-.79.97-.15.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.6c.12.17 1.77 2.7 4.28 3.79.6.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29z"/></svg>'
  };

  function formData() {
    return `
      <form class="lead-form">
        <input type="text" name="nombre" placeholder="Nombre completo" required aria-label="Nombre completo" autocomplete="name">
        <input type="email" name="email" placeholder="Correo electrónico" required aria-label="Correo electrónico" autocomplete="email">
        <input type="tel" name="telefono" placeholder="Teléfono / WhatsApp" aria-label="Teléfono" autocomplete="tel">
        <select name="interes" aria-label="Interés">
          <option value="">¿Qué te interesa?</option>
          <option>Residencias</option>
          <option>Lotes Residenciales</option>
          <option>Oficinas</option>
          <option>Showroom / Visita</option>
        </select>
        <div class="lead-form__row">
          <button type="submit" class="btn">Enviar</button>
        </div>
        <p class="lead-form__note">Al enviar aceptas nuestro <a href="${esc(C.contact.email ? 'contacto.html#aviso' : '#')}">Aviso de Privacidad</a>.</p>
        <div class="lead-form__success">¡Gracias! Hemos recibido tus datos. Pronto nos pondremos en contacto contigo.</div>
      </form>`;
  }

  function buildSidebar() {
    const current = location.pathname.split('/').pop() || 'index.html';
    const nav = document.createElement('aside');
    nav.className = 'sidebar';
    nav.innerHTML = `
      <button class="sidebar__burger" type="button" aria-label="Abrir menú"><span></span><span></span><span></span></button>
      <a class="sidebar__logo-link" href="index.html" aria-label="${esc(C.brand.name)}"><img class="sidebar__logo" src="${esc(C.brand.logo)}" alt="${esc(C.brand.name)}"></a>
      <nav class="sidebar__nav"><ul>
        ${C.nav.map(item => `<li><a href="${esc(item.href)}" class="${current === item.href ? 'active' : ''}">${esc(item.label)}</a></li>`).join('')}
      </ul></nav>
      <div class="sidebar__tagline">${esc(C.brand.tagline)}</div>
      <div class="sidebar__social">
        <a href="${esc(C.social.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
        <a href="${esc(C.social.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
        <a href="${esc(C.social.youtube)}" target="_blank" rel="noopener" aria-label="YouTube">${ICONS.youtube}</a>
      </div>
      <div class="sidebar__compact">
        <button class="sidebar__compact-toggle" type="button" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="sidebar__compact-menu">
          ${C.nav.map(item => `<li><a href="${esc(item.href)}" class="${current === item.href ? 'active' : ''}">${esc(item.label)}</a></li>`).join('')}
        </ul>
      </div>`;    document.body.prepend(nav);
  }

  function buildFooter() {
    const f = document.createElement('footer');
    f.className = 'site-footer';
    const ct = C.contact, fl = C.footerLinks;
    f.innerHTML = `
      <div class="footer-grid">
        <div>
          <h3>Ubicación</h3>
          <p>${esc(ct.address)}</p>
          <p class="site-footer__copy">${esc(C.brand.legal)}</p>
          <ul class="site-footer__legal">${fl.legal.map(l => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}</ul>
        </div>
        <div>
          <h3>Contacto</h3>
          <p><a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a></p>
          <p>Ventas: <a href="${esc(ct.phoneHref)}">${esc(ct.phoneLabel)}</a></p>
          <p>WhatsApp Ventas: <a href="https://wa.me/${esc(ct.whatsappNumber)}" target="_blank" rel="noopener">${esc(ct.whatsappLabel)}</a></p>
          <p>Oficina: <a href="${esc(ct.officePhoneHref)}">${esc(ct.officePhoneLabel)}</a></p>
          <h4 style="margin-top:20px"><a href="blog.html">Blog</a></h4>
        </div>
        <div>
          <h4><a href="residencias.html">Residencias</a></h4>
          <ul class="site-footer__links">${fl.residencias.map(l => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}</ul>
        </div>
        <div>
          <h4><a href="lotes-residenciales.html">Lotes Residenciales</a></h4>
          <ul class="site-footer__links">${fl.lots.map(l => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}</ul>
          <h4 style="margin-top:20px">Oficinas</h4>
          <ul class="site-footer__links">${fl.offices.map(l => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}</ul>
        </div>
      </div>`;
    document.body.appendChild(f);
  }

  function buildWhatsapp() {
    const a = document.createElement('a');
    a.className = 'whatsapp-float';
    a.href = `https://wa.me/${C.contact.whatsappNumber}`;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'WhatsApp');
    a.innerHTML = ICONS.whatsapp;
    document.body.appendChild(a);
  }

  function buildModal() {
    const m = document.createElement('div');
    m.className = 'modal-backdrop';
    m.id = 'promo-modal';
    m.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="Promoción">
        <button class="modal-box__close" type="button" aria-label="Cerrar">&times;</button>
        <img class="modal-box__logo" src="${esc(C.brand.logo)}" alt="${esc(C.brand.name)}">
        <h2>${C.copy.modalTitle}</h2>
        ${formData()}
        <a class="btn" href="contacto.html">${esc(C.copy.modalButton)}</a>
      </div>`;
    document.body.appendChild(m);
    if (document.body.dataset.modal === 'auto') {
      try {
        if (!sessionStorage.getItem('drt-modal-seen')) {
          sessionStorage.setItem('drt-modal-seen', '1');
          setTimeout(() => m.classList.add('open'), 900);
        }
      } catch (_) { /* storage deshabilitado */ }
    }
  }

  /* ---- Renderizadores de contenido ---- */

  function renderDevCards(el, items) {
    el.className = 'dev-grid' + (el.dataset.row === '2' ? ' dev-grid--second' : '');
    el.innerHTML = items.map(item => `
      <a class="dev-card" href="${esc(item.url)}" style="--card-img:url('${esc(new URL(item.image, document.baseURI).href)}')">
        <h3>${esc(item.name).replace(/\n/g, '<br>')}</h3>
        <p><span>${esc(item.specs)}</span><span>${esc(item.price)}</span></p>
        <span class="btn btn--outline">Ver más</span>
      </a>`).join('');
  }

  function renderInfoCards(el, items, showSpecs) {
    el.className = 'card-grid' + (el.dataset.columns === '2' ? ' card-grid--2' : '');
    el.innerHTML = items.map(item => `
      <a class="info-card" href="${esc(item.url)}">
        <div class="info-card__img" style="background-image:url('${esc(item.image)}')"></div>
        <div class="info-card__body">
          <h3>${esc(item.name)}</h3>
          ${showSpecs ? `<div class="info-card__specs">${esc(item.specs)}</div><div class="info-card__price">${esc(item.price)}</div>` : ''}
          <span class="btn btn--outline">Ver más</span>
        </div>
      </a>`).join('');
  }

  function renderPanorama(el) {
    const slides = C.copy.slides, photos = C.photos.slides;
    el.className = 'panorama';
    el.innerHTML = `
      ${slides.map((s, i) => `<div class="panorama__slide${i === 0 ? ' active' : ''}" style="background-image:url('${esc(photos[i % photos.length] || photos[0])}')">
        <div class="panorama__content">
          <h2>${esc(s.title)}</h2><p>${esc(s.desc)}</p>
          <a class="btn" href="${esc(s.href)}">${esc(s.cta)}</a>
        </div></div>`).join('')}
      <button class="panorama__arrow panorama__arrow--prev" type="button" aria-label="Anterior">&#10094;</button>
      <button class="panorama__arrow panorama__arrow--next" type="button" aria-label="Siguiente">&#10095;</button>
      <div class="panorama__dots">${slides.map((_, i) => `<button type="button" class="${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Diapositiva ${i + 1}"></button>`).join('')}</div>`;

    const els = [...el.querySelectorAll('.panorama__slide')];
    const dots = [...el.querySelectorAll('.panorama__dots button')];
    let idx = 0;
    const show = (n) => {
      idx = (n + els.length) % els.length;
      els.forEach((e, i) => e.classList.toggle('active', i === idx));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };
    el.querySelector('.panorama__arrow--prev').addEventListener('click', () => show(idx - 1));
    el.querySelector('.panorama__arrow--next').addEventListener('click', () => show(idx + 1));
    dots.forEach(d => d.addEventListener('click', () => show(+d.dataset.slide)));
    setInterval(() => show(idx + 1), 8000);
  }

  function renderFAQ(el) {
    el.className = 'faq-list';
    el.innerHTML = C.faq.map((item, i) => `
      <div class="faq-item${i === 0 ? ' open' : ''}">
        <button class="faq-item__question" type="button" aria-expanded="${i === 0}">${esc(item.q)}</button>
        <div class="faq-item__answer">${esc(item.a)}</div>
      </div>`).join('');
    el.querySelectorAll('.faq-item__question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
      });
    });
  }

  function renderBlog(el) {
    el.className = 'blog-grid';
    el.innerHTML = C.blog.map(post => `
      <a class="blog-card" href="${esc(post.url)}">
        <img src="${esc(post.image)}" alt="${esc(post.title)}">
        <div class="blog-card__body">
          <div class="blog-card__date">${esc(post.date)}</div>
          <h3>${esc(post.title)}</h3>
          <p>${esc(post.excerpt)}</p>
          <span style="color:var(--teal);font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:2px">Leer más &raquo;</span>
        </div>
      </a>`).join('');
  }

  function renderAmenities(el) {
    el.innerHTML = C.amenities.map(a => `
      <div class="feature-row">
        <img class="feature-row__img" src="${esc(a.image)}" alt="${esc(a.title)}">
        <div class="feature-row__text"><h2>${esc(a.title)}</h2><p>${esc(a.text)}</p></div>
      </div>`).join('');
  }

  function renderForms() {
    document.querySelectorAll('[data-form]').forEach(el => { el.innerHTML = formData(); });
    document.addEventListener('submit', (e) => {
      const form = e.target.closest('.lead-form');
      if (!form) return;
      e.preventDefault();
      form.classList.add('is-sent');
      form.reset();
    });
  }

  function hydrate() {
    // Texto configurable por atributo data-bind="clave"
    document.querySelectorAll('[data-bind]').forEach(el => {
      const key = el.dataset.bind;
      const val = key.split('.').reduce((o, k) => (o && o[k] != null ? o[k] : null), C);
      if (val != null) {
        if (el.dataset.html === 'true') el.innerHTML = val;
        else el.textContent = val;
      }
    });
    // Fotos configurables por atributo data-photo="nombre"
    document.querySelectorAll('[data-photo]').forEach(el => {
      const key = el.dataset.photo;
      const path = C.photos[key];
      if (!path) return;
      if (el.tagName === 'IMG') el.src = path;
      else el.style.backgroundImage = `url('${path}')`;
    });
    // Bloques dinámicos
    document.querySelectorAll('[data-render]').forEach(el => {
      switch (el.dataset.render) {
        case 'dev-cards': renderDevCards(el, C.properties); break;
        case 'dev-cards-1': renderDevCards(el, C.properties.slice(0, 3)); break;
        case 'dev-cards-2': renderDevCards(el, C.properties.slice(3, 6)); break;
        case 'dev-cards-3': renderDevCards(el, C.properties.slice(6, 9)); break;
        case 'info-cards': renderInfoCards(el, el.dataset.items === 'lots' ? C.lots : C.offices, true); break;
        case 'panorama': renderPanorama(el); break;
        case 'faq': renderFAQ(el); break;
        case 'blog': renderBlog(el); break;
        case 'amenities': renderAmenities(el); break;
      }
    });
    // Mapa
    document.querySelectorAll('[data-map]').forEach(el => { el.src = C.contact.mapEmbed; });
    document.querySelectorAll('[data-maps-link]').forEach(el => {
      el.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.contact.mapsQuery)}`;
    });
    document.querySelectorAll('[data-waze-link]').forEach(el => { el.href = C.contact.wazeUrl; });
  }

  function bindUI() {
    const sidebar = document.querySelector('.sidebar');
    const burger = sidebar && sidebar.querySelector('.sidebar__burger');
    if (burger) burger.addEventListener('click', () => sidebar.classList.toggle('nav-open'));
    sidebar && sidebar.querySelectorAll('.sidebar__nav a').forEach(a =>
      a.addEventListener('click', () => sidebar.classList.remove('nav-open')));

    // Menú compacto superior (aparece al bajar el scroll, como la referencia)
    const compact = sidebar && sidebar.querySelector('.sidebar__compact');
    const compactToggle = compact && compact.querySelector('.sidebar__compact-toggle');
    if (compactToggle) {
      compactToggle.addEventListener('click', () => {
        const open = compact.classList.toggle('open');
        compactToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      compact.querySelectorAll('a').forEach(a => a.addEventListener('click', () => compact.classList.remove('open')));
      document.addEventListener('click', e => {
        if (compact && !compact.contains(e.target)) compact.classList.remove('open');
      });
    }

    // Comportamiento al hacer scroll (réplica de la referencia):
    //  · y >= 50   → el logo queda fijo en top:20
    //  · y > 178   → el menú vertical se oculta
    //  · y >= 275  → aparece el menú compacto (burger) arriba a la izquierda
    //  · y > 400   → aparece el botón flotante de WhatsApp (body.show)
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      document.body.classList.toggle('show', y > 400);
      const wide = window.matchMedia('(min-width:1025px)').matches;
      document.body.classList.toggle('scrolled', wide && y >= 50);
      document.body.classList.toggle('nav-hidden', wide && y > 178);
      document.body.classList.toggle('compact-show', wide && y >= 275);
      if (!wide && compact) compact.classList.remove('open');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    const modal = document.getElementById('promo-modal');
    if (modal) {
      modal.querySelector('.modal-box__close').addEventListener('click', () => modal.classList.remove('open'));
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('open'); });
    }
    document.querySelectorAll('[data-open-modal]').forEach(el => el.addEventListener('click', (e) => {
      e.preventDefault();
      modal && modal.classList.add('open');
    }));
  }

  function initDetail() {
    const box = document.querySelector('[data-detail]');
    if (!box) return;
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    const all = [...C.properties, ...C.lots, ...C.offices];
    const item = all.find(p => p.id === id) || C.properties[0];
    box.innerHTML = `
      <section class="page-hero" style="background-image:url('${esc(item.image)}')">
        <div class="page-hero__inner">
          <div class="page-hero__eyebrow">${esc(C.brand.tagline)}</div>
          <h1>${esc(item.name)}</h1>
          <p>${esc(item.specs)} · ${esc(item.price)}</p>
          <a class="btn" href="contacto.html#formulario">Agenda tu recorrido</a>
        </div>
      </section>
      <section class="page-section">
        <div class="container">
          <div class="page-section__title"><h2 class="section-title"><span class="accent">CONOCE</span> ESTE DESARROLLO</h2></div>
          <p class="page-intro">${esc(C.copy.aboutText)}</p>
          <div class="detail-specs">
            <div class="detail-spec"><small>Superficie</small><strong>${esc(item.specs)}</strong></div>
            <div class="detail-spec"><small>Precio desde</small><strong>${esc(item.price)}</strong></div>
            <div class="detail-spec"><small>Ubicación</small><strong>${esc(C.brand.name)}</strong></div>
          </div>
          <div class="gallery-grid">
            <img src="${esc(C.photos.slides[0])}" alt="Galería 1">
            <img src="${esc('assets/images/detail-1.jpg')}" alt="Galería 2">
            <img src="${esc('assets/images/detail-2.jpg')}" alt="Galería 3">
            <img src="${esc('assets/images/detail-3.jpg')}" alt="Galería 4">
          </div>
        </div>
      </section>
      <section class="page-section page-section--band">
        <div class="container"><div data-render="faq"></div></div>
      </section>
      <section class="detail-cta band">
        <h2 class="section-title"><span class="accent">AGENDA</span> TU RECORRIDO</h2>
        ${formData()}
      </section>`;
    document.title = `${item.name} | ${C.brand.name}`;
  }

  function initArticle() {
    const box = document.querySelector('[data-article]');
    if (!box) return;
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    const post = C.blog.find(p => p.id === id) || C.blog[0];
    const body = Array.isArray(post.body) && post.body.length ? post.body : [post.excerpt];
    box.innerHTML = `
      <section class="page-hero" style="background-image:url('${esc(post.image)}')">
        <div class="page-hero__inner">
          <div class="page-hero__eyebrow">${esc(post.date)}</div>
          <h1>${esc(post.title)}</h1>
        </div>
      </section>
      <section class="page-section">
        <div class="container article-body">
          <img class="article-body__img" src="${esc(post.image)}" alt="${esc(post.title)}">
          <p class="article-body__lead">${esc(post.excerpt)}</p>
          ${body.map(p => `<p>${esc(p)}</p>`).join('')}
          <a class="btn btn--outline" href="blog.html">Volver al blog</a>
        </div>
      </section>
      <section class="page-section page-section--band">
        <div class="container"><div data-render="faq"></div></div>
      </section>
      <section class="detail-cta band">
        <h2 class="section-title"><span class="accent">AGENDA</span> TU RECORRIDO</h2>
        ${formData()}
      </section>`;
    document.title = `${post.title} | ${C.brand.name}`;
  }

  function init() {
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (file === 'index.html') document.title = C.brand.pageTitle;
    else document.title = document.title.replace(/Tu Marca/g, C.brand.name);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = C.brand.metaDescription;
    const fav = document.querySelector('link[rel="icon"]');
    if (fav) fav.href = C.brand.favicon;

    buildSidebar();
    initDetail();
    initArticle();
    hydrate();
    buildFooter();
    buildWhatsapp();
    buildModal();
    renderForms();
    bindUI();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
