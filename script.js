/* ==========================================================================
   SASHI EVENTOS — Configuración centralizada y lógica interactiva
   Edita SASHI_CONFIG cuando tengas tu correo, WhatsApp real y redes.
   ========================================================================== */

const SASHI_CONFIG = {
  brandName: 'Sashi Eventos',
  whatsappNumber: '593987914068',
  whatsappDisplay: '+593 98 791 4068',
  whatsappDirectUrl: 'https://wa.me/message/IRU5TRRWJP7SH1',
  email: 'sashieventos@gmail.com',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/sashieventos@gmail.com',
  schedule: 'Lunes a Viernes · 9:00 – 17:00',
  instagramUrl: 'https://www.instagram.com/sashi.eventos/',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61566386039326&locale=es_LA',
  // Pega aquí tu ID de medición real de Google Analytics 4 (ej. 'G-ABC123DEF4')
  gaMeasurementId: '',
};

/* Google Analytics 4 (se activa automáticamente cuando gaMeasurementId tiene un ID real G-...) */
const isAnalyticsEnabled = () =>
  typeof SASHI_CONFIG.gaMeasurementId === 'string' &&
  /^G-[A-Z0-9]+$/i.test(SASHI_CONFIG.gaMeasurementId.trim());

const initAnalytics = () => {
  if (!isAnalyticsEnabled()) return;
  const id = SASHI_CONFIG.gaMeasurementId.trim();
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: true });

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
};

