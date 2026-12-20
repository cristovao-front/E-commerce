/**
 * Lógica principal do site Daniela Garcia Cosméticos.
 * Lê todas as informações de "dados.js" (window.SITE_DATA).
 * Não precisa editar este ficheiro para alterar produtos, preços ou textos.
 */
(function () {
  const DATA = window.SITE_DATA;
  if (!DATA) {
    console.error("Erro: dados.js não foi carregado.");
    return;
  }

  const STORAGE_THEME_KEY = "dg-tema";
  const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");

  // ---------- TEMA: claro | escuro | sistema ----------
  function getSavedTheme() {
    try {
      const value = localStorage.getItem(STORAGE_THEME_KEY);
      if (value === "light" || value === "dark" || value === "system") return value;
    } catch (_) {}
    return "system";
  }

  function applyTheme(mode) {
    const resolved = mode === "system" ? (mediaDark.matches ? "dark" : "light") : mode;
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.setAttribute("data-theme-mode", mode);

    const isDark = resolved === "dark";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#15110f" : "#f8eaed");
    }

    // Reaplica cores personalizadas apenas no modo claro para não quebrar o modo escuro
    if (DATA.cores) {
      const root = document.documentElement.style;
      if (DATA.cores.destaqueDourado) {
        if (!isDark || DATA.cores.destaqueDourado.toLowerCase() !== "#a57a43") {
          root.setProperty("--gold", DATA.cores.destaqueDourado);
        } else {
          root.removeProperty("--gold");
        }
      }
      if (DATA.cores.botaoWhatsapp) {
        if (!isDark || DATA.cores.botaoWhatsapp.toLowerCase() !== "#1e874f") {
          root.setProperty("--whatsapp", DATA.cores.botaoWhatsapp);
        } else {
          root.removeProperty("--whatsapp");
        }
      }
      if (!isDark) {
        if (DATA.cores.fundoCreme) root.setProperty("--cream", DATA.cores.fundoCreme);
        if (DATA.cores.rosaSuave) root.setProperty("--rose", DATA.cores.rosaSuave);
      } else {
        root.removeProperty("--cream");
        root.removeProperty("--rose");
      }
    }

    document.querySelectorAll("[data-theme-option]").forEach(btn => {
      const active = btn.dataset.themeOption === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setTheme(mode) {
    try {
      localStorage.setItem(STORAGE_THEME_KEY, mode);
    } catch (_) {}
    applyTheme(mode);
  }

  document.querySelectorAll("[data-theme-option]").forEach(btn => {
    btn.addEventListener("click", () => setTheme(btn.dataset.themeOption));
  });

  if (typeof mediaDark.addEventListener === "function") {
    mediaDark.addEventListener("change", () => {
      if (getSavedTheme() === "system") applyTheme("system");
    });
  } else if (typeof mediaDark.addListener === "function") {
    mediaDark.addListener(() => {
      if (getSavedTheme() === "system") applyTheme("system");
    });
  }

  applyTheme(getSavedTheme());

  // ---------- UTILITÁRIOS ----------
  const loja = DATA.loja || {};
  const waNumber = String(loja.whatsappNumero || "").replace(/\D/g, "");
  const moeda = loja.moeda || "Kz";

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function waUrl(message) {
    const base = "https://wa.me/" + waNumber;
    return message ? base + "?text=" + encodeURIComponent(message) : base;
  }

  function formatPrice(preco) {
    if (typeof preco !== "number" || Number.isNaN(preco)) return null;
    return preco.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " " + moeda;
  }

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function getCategoryLabel(id) {
    const found = (DATA.categorias || []).find(c => c.id === id);
    return found ? found.nome : id;
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text !== undefined && text !== null) el.textContent = text;
  }

  // ---------- PREENCHIMENTO DOS TEXTOS DA LOJA ----------
  document.title = loja.nome + " — Perfumes & Cuidados de Rosto";
  setText("topbarText", loja.faixaTopo);
  setText("navBrandMark", loja.monograma);
  setText("navBrandText", loja.nomeCurto);
  setText("heroEyebrow", loja.heroEtiqueta);
  setText("heroTitle", loja.heroTitulo);
  setText("heroSubtitle", loja.heroSubtitulo);
  setText("heroBtnCatalog", loja.textoBotaoCatalogo);
  setText("heroBtnWhatsapp", loja.textoBotaoWhatsappHero);
  setText("titulo-catalogo", loja.tituloCatalogo);
  setText("subtituloCatalogo", loja.subtituloCatalogo);
  setText("titulo-passos", loja.tituloPassos);
  setText("subtituloPassos", loja.subtituloPassos);
  setText("titulo-contactos", loja.tituloContactos);
  setText("textoContactos", loja.textoContactos);
  setText("locationText", loja.localizacao);
  setText("copyrightName", loja.copyrightNome || loja.nome);
  setText("year", new Date().getFullYear());

  const heroBanner = document.getElementById("heroBanner");
  if (heroBanner && loja.banner) {
    heroBanner.src = loja.banner;
    heroBanner.alt = loja.bannerAlt || loja.nome;
  }

  const navWhatsapp = document.getElementById("navWhatsapp");
  const heroBtnWhatsapp = document.getElementById("heroBtnWhatsapp");
  const fabWhatsapp = document.getElementById("fabWhatsapp");
  const contactWhatsapp = document.getElementById("contactWhatsapp");
  const contactInstagram = document.getElementById("contactInstagram");
  const contactPhone = document.getElementById("contactPhone");

  const generalWa = waUrl(loja.mensagemGeralWhatsapp || "");
  if (navWhatsapp) navWhatsapp.href = generalWa;
  if (heroBtnWhatsapp) heroBtnWhatsapp.href = generalWa;
  if (fabWhatsapp) fabWhatsapp.href = generalWa;
  if (contactWhatsapp) {
    contactWhatsapp.href = waUrl("");
    contactWhatsapp.textContent = "WhatsApp: " + (loja.whatsappExibicao || waNumber);
  }
  if (contactInstagram) {
    contactInstagram.href = loja.instagramUrl || "#";
    contactInstagram.textContent = "Instagram " + (loja.instagramUsuario || "");
  }
  if (contactPhone) {
    contactPhone.href = "tel:" + (loja.telefoneLink || "+" + waNumber);
  }

  // ---------- DESTAQUES ----------
  const ICONS = {
    brilho: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 9 9l-7 3 7 3 3 7 3-7 7-3-7-3-3-7z"/></svg>',
    mensagem: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    mapa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'
  };

  const highlightsGrid = document.getElementById("highlightsGrid");
  if (highlightsGrid && Array.isArray(DATA.destaques)) {
    highlightsGrid.innerHTML = DATA.destaques.map(item => `
      <div class="highlight-item">
        <div class="highlight-icon" aria-hidden="true">${ICONS[item.icone] || ICONS.brilho}</div>
        <div>
          <strong>${escapeHtml(item.titulo)}</strong>
          <span>${escapeHtml(item.subtitulo)}</span>
        </div>
      </div>
    `).join("");
  }

  // ---------- PASSOS ----------
  const stepsGrid = document.getElementById("stepsGrid");
  if (stepsGrid && Array.isArray(DATA.passos)) {
    stepsGrid.innerHTML = DATA.passos.map((passo, index) => `
      <div class="step-card">
        <div class="step-num">${index + 1}</div>
        <h3>${escapeHtml(passo.titulo)}</h3>
        <p>${escapeHtml(passo.descricao)}</p>
      </div>
    `).join("");
  }

  // ---------- FILTROS E PRODUTOS ----------
  const produtos = Array.isArray(DATA.produtos) ? DATA.produtos : [];
  const categorias = Array.isArray(DATA.categorias) ? DATA.categorias : [];
  const filterGroup = document.getElementById("filterGroup");
  const productsGrid = document.getElementById("productsGrid");
  const searchInput = document.getElementById("searchInput");
  const emptyState = document.getElementById("emptyState");

  let activeFilter = "todos";

  function renderFilters() {
    if (!filterGroup) return;
    const buttons = [
      { id: "todos", nome: "Todos", count: produtos.length },
      ...categorias.map(cat => ({
        id: cat.id,
        nome: cat.nome,
        count: produtos.filter(p => p.categoria === cat.id).length
      }))
    ];

    filterGroup.innerHTML = buttons.map(btn => {
      const isActive = btn.id === activeFilter;
      return `
        <button class="filter-btn${isActive ? " is-active" : ""}" type="button" data-filter="${escapeHtml(btn.id)}" aria-pressed="${isActive}">
          ${escapeHtml(btn.nome)} <span class="filter-count">${btn.count}</span>
        </button>
      `;
    }).join("");

    filterGroup.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        filterGroup.querySelectorAll(".filter-btn").forEach(b => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        applyFilters();
      });
    });
  }

  function renderProducts() {
    if (!productsGrid) return;

    productsGrid.innerHTML = produtos.map(p => {
      const catLabel = getCategoryLabel(p.categoria);
      const priceText = formatPrice(p.preco);
      const isAvailable = p.disponivel !== false;
      const fitClass = p.ajusteFoto === "contain"
        ? "photo-contain"
        : p.ajusteFoto === "top"
          ? "photo-top"
          : "";

      const metaLine = [p.marca, p.detalhe].filter(Boolean).join(" · ");
      const fullName = [p.marca, p.nome].filter(Boolean).join(" ");
      const caption = priceText
        ? `${fullName} (${priceText})`
        : fullName + (p.detalhe ? ` — ${p.detalhe}` : "");

      const customMsg = p.mensagemWhatsapp || (
        priceText
          ? `Olá, ${loja.nomeCurto}! Gostaria de encomendar ${fullName}${p.detalhe ? " (" + p.detalhe + ")" : ""} por ${priceText}.`
          : `Olá, ${loja.nomeCurto}! Gostaria de saber o preço e a disponibilidade de ${fullName}${p.detalhe ? " (" + p.detalhe + ")" : ""}.`
      );

      let priceHtml;
      let ctaHtml;

      if (!isAvailable) {
        priceHtml = `<span class="price-soldout">Esgotado</span>`;
        ctaHtml = `<a class="buy-btn buy-disabled" aria-disabled="true" tabindex="-1">Indisponível de momento</a>`;
      } else if (priceText) {
        priceHtml = `<span class="price">${escapeHtml(priceText)}</span>`;
        ctaHtml = `<a class="buy-btn" href="${escapeHtml(waUrl(customMsg))}" target="_blank" rel="noopener">Encomendar no WhatsApp</a>`;
      } else {
        priceHtml = `<span class="price-consult">Sob consulta</span>`;
        ctaHtml = `<a class="buy-btn buy-consult" href="${escapeHtml(waUrl(customMsg))}" target="_blank" rel="noopener">Consultar no WhatsApp</a>`;
      }

      const rightBadge = !isAvailable
        ? `<span class="badge-right badge-soldout">Esgotado</span>`
        : p.etiqueta
          ? `<span class="badge-right">${escapeHtml(p.etiqueta)}</span>`
          : "";

      const searchBlob = normalize([p.nome, p.marca, p.detalhe, p.descricao, catLabel, p.etiqueta].join(" "));

      return `
        <article class="card${isAvailable ? "" : " is-soldout"}" data-category="${escapeHtml(p.categoria)}" data-search="${escapeHtml(searchBlob)}">
          <button class="photo-btn ${fitClass}" type="button" data-lightbox="${escapeHtml(p.imagem)}" data-caption="${escapeHtml(caption)}" aria-label="Ampliar foto de ${escapeHtml(fullName)}">
            <img src="${escapeHtml(p.imagem)}" alt="${escapeHtml(caption)}" loading="lazy">
            <span class="badge">${escapeHtml(catLabel)}</span>
            ${rightBadge}
            <span class="zoom-hint" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6M8 11h6"/></svg>
            </span>
          </button>
          <div class="details">
            <span class="brand-tag">${escapeHtml(metaLine)}</span>
            <h3>${escapeHtml(p.nome)}</h3>
            <p class="desc">${escapeHtml(p.descricao)}</p>
            <div class="card-footer">
              <div class="price-row">${priceHtml}</div>
              ${ctaHtml}
            </div>
          </div>
        </article>
      `;
    }).join("");

    productsGrid.querySelectorAll("[data-lightbox]").forEach(btn => {
      btn.addEventListener("click", () => {
        openLightbox(btn.dataset.lightbox, btn.dataset.caption || "");
      });
    });
  }

  function applyFilters() {
    if (!productsGrid) return;
    const query = normalize(searchInput ? searchInput.value.trim() : "");
    let visibleCount = 0;

    productsGrid.querySelectorAll(".card").forEach(card => {
      const matchCategory = activeFilter === "todos" || card.dataset.category === activeFilter;
      const matchQuery = !query || (card.dataset.search || "").includes(query);
      const show = matchCategory && matchQuery;
      card.classList.toggle("is-hidden", !show);
      if (show) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle("is-visible", visibleCount === 0);
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  renderFilters();
  renderProducts();
  applyFilters();

  // ---------- MENU TELEMÓVEL ----------
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  function setMenuOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  // ---------- LIGHTBOX ----------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    lightbox.classList.add("is-open");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (lightbox && lightbox.classList.contains("is-open")) closeLightbox();
      if (mobileMenu && mobileMenu.classList.contains("is-open")) setMenuOpen(false);
    }
  });
})();
