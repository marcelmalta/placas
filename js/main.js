import { SITE_CONFIG, PRICING_NOTES, SHOWCASE_ITEMS } from './config.js';

const LINE_LABELS = {
  brasao: 'Brasão ou Escudo em Alto Relevo 3D',
  memorias: 'Placa Memória com Foto 3D',
  lote: 'Pedido em Lote (Turma, Batalhão ou Empresa)',
};

const SIZE_LABELS = {
  compacta: 'Compacta (~20 cm)',
  classica: 'Clássica (~30 cm)',
  destaque: 'Destaque (~40 cm ou maior)',
};

const QTY_LABELS = {
  unica: 'Peça única (1 unidade)',
  pequeno_lote: '2 a 9 unidades',
  grande_lote: '10 ou mais unidades',
};

const HERO_VIDEOS = {
  brasao: {
    src: './assets/videos/brasao-sar-3d.mp4',
    poster: './assets/images/poster-brasao-sar.jpg',
    caption: 'Brasão SAR 3D com pintura metálica envelhecida, resina, capa personalizada e tag em madeira.',
  },
  memorias: {
    src: './assets/videos/memorias-3d.mp4',
    poster: './assets/images/poster-memorias-3d.jpg',
    caption: 'Placa orgânica com foto recortada em relevo 3D, aplicação de pedras reais e banho de resina.',
  },
};

function showToast(message) {
  const toast = document.getElementById('toast-banner');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

/* Menu mobile */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

/* Troca de vídeo e play/pause no Hero */
function initHeroShowcase() {
  const videoEl = document.getElementById('hero-video');
  const captionEl = document.getElementById('hero-video-caption');
  const togglePlayBtn = document.getElementById('hero-video-toggle');
  const switcherBtns = document.querySelectorAll('[data-hero-video]');
  if (!videoEl || !switcherBtns.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    videoEl.pause();
    if (togglePlayBtn) togglePlayBtn.textContent = 'Reproduzir';
  }

  switcherBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.heroVideo;
      const item = HERO_VIDEOS[key];
      if (!item) return;

      switcherBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      videoEl.src = item.src;
      videoEl.poster = item.poster;
      if (captionEl) captionEl.textContent = item.caption;

      if (!prefersReducedMotion) {
        videoEl.play().catch(() => {});
        if (togglePlayBtn) togglePlayBtn.textContent = 'Pausar';
      }
    });
  });

  if (togglePlayBtn) {
    togglePlayBtn.addEventListener('click', () => {
      if (videoEl.paused) {
        videoEl.play().catch(() => {});
        togglePlayBtn.textContent = 'Pausar';
      } else {
        videoEl.pause();
        togglePlayBtn.textContent = 'Reproduzir';
      }
    });
  }
}