const trackEvent = (eventName, params = {}) => {
  if (!isAnalyticsEnabled() || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
};

initAnalytics();

const SERVICE_INFO = {
  locales: {
    eyebrow: 'Cobertura en Guayaquil',
    title: 'Locales Seleccionados',
    img: 'assets/service-locales.jpg',
    alt: 'Salón de eventos de arquitectura contemporánea en Guayaquil',
    desc: 'Gestionamos locaciones estratégicamente ubicadas para eventos sociales y corporativos, facilitando acceso, estética y montaje integral en un solo lugar.',
    items: [
      'Cobertura específica en Urdesa, Urdenor y Samanes (Samanes 2).',
      'Ambientes aptos para celebraciones íntimas, bodas y congresos.',
      'Integración directa con nuestro equipo de decoración, catering y DJ.',
      'Disponibilidad validada de forma privada según tu fecha.',
    ],
    ctaLabel: 'Consultar disponibilidad de local',
    pkg: 'Todo Incluido',
  },
  mobiliario: {
    eyebrow: 'Giro Principal',
    title: 'Alquiler de Mobiliario & Montaje',
    img: 'assets/service-mobiliario.jpg',
    alt: 'Sillas ejecutivas y mesas con mantelería premium',
    desc: 'Nuestro núcleo operativo es el montaje y desmontaje de decoraciones y alquiler de mobiliario con puntualidad rigurosa y acabados impecables.',
    items: [
      'Sillas y mesas clásicas, ejecutivas y de línea de lujo.',
      'Mantelería clásica y premium lista para montaje editorial.',
      'Estructuras decorativas, centros de mesa y ambientación completa.',
      'Equipo técnico propio para montaje y desmontaje puntual.',
    ],
    ctaLabel: 'Cotizar mobiliario para mi evento',
    pkg: 'Servicio Individual',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sincronizar datos reales de contacto y redes en el footer
  const footerEmail = document.getElementById('footerEmail');
  const footerWa = document.getElementById('footerWhatsapp');
  const footerSchedule = document.getElementById('footerSchedule');
  const footerIg = document.getElementById('footerInstagram');
  const footerFb = document.getElementById('footerFacebook');
  if (footerEmail) {
    footerEmail.href = `mailto:${SASHI_CONFIG.email}`;
    footerEmail.textContent = SASHI_CONFIG.email;
  }
  if (footerWa) {
    footerWa.href = SASHI_CONFIG.whatsappDirectUrl;
    footerWa.textContent = `WhatsApp: ${SASHI_CONFIG.whatsappDisplay}`;
    footerWa.addEventListener('click', () => trackEvent('click_whatsapp', { source: 'footer' }));
  }
  if (footerSchedule) {
    footerSchedule.textContent = SASHI_CONFIG.schedule;
  }
  if (footerIg) {
    footerIg.href = SASHI_CONFIG.instagramUrl;
    footerIg.addEventListener('click', () => trackEvent('click_social', { network: 'instagram' }));
  }
  if (footerFb) {
    footerFb.href = SASHI_CONFIG.facebookUrl;
    footerFb.addEventListener('click', () => trackEvent('click_social', { network: 'facebook' }));
  }

  document.querySelectorAll('a[href$="Bocaditos_Sashi.pdf"]').forEach((link) => {
    link.addEventListener('click', () => trackEvent('download_catalog', { file_name: 'Bocaditos_Sashi.pdf' }));
  });

  /* ------------------------------------------------------------------------
     1. ESTADO DEL HEADER AL HACER SCROLL
     ------------------------------------------------------------------------ */
  let currentView = 'home';

  const updateHeaderState = () => {
    if (currentView !== 'home') {
      header.classList.add('is-solid');
    } else {
      header.classList.remove('is-solid');
    }
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     2. CAMBIO DE VISTA: INICIO <-> MENÚ BUFFET (interno)
     ------------------------------------------------------------------------ */
  const homeView = document.querySelector('[data-view="home"]');
  const menuView = document.querySelector('[data-view="menu"]');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');

  const setActiveNav = (key) => {
    navLinks.forEach((link) => {
      const matches =
        (key === 'menu' && link.hasAttribute('data-open-menu')) ||
        link.dataset.navSection === key;
      link.classList.toggle('is-active', matches);
    });
  };

  const showView = (viewName, scrollTargetId = null) => {
    currentView = viewName;
    if (viewName === 'menu') {
      homeView.hidden = true;
      menuView.hidden = false;
      setActiveNav('menu');
      window.scrollTo({ top: 0, behavior: 'instant' });
      history.replaceState(null, '', '#menu');
      trackEvent('page_view', {
        page_title: 'Menú y Catálogo Oficial — Sashi Eventos',
        page_location: window.location.href,
      });
    } else {
      menuView.hidden = true;
      homeView.hidden = false;
      if (scrollTargetId) {
        setActiveNav(scrollTargetId);
        requestAnimationFrame(() => {
          const target = document.getElementById(scrollTargetId);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
        history.replaceState(null, '', `#${scrollTargetId}`);
      } else {
        setActiveNav('inicio');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        history.replaceState(null, '', '#inicio');
      }
    }
    updateHeaderState();
  };

  document.querySelectorAll('[data-open-menu]').forEach((btn) => {
    btn.addEventListener('click', () => showView('menu'));
  });

  document.querySelectorAll('[data-nav-home]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showView('home', 'inicio');
    });
  });

  document.querySelectorAll('[data-nav-section]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const sec = link.dataset.navSection;
      if (currentView !== 'home') {
        e.preventDefault();
        showView('home', sec);
      } else {
        setActiveNav(sec);
      }
    });
  });

  // Navegación inicial si hay hash #menu
  if (window.location.hash === '#menu') {
    showView('menu');
  }

  /* ------------------------------------------------------------------------
     3. MENÚ MÓVIL
     ------------------------------------------------------------------------ */
  const mobileNav = document.getElementById('mobileNav');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNavClose = document.getElementById('mobileNavClose');

  const closeMobileNav = () => {
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  const openMobileNav = () => {
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  menuToggle.addEventListener('click', openMobileNav);
  mobileNavClose.addEventListener('click', closeMobileNav);

  document.querySelectorAll('[data-mobile-section]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sec = link.dataset.mobileSection;
      closeMobileNav();
      showView('home', sec);
    });
  });

  document.querySelectorAll('[data-mobile-menu]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileNav();
      showView('menu');
    });
  });

  /* ------------------------------------------------------------------------
     4. FILTROS DE LA PÁGINA "MENÚ BUFFET"
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('[data-menu-filter]');
  const dishCards = document.querySelectorAll('#menuGrid .dish-card');

  const applyMenuFilter = (cat) => {
    filterBtns.forEach((b) => {
      const active = b.dataset.menuFilter === cat;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    dishCards.forEach((card) => {
      card.hidden = cat !== 'todos' && card.dataset.category !== cat;
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyMenuFilter(btn.dataset.menuFilter));
  });

  document.querySelectorAll('[data-open-menu-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyMenuFilter(btn.dataset.openMenuFilter || 'todos');
      showView('menu');
    });
  });

  /* ------------------------------------------------------------------------
     5. MODALES NATIVOS (<dialog>) CON CIERRE EN BACKDROP Y BOTÓN X
     ------------------------------------------------------------------------ */
  const closeDialog = (dialog) => {
    if (dialog && dialog.open) dialog.close();
  };

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeDialog(document.getElementById(btn.dataset.closeDialog));
    });
  });

  document.querySelectorAll('dialog.modal').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeDialog(dialog);
    });
  });

  /* Lightbox del Menú y Catálogo Oficial (con navegación ← / →) */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let activeLightboxList = [];
  let activeLightboxIndex = 0;

  const renderLightboxItem = () => {
    const trigger = activeLightboxList[activeLightboxIndex];
    if (!trigger) return;
    lightboxImg.src = trigger.dataset.lightbox;
    lightboxImg.alt = trigger.dataset.captionTitle || '';
    lightboxTitle.textContent = trigger.dataset.captionTitle || '';
    lightboxDesc.textContent = trigger.dataset.captionDesc || '';
    if (lightboxCounter) {
      lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${activeLightboxList.length}`;
    }
    const single = activeLightboxList.length <= 1;
    if (lightboxPrev) lightboxPrev.hidden = single;
    if (lightboxNext) lightboxNext.hidden = single;
  };

  const stepLightbox = (delta) => {
    if (activeLightboxList.length <= 1) return;
    activeLightboxIndex =
      (activeLightboxIndex + delta + activeLightboxList.length) % activeLightboxList.length;
    renderLightboxItem();
  };

  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      activeLightboxList = Array.from(document.querySelectorAll('#menuGrid .dish-card:not([hidden]) [data-lightbox]'));
      const found = activeLightboxList.indexOf(trigger);
      activeLightboxIndex = found >= 0 ? found : 0;
      if (!activeLightboxList.length) activeLightboxList = [trigger];
      renderLightboxItem();
      lightboxModal.showModal();
    });
  });

  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal.open) return;
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* Modal informativo (Locales / Mobiliario) */
  const infoModal = document.getElementById('infoModal');
  const infoEyebrow = document.getElementById('infoModalEyebrow');
  const infoTitle = document.getElementById('infoModalTitle');
  const infoImg = document.getElementById('infoModalImg');
  const infoDesc = document.getElementById('infoModalDesc');
  const infoList = document.getElementById('infoModalList');
  const infoCta = document.getElementById('infoModalCta');
  let activeInfoPkg = 'Todo Incluido';

  document.querySelectorAll('[data-open-info]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = SERVICE_INFO[btn.dataset.openInfo];
      if (!data) return;
      infoEyebrow.textContent = data.eyebrow;
      infoTitle.textContent = data.title;
      infoImg.src = data.img;
      infoImg.alt = data.alt;
      infoDesc.textContent = data.desc;
      infoList.innerHTML = '';
      data.items.forEach((txt) => {
        const li = document.createElement('li');
        li.textContent = txt;
        infoList.appendChild(li);
      });
      infoCta.textContent = data.ctaLabel;
      activeInfoPkg = data.pkg;
      infoModal.showModal();
    });
  });

  infoCta.addEventListener('click', () => {
    closeDialog(infoModal);
    openQuoteModal(activeInfoPkg);
  });

  /* ------------------------------------------------------------------------
     6. MODAL "COTIZACIÓN EXCLUSIVA" (FILTRO ANTI-CURIOSOS + WHATSAPP)
     ------------------------------------------------------------------------ */
  const quoteModal = document.getElementById('quoteModal');
  const quoteForm = document.getElementById('quoteForm');
  const quoteSuccess = document.getElementById('quoteSuccess');
  const quoteSummaryText = document.getElementById('quoteSummaryText');
  const formError = document.getElementById('formError');
  const selectedPkgInput = document.getElementById('selectedPackageInput');
  const pkgChips = document.querySelectorAll('[data-select-pkg]');
  const todoExtras = document.getElementById('todoExtras');
  const waRedirectBtn = document.getElementById('waRedirectBtn');
  const emailRedirectBtn = document.getElementById('emailRedirectBtn');
  const copySummaryBtn = document.getElementById('copySummaryBtn');
  const editQuoteBtn = document.getElementById('editQuoteBtn');
  const fechaInput = document.getElementById('fechaEvento');

  // Establecer fecha mínima hoy
  const todayIso = new Date().toISOString().split('T')[0];
  if (fechaInput) fechaInput.min = todayIso;

  const setPackage = (pkgName) => {
    const valid = ['Paquete Social', 'Todo Incluido', 'Corporativo', 'Servicio Individual'];
    const resolved = valid.includes(pkgName) ? pkgName : 'Todo Incluido';
    selectedPkgInput.value = resolved;
    pkgChips.forEach((chip) => {
      chip.classList.toggle('is-selected', chip.dataset.selectPkg === resolved);
    });
    // Mostrar los campos extendidos cuando es Todo Incluido
    todoExtras.hidden = resolved !== 'Todo Incluido';

    // Si es Corporativo, sugerir tipo de evento Corporativo automáticamente si está vacío
    const tipoSelect = document.getElementById('tipoEvento');
    if (resolved === 'Corporativo' && !tipoSelect.value) {
      tipoSelect.value = 'Corporativo';
    }
  };

  const emailSendStatus = document.getElementById('emailSendStatus');

  const openQuoteModal = (pkgName = 'Todo Incluido') => {
    closeMobileNav();
    quoteForm.hidden = false;
    quoteSuccess.hidden = true;
    formError.hidden = true;
    setPackage(pkgName);
    trackEvent('open_quote_modal', { package_name: pkgName });
    if (!quoteModal.open) quoteModal.showModal();
  };

  document.querySelectorAll('[data-open-quote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openQuoteModal(btn.dataset.package || 'Todo Incluido');
    });
  });

  if (waRedirectBtn) {
    waRedirectBtn.addEventListener('click', () => {
      trackEvent('click_whatsapp', {
        source: 'quote_confirmation',
        package_name: selectedPkgInput.value || 'Por definir',
      });
    });
  }

  pkgChips.forEach((chip) => {
    chip.addEventListener('click', () => setPackage(chip.dataset.selectPkg));
  });

  const showError = (msg) => {
    formError.textContent = msg;
    formError.hidden = false;
    formError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const setEmailStatus = (message, stateClass = '') => {
    if (!emailSendStatus) return;
    emailSendStatus.textContent = message;
    emailSendStatus.classList.remove('is-sent', 'is-fallback');
    if (stateClass) emailSendStatus.classList.add(stateClass);
  };

  let lastSummary = '';

  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formError.hidden = true;

    const data = new FormData(quoteForm);
    // Protección silenciosa anti-spam (honeypot)
    if ((data.get('_honey') || '').toString().trim() !== '') return;

    const paquete = (data.get('paquete') || '').toString().trim();
    const nombre = (data.get('nombre') || '').toString().trim();
    const whatsapp = (data.get('whatsapp') || '').toString().trim();
    const correo = (data.get('correo') || '').toString().trim();
    const tipoEvento = (data.get('tipoEvento') || '').toString().trim();
    const fechaEvento = (data.get('fechaEvento') || '').toString().trim();
    const invitados = (data.get('invitados') || '').toString().trim();
    const lugar = (data.get('lugar') || '').toString().trim();
    const presupuesto = (data.get('presupuesto') || '').toString().trim();
    const estilo = (data.get('estilo') || '').toString().trim();
    const requiereLocal = (data.get('requiereLocal') || 'No especificado').toString();
    const requiereDecoracion = (data.get('requiereDecoracion') || 'No especificado').toString();
    const comentarios = (data.get('comentarios') || '').toString().trim();

    if (!nombre || !whatsapp || !correo || !tipoEvento || !fechaEvento || !invitados || !lugar || !presupuesto) {
      showError('Por favor completa todos los campos obligatorios (*) para preparar tu cotización real.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      showError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    const lines = [
      `Hola ${SASHI_CONFIG.brandName}, solicito una cotización exclusiva:`,
      '',
      `• Paquete / Interés: ${paquete}`,
      `• Tipo de evento: ${tipoEvento}`,
      `• Fecha: ${fechaEvento}`,
      `• Invitados estimados: ${invitados}`,
      `• Lugar / Sector: ${lugar}`,
      `• Presupuesto estimado: ${presupuesto}`,
    ];

    if (paquete === 'Todo Incluido') {
      if (estilo) lines.push(`• Estilo / Temática: ${estilo}`);
      lines.push(`• ¿Requiere alquiler de local?: ${requiereLocal}`);
      lines.push(`• ¿Requiere decoración de ambiente?: ${requiereDecoracion}`);
    }

    if (comentarios) {
      lines.push(`• Requerimientos adicionales: ${comentarios}`);
    }

    lines.push(
      '',
      'Datos de contacto:',
      `• Nombre: ${nombre}`,
      `• WhatsApp: ${whatsapp}`,
      `• Correo: ${correo}`
    );

    lastSummary = lines.join('\n');
    quoteSummaryText.textContent = lastSummary;

    const encoded = encodeURIComponent(lastSummary);
    waRedirectBtn.href = `https://wa.me/${SASHI_CONFIG.whatsappNumber}?text=${encoded}`;

    const rawSubject = `Cotización ${paquete} — ${tipoEvento} (${fechaEvento})`;
    emailRedirectBtn.href = `mailto:${SASHI_CONFIG.email}?subject=${encodeURIComponent(rawSubject)}&body=${encoded}`;

    // Mostrar confirmación inmediatamente para no bloquear WhatsApp en móviles
    setEmailStatus(`Enviando copia automática a ${SASHI_CONFIG.email}…`);
    quoteForm.hidden = true;
    quoteSuccess.hidden = false;
    quoteModal.querySelector('.modal-scroll').scrollTop = 0;

    // Evento de conversión estándar para Google Analytics 4 / Google Ads (sin datos personales)
    trackEvent('generate_lead', {
      package_name: paquete,
      event_type: tipoEvento,
      budget_range: presupuesto,
      guest_count: Number(invitados) || undefined,
      event_location: lugar,
    });

    // Envío automático al correo sashieventos@gmail.com mediante FormSubmit (gratis, sin backend)
    if (SASHI_CONFIG.formSubmitEndpoint) {
      const payload = {
        _subject: rawSubject,
        _template: 'table',
        _captcha: 'false',
        _replyto: correo,
        Paquete: paquete,
        'Tipo de evento': tipoEvento,
        Fecha: fechaEvento,
        'Invitados estimados': invitados,
        'Lugar / Sector': lugar,
        'Presupuesto estimado': presupuesto,
        Nombre: nombre,
        WhatsApp: whatsapp,
        Correo: correo,
      };
      if (paquete === 'Todo Incluido') {
        payload['Estilo / Temática'] = estilo || 'No especificado';
        payload['¿Requiere alquiler de local?'] = requiereLocal;
        payload['¿Requiere decoración de ambiente?'] = requiereDecoracion;
      }
      if (comentarios) payload['Requerimientos adicionales'] = comentarios;

      fetch(SASHI_CONFIG.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        keepalive: true,
      })
        .then(async (res) => {
          let body = {};
          try {
            body = await res.json();
          } catch {
            body = {};
          }
          if (res.ok && body.success !== 'false' && body.success !== false) {
            setEmailStatus(`✓ Copia enviada automáticamente a ${SASHI_CONFIG.email}. Ahora toca el botón de WhatsApp para respuesta inmediata.`, 'is-sent');
          } else {
            setEmailStatus(`No pudimos confirmar el envío automático al correo. Usa «Abrir WhatsApp» o «Enviar por Correo (respaldo)».`, 'is-fallback');
          }
        })
        .catch(() => {
          setEmailStatus(`No pudimos conectar con el servicio de correo. Usa «Abrir WhatsApp» o «Enviar por Correo (respaldo)».`, 'is-fallback');
        });
    }
  });

  copySummaryBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(lastSummary);
      const original = copySummaryBtn.textContent;
      copySummaryBtn.textContent = '¡Copiado!';
      setTimeout(() => (copySummaryBtn.textContent = original), 2000);
    } catch {
      copySummaryBtn.textContent = 'Selecciona y copia arriba';
    }
  });

  editQuoteBtn.addEventListener('click', () => {
    quoteSuccess.hidden = true;
    quoteForm.hidden = false;
  });

  /* ------------------------------------------------------------------------
     7. REVELADO SUAVE AL HACER SCROLL (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  }
});
