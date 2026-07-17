/* ================================================================
   TEMIMA CABINETS — SHARED UI DEMONSTRATION
   Vanilla JavaScript only. WordPress/WooCommerce can later replace
   the demo data actions with native cart, checkout and CRM endpoints.
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const money = value => new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD'
  }).format(value);

  // Shared toast notification.
  window.showToast = (message) => {
    let toast = document.querySelector('.temima-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'temima-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<div class="d-flex align-items-center gap-3"><i class="bi bi-check-circle"></i><span>${message}</span></div>`;
    toast.classList.add('show');
    clearTimeout(window.temimaToastTimer);
    window.temimaToastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  };

  // Demo cart counter persists between prototype pages.
  const cart = JSON.parse(localStorage.getItem('temimaDemoCart') || '[]');
  const syncCartBadge = () => {
    const count = cart.reduce((total, item) => total + item.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
  };
  syncCartBadge();

  // Dismissible campaign banner. WordPress can later control its schedule and copy.
  const campaignBanner = document.querySelector('[data-campaign-banner]');
  const campaignKey = 'temimaCampaignEaster2026Dismissed';
  if (campaignBanner) {
    let campaignDismissed = false;
    try { campaignDismissed = localStorage.getItem(campaignKey) === 'true'; } catch (error) { campaignDismissed = false; }
    if (campaignDismissed) {
      campaignBanner.remove();
    } else {
      campaignBanner.querySelector('[data-campaign-close]')?.addEventListener('click', () => {
        try { localStorage.setItem(campaignKey, 'true'); } catch (error) { /* Banner still closes when storage is unavailable. */ }
        campaignBanner.classList.add('is-closing');
        window.setTimeout(() => campaignBanner.remove(), 320);
      });
    }
  }

  // Premium home hero: slow cross-fade on larger screens, static on mobile/reduced motion.
  const heroSlider = document.querySelector('[data-hero-slider]');
  if (heroSlider && window.matchMedia('(min-width: 768px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const slides = [...heroSlider.querySelectorAll('.hero-slide')];
    const progress = [...heroSlider.querySelectorAll('.hero-progress span')];
    let activeSlide = 0;
    slides.slice(1).forEach(slide => {
      const image = slide.dataset.heroImage;
      if (image) slide.style.backgroundImage = `url("${image}")`;
    });
    const showSlide = index => {
      slides.forEach((slide, itemIndex) => slide.classList.toggle('is-active', itemIndex === index));
      progress.forEach((bar, itemIndex) => {
        bar.classList.remove('is-active');
        if (itemIndex === index) requestAnimationFrame(() => bar.classList.add('is-active'));
      });
    };
    const advanceHero = () => {
      if (document.hidden) return;
      activeSlide = (activeSlide + 1) % slides.length;
      showSlide(activeSlide);
    };
    window.setInterval(advanceHero, 6800);
  }

  // One consistent, conversion-focused footer across every template.
  const footer = document.querySelector('.site-footer');
  if (footer) footer.innerHTML = `<div class="footer-main"><div class="container"><div class="row g-5"><div class="col-lg-4 premium-footer-brand"><a class="brand-lockup mb-4" href="index.html"><img src="https://temimacabinets.com/wp-content/uploads/2025/08/Transparent-150x150.png" width="78" height="78" alt="Temima Cabinets"><span><span class="brand-name d-block">Temima Cabinets</span><span class="brand-tag">Premium RTA Kitchen Cabinets</span></span></a><p class="footer-copy pe-lg-5">Beautiful, durable cabinetry supported by expert planning, honest pricing and nationwide delivery.</p><div class="footer-socials" aria-label="Social media"><a class="facebook" href="https://www.facebook.com/temimacabinets" target="_blank" rel="noopener" aria-label="Temima Cabinets on Facebook"><i class="bi bi-facebook"></i></a><a class="instagram" href="https://www.instagram.com/temimacabinets/" target="_blank" rel="noopener" aria-label="Temima Cabinets on Instagram"><i class="bi bi-instagram"></i></a><a class="pinterest" href="https://www.pinterest.com/temimacabinets/" target="_blank" rel="noopener" aria-label="Temima Cabinets on Pinterest"><i class="bi bi-pinterest"></i></a><a class="youtube" href="https://www.youtube.com/@temimacabinets" target="_blank" rel="noopener" aria-label="Temima Cabinets on YouTube"><i class="bi bi-youtube"></i></a></div></div><div class="col-6 col-lg-2"><div class="footer-title">Shop</div><ul class="footer-links"><li><a href="category.html">All Cabinets</a></li><li><a href="category.html?type=base">Base Cabinets</a></li><li><a href="category.html?type=wall">Wall Cabinets</a></li><li><a href="category.html?type=specialty">Accessories</a></li></ul></div><div class="col-6 col-lg-2"><div class="footer-title">Design Ideas</div><ul class="footer-links"><li><a href="style-design.html">Style &amp; Design</a></li><li><a href="inspiration.html">Inspiration Gallery</a></li><li><a href="index.html#process">How It Works</a></li><li><a href="quote.html">Free 3D Design</a></li></ul></div><div class="col-lg-4"><div class="footer-title">Talk to a cabinet expert</div><p class="footer-copy">Monday–Friday, 9:00 AM–5:00 PM CT</p><p><a href="tel:+14692096518"><i class="bi bi-telephone me-2"></i>(469) 209-6518</a><br><a href="mailto:info@temimacabinets.com"><i class="bi bi-envelope me-2"></i>info@temimacabinets.com</a></p><a class="btn-temima btn-light-temima mt-2" href="quote.html">Request a Free Quote</a></div></div><div class="payment-row"><span class="small text-white-50"><i class="bi bi-shield-lock me-2"></i>Secure checkout · We accept</span><div class="payment-logos" aria-label="Accepted payment methods"><span class="payment-logo visa">VISA</span><span class="payment-logo mastercard">MC</span><span class="payment-logo amex">AMEX</span><span class="payment-logo discover">DISCOVER</span></div></div></div></div><div class="footer-bottom"><div class="container d-flex flex-wrap justify-content-between gap-2"><span>© 2026 Temima Cabinets. All rights reserved.</span><span><a href="https://temimacabinets.com/terms-and-conditions/">Terms</a> · <a href="https://temimacabinets.com/refund-and-return-policy/">Returns</a> · <a href="https://temimacabinets.com/faq/">FAQ</a></span></div></div>`;

  // Public White Shaker catalogue imported from the client's existing store.
  const catalogue = window.TEMIMA_PRODUCTS || [];
  const shopGrid = document.querySelector('[data-shop-grid]');
  if (shopGrid && catalogue.length) {
    shopGrid.innerHTML = catalogue.map((product, index) => `<div class="col-md-6 col-xl-4" data-shop-item data-name="${product.title.replace(/"/g, '&quot;')}" data-type="${product.type}" data-sale="${product.sale}" data-price="${product.price}" data-original-order="${index}"><article class="product-card"><div class="product-image">${product.sale ? '<span class="product-badge">Sale</span>' : ''}<button class="wishlist-btn" aria-label="Add to favorites"><i class="bi bi-heart"></i></button><a href="product.html?product=${encodeURIComponent(product.slug)}"><img loading="lazy" src="${product.images[0]}" width="500" height="500" alt="${product.title.replace(/"/g, '&quot;')}"></a></div><div class="product-body"><h3 class="product-title"><a href="product.html?product=${encodeURIComponent(product.slug)}">${product.title}</a></h3><div class="product-meta mb-3">White Shaker collection</div><div class="d-flex justify-content-between align-items-center gap-2"><span class="product-price">${product.regularPrice > product.price ? `<span class="old-price">${money(product.regularPrice)}</span>` : ''}${product.price ? money(product.price) : 'Select options'}</span><button class="btn btn-sm btn-outline-dark rounded-0" data-add-product data-id="${product.slug}" data-name="${product.title.replace(/"/g, '&quot;')}" data-price="${product.price}" data-size="Standard" data-image="${product.images[0]}">Add</button></div></div></article></div>`).join('');
    document.querySelector('[data-shop-count]')?.replaceChildren(document.createTextNode(String(catalogue.length)));
  }

  const productQuery = new URLSearchParams(location.search).get('product');
  const activeProduct = catalogue.find(product => product.slug === productQuery) || catalogue.find(product => product.slug === 'white-shaker-12-21-base-cabinet');
  if (document.querySelector('[data-gallery-stage]') && activeProduct) {
    window.currentTemimaProduct = activeProduct;
    document.title = `${activeProduct.title} | Temima Cabinets`;
    const title = document.querySelector('.product-info-panel h1');
    const description = document.querySelector('.product-info-panel > p');
    if (title) title.textContent = activeProduct.title;
    if (description) description.textContent = activeProduct.description;
    const breadcrumbCurrent = document.querySelector('.breadcrumb-item.active');
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = activeProduct.title;
    const productEyebrow = document.querySelector('.product-info-panel .eyebrow');
    if (productEyebrow) productEyebrow.textContent = `White Shaker · ${activeProduct.type === 'specialty' ? 'Specialty & Accessory' : `${activeProduct.type[0].toUpperCase()}${activeProduct.type.slice(1)} Cabinet`}`;
    const galleryBadge = document.querySelector('.product-gallery-main > .product-badge');
    if (galleryBadge) { galleryBadge.textContent = 'Sale'; galleryBadge.hidden = !activeProduct.sale; }
    const detailStars = document.querySelector('.product-info-panel .stars');
    if (detailStars) detailStars.hidden = true;
    document.querySelectorAll('[data-detail-price],[data-sticky-price]').forEach(element => element.textContent = money(activeProduct.price));
    const size = document.querySelector('[data-product-size]');
    if (size) size.innerHTML = `<option value="Standard" data-price="${activeProduct.price}">Available configuration — ${money(activeProduct.price)}</option>`;
    const main = document.querySelector('[data-gallery-main]');
    if (main) { main.src = activeProduct.images[0]; main.alt = activeProduct.title; }
    const thumbRow = document.querySelector('[data-gallery-stage] + .d-flex');
    if (thumbRow) thumbRow.innerHTML = activeProduct.images.map((image, index) => `<button class="thumb ${index === 0 ? 'active' : ''}" data-gallery-thumb="${image}"><img src="${image}" alt="${activeProduct.title} view ${index + 1}"></button>`).join('');
    const typeName = activeProduct.type === 'specialty' ? 'Specialty or accessory' : `${activeProduct.type[0].toUpperCase()}${activeProduct.type.slice(1)} cabinet`;
    const detailsTitle = document.querySelector('[data-product-details-title]');
    const detailsCopy = document.querySelector('[data-product-details-copy]');
    if (detailsTitle) detailsTitle.textContent = `${activeProduct.title} details`;
    if (detailsCopy) detailsCopy.textContent = `Explore the construction, finish and available configuration for this ${typeName.toLowerCase()}. Choose the size that fits your plan, or ask our design team to review the room before you order.`;
    const specTable = document.querySelector('[data-spec-table]');
    if (specTable) specTable.innerHTML = `<tr><td>Collection</td><td>White Shaker</td></tr><tr><td>Product type</td><td>${typeName}</td></tr><tr><td>Configuration</td><td>${activeProduct.title.replace(/^White Shaker\s*/i, '')}</td></tr><tr><td>Starting price</td><td>${money(activeProduct.price)}</td></tr><tr><td>Finish</td><td>Shaker White</td></tr><tr><td>Assembly</td><td>Ready to assemble (RTA)</td></tr>`;
    const reviewPane = document.querySelector('[data-product-reviews]');
    if (reviewPane) reviewPane.innerHTML = `<h2 class="font-display">Customer reviews</h2><div class="border-top py-4"><strong>No verified reviews have been published for this item yet.</strong><p class="text-muted-custom mb-0">The live WooCommerce template will display reviews submitted and verified for this exact product.</p></div>`;
    const related = document.querySelector('[data-related-products]');
    if (related) {
      const relatedItems = catalogue.filter(product => product.slug !== activeProduct.slug).sort((a, b) => Number(b.type === activeProduct.type) - Number(a.type === activeProduct.type)).slice(0, 3);
      related.innerHTML = relatedItems.map(product => `<div class="col-md-4"><article class="product-card"><a class="product-image" href="product.html?product=${encodeURIComponent(product.slug)}"><img src="${product.images[0]}" alt="${product.title}"></a><div class="product-body"><h3 class="product-title"><a href="product.html?product=${encodeURIComponent(product.slug)}">${product.title}</a></h3><span class="product-price">From ${money(product.price)}</span></div></article></div>`).join('');
    }
  }

  // Subtle entrance motion on editorial pages only; checkout remains distraction-free.
  if (!document.querySelector('[data-checkout]') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealItems = document.querySelectorAll('main .editorial-card, main .product-card, main .process-step, main .timeline-card, main .confidence-card, main .style-card, main .noteworthy-card, main .gallery-col');
    revealItems.forEach(item => item.classList.add('reveal-ready'));
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }), { threshold:.12, rootMargin:'0px 0px -30px' });
    revealItems.forEach(item => revealObserver.observe(item));
    // Never leave content hidden in full-page screenshots, print views or slow observers.
    window.setTimeout(() => revealItems.forEach(item => item.classList.add('is-visible')), 1200);
  }

  // Lightweight inspiration gallery filtering.
  document.querySelectorAll('[data-gallery-filter]').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.galleryFilter;
    document.querySelectorAll('[data-gallery-filter]').forEach(item => item.classList.toggle('active', item === button));
    document.querySelectorAll('[data-gallery-category]').forEach(item => item.classList.toggle('is-hidden', filter !== 'all' && item.dataset.galleryCategory !== filter));
  }));

  // The only automatic animation: lightweight trust-statistic count-up.
  // Values and suffixes come from data attributes for easy Elementor mapping.
  const counters = document.querySelectorAll('[data-counter]');
  const runCounter = element => element.classList.add('is-counted');
  if (counters.length) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      counters.forEach(counter => {
        counter.classList.add('is-counted');
      });
    } else {
      const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          counterObserver.unobserve(entry.target);
        });
      }, { threshold: 0.55 });
      counters.forEach(counter => counterObserver.observe(counter));
    }
  }

  // Quick add buttons on homepage and category page.
  document.querySelectorAll('[data-add-product]').forEach(button => {
    button.addEventListener('click', () => {
      const item = {
        id: button.dataset.id || 'ws-base-12',
        slug: button.dataset.id || 'white-shaker-12-21-base-cabinet',
        name: button.dataset.name || 'White Shaker Base Cabinet',
        size: button.dataset.size || '12″',
        price: Number(button.dataset.price || 227.97),
        image: button.dataset.image || 'https://temimacabinets.com/wp-content/uploads/2025/09/cupboards-3-300x300.webp',
        qty: 1
      };
      const existing = cart.find(product => product.id === item.id && product.size === item.size);
      if (existing) existing.qty += 1; else cart.push(item);
      localStorage.setItem('temimaDemoCart', JSON.stringify(cart));
      syncCartBadge();
      showToast(`${item.name} added to your cart.`);
    });
  });

  // Product size selector updates price and product configuration.
  const sizeSelect = document.querySelector('[data-product-size]');
  if (sizeSelect) {
    const detailPrice = document.querySelector('[data-detail-price]');
    const stickyPrice = document.querySelector('[data-sticky-price]');
    const updateProductPrice = () => {
      const option = sizeSelect.options[sizeSelect.selectedIndex];
      const price = Number(option.dataset.price);
      if (detailPrice) detailPrice.textContent = money(price);
      if (stickyPrice) stickyPrice.textContent = money(price);
    };
    sizeSelect.addEventListener('change', updateProductPrice);
    updateProductPrice();
  }

  // Reusable quantity controls.
  document.querySelectorAll('[data-quantity]').forEach(control => {
    const input = control.querySelector('input');
    control.querySelector('[data-minus]')?.addEventListener('click', () => {
      input.value = Math.max(1, Number(input.value) - 1);
    });
    control.querySelector('[data-plus]')?.addEventListener('click', () => {
      input.value = Math.min(99, Number(input.value) + 1);
    });
  });

  // Product gallery thumbnail switching.
  document.querySelectorAll('[data-gallery-thumb]').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const mainImage = document.querySelector('[data-gallery-main]');
      if (!mainImage) return;
      mainImage.src = thumb.dataset.galleryThumb;
      mainImage.alt = thumb.querySelector('img')?.alt || 'Selected cabinet view';
      document.querySelectorAll('[data-gallery-thumb]').forEach(item => item.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // Product zoom lightbox and a stable multi-angle image viewer.
  const galleryStage = document.querySelector('[data-gallery-stage]');
  const galleryMain = document.querySelector('[data-gallery-main]');
  const galleryThumbs = [...document.querySelectorAll('[data-gallery-thumb]')];
  if (galleryStage && galleryMain && galleryThumbs.length) {
    const frames = galleryThumbs.map(thumb => ({ src: thumb.dataset.galleryThumb, alt: thumb.querySelector('img')?.alt || 'Cabinet view' }));
    let frameIndex = Math.max(0, galleryThumbs.findIndex(thumb => thumb.classList.contains('active')));
    const showFrame = index => {
      frameIndex = (index + frames.length) % frames.length;
      galleryMain.src = frames[frameIndex].src;
      galleryMain.alt = frames[frameIndex].alt;
      galleryThumbs.forEach((thumb, i) => thumb.classList.toggle('active', i === frameIndex));
    };
    galleryThumbs.forEach((thumb, index) => thumb.addEventListener('click', () => { frameIndex = index; }));

    const lightbox = document.createElement('div');
    lightbox.className = 'product-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Product image viewer');
    lightbox.innerHTML = `<div class="product-lightbox-stage"><button class="product-lightbox-close" type="button" aria-label="Close image viewer"><i class="bi bi-x-lg"></i></button><button class="product-lightbox-nav prev" type="button" aria-label="Previous image"><i class="bi bi-chevron-left"></i></button><img class="product-lightbox-image" alt=""><button class="product-lightbox-nav next" type="button" aria-label="Next image"><i class="bi bi-chevron-right"></i></button><span class="product-lightbox-count"></span></div>`;
    document.body.appendChild(lightbox);
    const zoomImage = lightbox.querySelector('.product-lightbox-image');
    const zoomCount = lightbox.querySelector('.product-lightbox-count');
    const syncLightbox = () => { zoomImage.src = frames[frameIndex].src; zoomImage.alt = frames[frameIndex].alt; zoomCount.textContent = `${frameIndex + 1} / ${frames.length}`; };
    const openLightbox = () => { syncLightbox(); lightbox.classList.add('is-open'); document.body.style.overflow = 'hidden'; lightbox.querySelector('.product-lightbox-close').focus(); };
    const closeLightbox = () => { lightbox.classList.remove('is-open'); document.body.style.overflow = ''; };
    document.querySelector('[data-product-zoom]')?.addEventListener('click', openLightbox);
    lightbox.querySelector('.product-lightbox-close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.prev').addEventListener('click', () => { showFrame(frameIndex - 1); syncLightbox(); });
    lightbox.querySelector('.next').addEventListener('click', () => { showFrame(frameIndex + 1); syncLightbox(); });
    lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', event => {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') { showFrame(frameIndex - 1); syncLightbox(); }
      if (event.key === 'ArrowRight') { showFrame(frameIndex + 1); syncLightbox(); }
    });

    const spinButton = document.querySelector('[data-product-spin]');
    if (spinButton) {
      spinButton.hidden = frames.length < 2;
      spinButton.setAttribute('aria-label', 'Show next product angle');
      const label = spinButton.querySelector('span');
      if (label) label.textContent = 'View Angles';
    }
    let dragging = false;
    let pointerX = 0;
    let moved = false;
    spinButton?.addEventListener('click', () => showFrame(frameIndex + 1));
    galleryStage.addEventListener('pointerdown', event => { if (event.target.closest('button')) return; dragging = true; moved = false; pointerX = event.clientX; galleryStage.setPointerCapture(event.pointerId); });
    galleryStage.addEventListener('pointermove', event => { if (!dragging) return; const delta = event.clientX - pointerX; if (Math.abs(delta) < 28) return; moved = true; showFrame(frameIndex + (delta > 0 ? 1 : -1)); pointerX = event.clientX; });
    const endDrag = () => { if (!dragging) return; dragging = false; if (!moved) openLightbox(); };
    galleryStage.addEventListener('pointerup', endDrag);
    galleryStage.addEventListener('pointercancel', () => { dragging = false; });
  }

  // Product detail add-to-cart action.
  document.querySelectorAll('[data-product-add]').forEach(button => {
    button.addEventListener('click', () => {
      const size = document.querySelector('[data-product-size]')?.value || '12″';
      const selectedOption = document.querySelector('[data-product-size]')?.selectedOptions[0];
      const price = Number(selectedOption?.dataset.price || 227.97);
      const qty = Number(document.querySelector('[data-product-qty]')?.value || 1);
      const selectedProduct = window.currentTemimaProduct;
      const item = {
        id: selectedProduct?.slug || 'ws-base-12-21', slug: selectedProduct?.slug || 'white-shaker-12-21-base-cabinet', name: selectedProduct?.title || 'White Shaker 12″–21″ Base Cabinet',
        size, price, qty,
        image: selectedProduct?.images?.[0] || 'https://temimacabinets.com/wp-content/uploads/2025/09/cupboards-3-300x300.webp'
      };
      const existing = cart.find(product => product.id === item.id && product.size === size);
      if (existing) existing.qty += qty; else cart.push(item);
      localStorage.setItem('temimaDemoCart', JSON.stringify(cart));
      syncCartBadge();
      showToast(`${item.name} (${size}) added to cart.`);
    });
  });

  // Shop filters: visual functional prototype using data attributes.
  const filterInputs = document.querySelectorAll('[data-filter]');
  let shopItems = document.querySelectorAll('[data-shop-item]');
  const shopCount = document.querySelector('[data-shop-count]');
  const pageSize = 21;
  let currentShopPage = 1;
  let pagination = document.querySelector('[data-shop-pagination]');
  if (shopGrid && !pagination) {
    pagination = document.createElement('nav');
    pagination.className = 'shop-pagination';
    pagination.dataset.shopPagination = '';
    pagination.setAttribute('aria-label', 'Product pages');
    shopGrid.insertAdjacentElement('afterend', pagination);
  }
  const applyFilters = (resetPage = false) => {
    if (resetPage) currentShopPage = 1;
    const activeTypes = [...document.querySelectorAll('[data-filter="type"]:checked')].map(el => el.value);
    const saleOnly = document.querySelector('[data-filter="sale"]:checked');
    const search = (document.querySelector('[data-shop-search]')?.value || '').toLowerCase().trim();
    const matches = [...shopItems].filter(item => {
      const matchesType = !activeTypes.length || activeTypes.includes(item.dataset.type);
      const matchesSale = !saleOnly || item.dataset.sale === 'true';
      const matchesSearch = !search || item.dataset.name.toLowerCase().includes(search);
      return matchesType && matchesSale && matchesSearch;
    });
    const totalPages = Math.max(1, Math.ceil(matches.length / pageSize));
    currentShopPage = Math.min(currentShopPage, totalPages);
    const start = (currentShopPage - 1) * pageSize;
    shopItems.forEach(item => item.classList.add('d-none'));
    matches.slice(start, start + pageSize).forEach(item => item.classList.remove('d-none'));
    if (shopCount) shopCount.textContent = matches.length;
    if (pagination) {
      pagination.innerHTML = Array.from({ length: totalPages }, (_, index) => `<button type="button" class="${index + 1 === currentShopPage ? 'active' : ''}" data-page="${index + 1}" aria-label="Page ${index + 1}" ${index + 1 === currentShopPage ? 'aria-current="page"' : ''}>${index + 1}</button>`).join('');
      pagination.hidden = totalPages <= 1;
      pagination.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => {
        currentShopPage = Number(button.dataset.page);
        applyFilters();
        document.querySelector('.shop-toolbar')?.scrollIntoView({ behavior:'smooth', block:'start' });
      }));
    }
  };
  filterInputs.forEach(input => input.addEventListener('change', () => applyFilters(true)));
  document.querySelector('[data-shop-search]')?.addEventListener('input', () => applyFilters(true));
  document.querySelector('[data-shop-sort]')?.addEventListener('change', event => {
    const mode = event.target.selectedIndex;
    const sorted = [...shopItems].sort((a, b) => {
      if (mode === 1) return Number(a.dataset.price) - Number(b.dataset.price);
      if (mode === 2) return Number(b.dataset.price) - Number(a.dataset.price);
      if (mode === 3) return Number(b.dataset.originalOrder) - Number(a.dataset.originalOrder);
      return Number(a.dataset.originalOrder) - Number(b.dataset.originalOrder);
    });
    sorted.forEach(item => shopGrid.appendChild(item));
    shopItems = document.querySelectorAll('[data-shop-item]');
    applyFilters(true);
  });
  document.querySelector('[data-clear-filters]')?.addEventListener('click', () => {
    filterInputs.forEach(input => { input.checked = false; });
    const search = document.querySelector('[data-shop-search]');
    if (search) search.value = '';
    applyFilters(true);
  });
  if (shopItems.length) {
    const requestedType = new URLSearchParams(location.search).get('type');
    if (requestedType) document.querySelectorAll(`[data-filter="type"][value="${CSS.escape(requestedType)}"]`).forEach(input => { input.checked = true; });
    applyFilters(true);
  }

  // Quote form demo validation. No data is transmitted in the static prototype.
  const quoteForm = document.querySelector('[data-quote-form]');
  if (quoteForm) {
    quoteForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!quoteForm.checkValidity()) {
        event.stopPropagation();
        quoteForm.classList.add('was-validated');
        return;
      }
      quoteForm.classList.remove('was-validated');
      quoteForm.querySelector('.success-message').style.display = 'block';
      quoteForm.querySelector('button[type="submit"]').disabled = true;
      quoteForm.querySelector('button[type="submit"]').textContent = 'Request Received';
      quoteForm.querySelector('.success-message').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    quoteForm.querySelectorAll('input[type="file"]').forEach(input => {
      input.addEventListener('change', () => {
        const label = input.closest('.upload-zone')?.querySelector('[data-file-label]');
        if (label && input.files.length) label.textContent = input.files[0].name;
      });
    });
  }

  // Cart page rendering and correct demo totals.
  const cartItems = document.querySelector('[data-cart-items]');
  if (cartItems) {
    if (!cart.length) {
      cart.push({
        id:'white-shaker-12-21-base-cabinet', slug:'white-shaker-12-21-base-cabinet', name:'White Shaker 12″–21″ Base Cabinet', size:'12″',
        price:227.97, qty:1,
        image:'https://temimacabinets.com/wp-content/uploads/2025/09/cupboards-3-300x300.webp'
      });
      localStorage.setItem('temimaDemoCart', JSON.stringify(cart));
      syncCartBadge();
    }
    const renderCart = () => {
      cartItems.innerHTML = cart.map((item, index) => `
        <article class="cart-row">
          <a class="cart-thumb" href="product.html?product=${encodeURIComponent(item.slug || item.id)}"><img src="${item.image}" alt="${item.name}" width="180" height="180"></a>
          <div>
            <div class="eyebrow mb-1">White Shaker Collection</div>
            <h2 class="product-title"><a href="product.html?product=${encodeURIComponent(item.slug || item.id)}">${item.name}</a></h2>
            <div class="product-meta mb-3">Selected size: ${item.size} · RTA cabinet</div>
            <div class="d-flex align-items-center gap-3 flex-wrap">
              <div class="quantity-control" data-cart-qty="${index}">
                <button type="button" aria-label="Decrease quantity">−</button>
                <input aria-label="Quantity" value="${item.qty}" readonly>
                <button type="button" aria-label="Increase quantity">+</button>
              </div>
              <button class="btn btn-link p-0 text-muted small" data-remove="${index}"><i class="bi bi-trash3 me-1"></i> Remove</button>
            </div>
          </div>
          <strong class="cart-row-price">${money(item.price * item.qty)}</strong>
        </article>`).join('');

      const subtotal = cart.reduce((total, item) => total + item.price * item.qty, 0);
      const shipping = subtotal >= 1999 ? 0 : 149;
      const tax = subtotal * 0.0825;
      const total = subtotal + shipping + tax;
      document.querySelector('[data-subtotal]').textContent = money(subtotal);
      document.querySelector('[data-shipping]').textContent = shipping ? money(shipping) : 'Free';
      document.querySelector('[data-tax]').textContent = money(tax);
      document.querySelector('[data-total]').textContent = money(total);
      const progress = document.querySelector('.shipping-progress span');
      const progressText = document.querySelector('[data-shipping-message]');
      if (progress) progress.style.width = `${Math.min(100, subtotal / 1999 * 100)}%`;
      if (progressText) progressText.textContent = subtotal >= 1999 ? 'You unlocked free shipping.' : `Add ${money(1999 - subtotal)} more for free shipping.`;

      cartItems.querySelectorAll('[data-cart-qty]').forEach(control => {
        const index = Number(control.dataset.cartQty);
        const buttons = control.querySelectorAll('button');
        buttons[0].addEventListener('click', () => { cart[index].qty = Math.max(1, cart[index].qty - 1); saveAndRender(); });
        buttons[1].addEventListener('click', () => { cart[index].qty += 1; saveAndRender(); });
      });
      cartItems.querySelectorAll('[data-remove]').forEach(button => {
        button.addEventListener('click', () => { cart.splice(Number(button.dataset.remove), 1); saveAndRender(); });
      });
      document.querySelector('[data-empty-cart]').style.display = cart.length ? 'none' : 'block';
      document.querySelector('[data-cart-layout]').style.display = cart.length ? '' : 'none';
    };
    const saveAndRender = () => {
      localStorage.setItem('temimaDemoCart', JSON.stringify(cart));
      syncCartBadge(); renderCart();
    };
    renderCart();
  }

  // Checkout demo: step navigation without sending private/payment data.
  const checkout = document.querySelector('[data-checkout]');
  if (checkout) {
    const sections = [...checkout.querySelectorAll('.checkout-section')];
    const steps = [...checkout.querySelectorAll('.checkout-step')];
    let currentStep = 0;
    const showStep = index => {
      currentStep = index;
      sections.forEach((section, i) => section.classList.toggle('active', i === index));
      steps.forEach((step, i) => step.classList.toggle('active', i <= index));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    checkout.querySelectorAll('[data-next-step]').forEach(button => {
      button.addEventListener('click', () => {
        const active = sections[currentStep];
        const required = [...active.querySelectorAll('[required]')];
        const valid = required.every(field => field.reportValidity());
        if (valid) showStep(Math.min(sections.length - 1, currentStep + 1));
      });
    });
    checkout.querySelectorAll('[data-prev-step]').forEach(button => {
      button.addEventListener('click', () => showStep(Math.max(0, currentStep - 1)));
    });
    checkout.querySelectorAll('.payment-card').forEach(card => {
      card.addEventListener('click', () => {
        checkout.querySelectorAll('.payment-card').forEach(item => item.classList.remove('active'));
        card.classList.add('active');
        card.querySelector('input').checked = true;
      });
    });
    checkout.querySelector('[data-place-order]')?.addEventListener('click', event => {
      event.preventDefault();
      document.querySelector('[data-order-review]').classList.add('d-none');
      document.querySelector('[data-order-success]').classList.remove('d-none');
      localStorage.removeItem('temimaDemoCart');
      document.querySelectorAll('.cart-count').forEach(el => el.textContent = '0');
    });
    showStep(0);
  }
});