/* Galeria filtrável + Lightbox acessível */
function initGalleryAndLightbox() {
  const grid = document.getElementById('gallery-grid');
  const filterBtns = document.querySelectorAll('[data-gallery-filter]');
  const backdrop = document.getElementById('lightbox-backdrop');
  const stage = document.getElementById('lightbox-stage');
  const titleEl = document.getElementById('lightbox-title');
  const subtitleEl = document.getElementById('lightbox-subtitle');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!grid || !backdrop || !stage) return;

  let currentFilter = 'all';
  let visibleItems = [...SHOWCASE_ITEMS];
  let activeIndex = 0;
  let lastTriggerEl = null;

  const renderGrid = () => {
    visibleItems =
      currentFilter === 'all'
        ? [...SHOWCASE_ITEMS]
        : SHOWCASE_ITEMS.filter((item) => item.category === currentFilter);

    grid.innerHTML = visibleItems
      .map((item) => {
        const mediaHtml =
          item.type === 'video'
            ? `<video src="${item.src}" poster="${item.poster}" muted loop playsinline preload="metadata"></video>
               <span class="media-badge">Vídeo em destaque</span>`
            : `<img src="${item.src}" alt="${item.title}" loading="lazy">`;

        return `
          <article class="gallery-item">
            <button type="button" class="gallery-media-btn" data-open-lightbox="${item.id}" aria-label="Ampliar ${item.title}">
              ${mediaHtml}
            </button>
            <h3 class="gallery-caption-title">${item.title}</h3>
            <p class="gallery-caption-sub">${item.subtitle}</p>
          </article>
        `;
      })
      .join('');

    // Reproduz vídeos da galeria ao passar o mouse (sem pesar em dispositivos lentos)
    grid.querySelectorAll('video').forEach((vid) => {
      const btn = vid.closest('button');
      if (!btn) return;
      btn.addEventListener('mouseenter', () => vid.play().catch(() => {}));
      btn.addEventListener('mouseleave', () => vid.pause());
    });
  };

  const renderLightboxSlide = (index) => {
    const item = SHOWCASE_ITEMS[index];
    if (!item) return;

    titleEl.textContent = item.title;
    subtitleEl.textContent = item.subtitle;

    if (item.type === 'video') {
      stage.innerHTML = `<video src="${item.src}" poster="${item.poster}" controls autoplay loop muted playsinline></video>`;
    } else {
      stage.innerHTML = `<img src="${item.src}" alt="${item.title}">`;
    }
  };

  const openLightboxById = (id, triggerEl) => {
    const idx = SHOWCASE_ITEMS.findIndex((item) => item.id === id);
    if (idx === -1) return;
    activeIndex = idx;
    lastTriggerEl = triggerEl || document.activeElement;
    renderLightboxSlide(activeIndex);
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    backdrop.hidden = true;
    stage.innerHTML = '';
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.galleryFilter;
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderGrid();
    });
  });

  // Delegação para galeria e miniaturas da seção #linhas
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-lightbox]');
    if (!trigger) return;
    openLightboxById(trigger.dataset.openLightbox, trigger);
  });

  closeBtn?.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) closeLightbox();
  });

  prevBtn?.addEventListener('click', () => {
    activeIndex = (activeIndex - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length;
    renderLightboxSlide(activeIndex);
  });

  nextBtn?.addEventListener('click', () => {
    activeIndex = (activeIndex + 1) % SHOWCASE_ITEMS.length;
    renderLightboxSlide(activeIndex);
  });

  document.addEventListener('keydown', (event) => {
    if (backdrop.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') prevBtn?.click();
    if (event.key === 'ArrowRight') nextBtn?.click();
  });

  renderGrid();
}

/* Montador guiado de orçamento */
function initQuoteBuilder() {
  const form = document.getElementById('quote-form');
  const summaryBox = document.getElementById('quote-summary-box');
  const priceNoteEl = document.getElementById('summary-price-note');
  const whatsappBtn = document.getElementById('quote-whatsapp-btn');
  const copyBtn = document.getElementById('quote-copy-btn');
  const nameInput = document.getElementById('quote-name');
  const cityInput = document.getElementById('quote-city');
  const notesInput = document.getElementById('quote-notes');
  const nameError = document.getElementById('quote-name-error');

  if (!form || !summaryBox) return;

  const state = {
    line: 'brasao',
    size: 'classica',
    qty: 'unica',
  };

  const setGroupValue = (group, value) => {
    state[group] = value;
    document.querySelectorAll(`[data-quote-group="${group}"]`).forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.quoteValue === value));
    });
  };

  const getSelectedExtras = () => {
    return Array.from(form.querySelectorAll('input[name="extras"]:checked')).map((el) => el.value);
  };

  const buildSummaryText = () => {
    const extras = getSelectedExtras();
    const customerName = nameInput?.value.trim() || 'Não informado';
    const customerCity = cityInput?.value.trim() || 'Não informada';
    const notes = notesInput?.value.trim() || 'Sem observações adicionais';

    return [
      `Olá, Thiago! Gostaria de solicitar um orçamento na ${SITE_CONFIG.brandName}:`,
      ``,
      `• Linha: ${LINE_LABELS[state.line]}`,
      `• Porte aproximado: ${SIZE_LABELS[state.size]}`,
      `• Quantidade: ${QTY_LABELS[state.qty]}`,
      `• Opcionais: ${extras.length ? extras.join(', ') : 'Nenhum selecionado'}`,
      `• Nome: ${customerName}`,
      `• Cidade / UF: ${customerCity}`,
      `• Detalhes / texto na placa: ${notes}`,
      ``,
      `Vou enviar em seguida a foto ou o brasão de referência.`,
    ].join('\n');
  };

  const updateSummary = () => {
    summaryBox.textContent = buildSummaryText();
    if (priceNoteEl) {
      priceNoteEl.textContent = PRICING_NOTES[state.line] || '';
    }
  };

  document.querySelectorAll('[data-quote-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setGroupValue(btn.dataset.quoteGroup, btn.dataset.quoteValue);
      updateSummary();
    });
  });

  // Botões de atalho na seção #linhas para pré-selecionar a linha e rolar até o orçamento
  document.querySelectorAll('[data-preset-line]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const presetLine = btn.dataset.presetLine;
      const presetQty = btn.dataset.presetQty;
      if (presetLine) setGroupValue('line', presetLine);
      if (presetQty) setGroupValue('qty', presetQty);
      updateSummary();
      document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth' });
      nameInput?.focus();
    });
  });

  form.addEventListener('input', () => {
    if (nameInput && nameError && nameInput.value.trim()) {
      nameInput.removeAttribute('aria-invalid');
      nameError.textContent = '';
    }
    updateSummary();
  });

  form.addEventListener('change', updateSummary);

  copyBtn?.addEventListener('click', async () => {
    const text = buildSummaryText();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Resumo do orçamento copiado para a área de transferência.');
    } catch {
      showToast('Selecione e copie o texto diretamente na caixa de resumo.');
    }
  });

  whatsappBtn?.addEventListener('click', () => {
    const nameValue = nameInput?.value.trim() || '';
    if (!nameValue && nameInput && nameError) {
      nameInput.setAttribute('aria-invalid', 'true');
      nameError.textContent = 'Informe seu nome para personalizar o atendimento.';
      nameInput.focus();
      return;
    }

    const message = encodeURIComponent(buildSummaryText());
    const cleanNumber = (SITE_CONFIG.whatsappNumber || '').replace(/\D/g, '');
    const waUrl = cleanNumber
      ? `https://wa.me/${cleanNumber}?text=${message}`
      : `https://wa.me/?text=${message}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!cleanNumber) {
      showToast('WhatsApp aberto com o texto pronto. Configure o número fixo em js/config.js quando o Thiago confirmar.');
    }
  });

  updateSummary();
}

function applyConfigBranding() {
  document.querySelectorAll('[data-instagram-link]').forEach((link) => {
    link.href = SITE_CONFIG.instagramUrl;
    link.textContent = SITE_CONFIG.instagramHandle;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyConfigBranding();
  initMobileNav();
  initHeroShowcase();
  initGalleryAndLightbox();
  initQuoteBuilder();
});
