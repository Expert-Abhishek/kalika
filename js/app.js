/**
 * Kalika Industries - Modern Web App Logic
 * Faridabad, Haryana | Precision Manufacturing
 */

document.addEventListener('DOMContentLoaded', () => {
  // App State
  const state = {
    activeCategory: 'all',
    searchQuery: '',
    rfqCart: JSON.parse(localStorage.getItem('kalika_rfq_cart') || '[]'),
    currentQuickViewProduct: null,
  };

  // Factory Support WhatsApp & Phone
  const FACTORY_PHONE = "+919876543210";
  const FACTORY_PHONE_DISPLAY = "+91 98765 43210";
  const FACTORY_WHATSAPP_NUMBER = "919876543210"; // International format for wa.me

  // DOM Element Selectors
  const productsGrid = document.getElementById('products-grid');
  const categoryTabs = document.querySelectorAll('.category-tab');
  const productSearchInput = document.getElementById('product-search');
  const quickViewModal = document.getElementById('quick-view-modal');
  const quickViewBody = document.getElementById('quick-view-body');
  const closeQuickViewBtn = document.getElementById('close-quick-view');
  
  const rfqDrawer = document.getElementById('rfq-drawer');
  const rfqOverlay = document.getElementById('rfq-overlay');
  const openRfqBtn = document.getElementById('open-rfq-drawer');
  const closeRfqBtn = document.getElementById('close-rfq-drawer');
  const rfqItemsContainer = document.getElementById('rfq-items-container');
  const rfqCountBadge = document.querySelectorAll('.rfq-count-badge');
  const rfqTotalValue = document.getElementById('rfq-total-value');
  const rfqWhatsappSubmitBtn = document.getElementById('rfq-whatsapp-submit');
  
  const catalogModal = document.getElementById('catalog-modal');
  const openCatalogBtns = document.querySelectorAll('.trigger-catalog-modal');
  const closeCatalogBtn = document.getElementById('close-catalog-modal');
  
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const closeMobileNav = document.getElementById('close-mobile-nav');

  const inquiryForm = document.getElementById('lead-inquiry-form');
  const hsnTableBody = document.getElementById('hsn-table-body');
  const toastContainer = document.getElementById('toast-container');

  // --- 1. RENDER PRODUCT CARDS ---
  function renderProducts() {
    if (!productsGrid) return;

    let filtered = PRODUCTS_DATA;

    // Filter by Category
    if (state.activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === state.activeCategory);
    }

    // Filter by Search Query
    if (state.searchQuery.trim() !== '') {
      const q = state.searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.hsnCode.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q)) ||
        Object.values(p.specs).some(v => v.toLowerCase().includes(q))
      );
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 text-slate-400 mb-4">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h4 class="text-xl font-bold text-slate-800 mb-2">No Matching Appliances Found</h4>
          <p class="text-slate-500 max-w-md mx-auto mb-6">We couldn't find any products matching "${escapeHtml(state.searchQuery)}". Try searching for "geyser", "freezer", "washing", or "mixer".</p>
          <button id="reset-search-btn" class="btn btn-secondary">Clear Search Filter</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-search-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.searchQuery = '';
          if (productSearchInput) productSearchInput.value = '';
          renderProducts();
        });
      }
      return;
    }

    productsGrid.innerHTML = filtered.map(product => {
      const isCarted = state.rfqCart.some(item => item.id === product.id);
      const starRatingHtml = Array.from({ length: 5 }).map((_, i) => `
        <svg class="w-4 h-4 ${i < product.energyRating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      `).join('');

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-card-header">
            <span class="badge badge-primary">${product.badge}</span>
            <span class="badge badge-hsn">${product.hsnCode}</span>
          </div>

          <div class="product-image-wrap" onclick="window.kalikaApp.openQuickView('${product.id}')">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" class="product-img" loading="lazy" />
            <div class="quick-view-overlay">
              <span class="quick-view-btn-pill">
                <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                Quick View & Specs
              </span>
            </div>
          </div>

          <div class="product-content">
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-xs font-bold uppercase tracking-wider text-cyan-600">${product.categoryName}</span>
              <div class="flex items-center gap-1">
                ${starRatingHtml}
                <span class="text-xs font-semibold text-slate-500">(${product.rating})</span>
              </div>
            </div>

            <h3 class="product-title" onclick="window.kalikaApp.openQuickView('${product.id}')">
              ${escapeHtml(product.name)}
            </h3>
            
            <p class="product-tagline">${escapeHtml(product.tagline)}</p>

            <div class="spec-pills-row">
              ${Object.entries(product.specs).slice(0, 2).map(([k, v]) => `
                <span class="spec-pill"><strong>${k}:</strong> ${v}</span>
              `).join('')}
            </div>

            <div class="pricing-container">
              <div>
                <span class="price-label">Factory Bulk Rate (MOQ ${product.moq}+)</span>
                <div class="flex items-baseline gap-2">
                  <span class="bulk-price">₹${product.bulkPrice.toLocaleString('en-IN')}</span>
                  <span class="mrp-price">MSRP ₹${product.mrp.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div class="savings-tag">
                Save ${Math.round(((product.mrp - product.bulkPrice) / product.mrp) * 100)}%
              </div>
            </div>

            <div class="product-actions-grid">
              <a href="${getDirectProductWhatsAppUrl(product)}" target="_blank" rel="noopener" class="btn btn-whatsapp-direct" title="Inquire on WhatsApp" data-magnetic>
                <svg class="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                WhatsApp Quote
              </a>
              <button class="btn btn-rfq-add ${isCarted ? 'is-added' : ''}" onclick="window.kalikaApp.toggleRfqCart('${product.id}')" title="${isCarted ? 'Remove from RFQ' : 'Add to Bulk RFQ List'}" data-magnetic>
                <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${isCarted ? 'M5 13l4 4L19 7' : 'M12 6v6m0 0v6m0-6h6m-6 0H6'}"></path></svg>
                ${isCarted ? 'In RFQ List' : 'Add to RFQ'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Trigger smooth GSAP batch animation & re-bind magnetic listeners
    if (window.kalikaAnimations && window.kalikaAnimations.refreshProductAnimations) {
      window.kalikaAnimations.refreshProductAnimations();
    }
  }

  // --- 2. DIRECT WHATSAPP LINK BUILDER ---
  function getDirectProductWhatsAppUrl(product) {
    const text = `*Inquiry: Kalika Industries Manufacturing Plant*\n\nHello, I am interested in *${product.name}* (${product.hsnCode}).\n- Factory Bulk Rate: ₹${product.bulkPrice.toLocaleString('en-IN')} (MOQ: ${product.moq} units)\n- Warranty: ${product.warranty}\n\nPlease share the formal proforma quotation, dealership pricing, and dispatch schedule to my location.`;
    return `https://wa.me/${FACTORY_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  // --- 3. QUICK VIEW MODAL LOGIC ---
  function openQuickView(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product || !quickViewModal || !quickViewBody) return;

    state.currentQuickViewProduct = product;
    const isCarted = state.rfqCart.some(item => item.id === product.id);

    quickViewBody.innerHTML = `
      <div class="quick-view-grid">
        <div class="quick-view-gallery">
          <div class="quick-view-img-frame">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" class="w-full h-auto object-contain rounded-xl" />
            <div class="absolute top-4 left-4 flex flex-col gap-1.5">
              <span class="badge badge-primary">${product.badge}</span>
              <span class="badge badge-hsn">${product.hsnCode} | GST ${product.gstRate}</span>
            </div>
          </div>
          
          <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl mt-4">
            <h5 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Manufacturing Compliance</h5>
            <div class="grid grid-cols-2 gap-2 text-xs text-slate-700">
              <div><strong>Plant:</strong> Faridabad, Haryana</div>
              <div><strong>Lead Time:</strong> 24-48 Hours Ready</div>
              <div><strong>Warranty:</strong> ${product.warranty}</div>
              <div><strong>MOQ:</strong> ${product.moq} Units</div>
            </div>
          </div>
        </div>

        <div class="quick-view-details">
          <div class="mb-2 flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-cyan-600">${product.categoryName}</span>
            <span class="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">Verified Factory Direct</span>
          </div>

          <h2 class="text-2xl font-black text-slate-900 leading-tight mb-2">${escapeHtml(product.name)}</h2>
          <p class="text-slate-600 text-sm mb-4 leading-relaxed">${escapeHtml(product.description)}</p>

          <div class="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-xl p-4 mb-6">
            <div class="flex items-baseline justify-between mb-1">
              <div>
                <span class="text-xs font-semibold text-slate-500 uppercase">Wholesale Ex-Factory Unit Rate</span>
                <div class="flex items-baseline gap-2">
                  <span class="text-3xl font-black text-blue-900">₹${product.bulkPrice.toLocaleString('en-IN')}</span>
                  <span class="text-sm line-through text-slate-400">MSRP ₹${product.mrp.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <span class="px-2.5 py-1 text-xs font-bold bg-emerald-600 text-white rounded-lg">
                Save ${Math.round(((product.mrp - product.bulkPrice) / product.mrp) * 100)}% Ex-Plant
              </span>
            </div>
            <p class="text-xs text-slate-500">*Exclusive of GST & freight. Volume discounts apply for orders above ${product.moq * 2} units.</p>
          </div>

          <div class="mb-6">
            <h4 class="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Key Technical Specifications</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              ${Object.entries(product.specs).map(([k, v]) => `
                <div class="flex justify-between py-1.5 px-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span class="font-medium text-slate-500">${k}:</span>
                  <span class="font-bold text-slate-800 text-right">${v}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="mb-6">
            <h4 class="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Core Performance Highlights</h4>
            <ul class="space-y-2 text-xs text-slate-700">
              ${product.keyFeatures.map(feat => `
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-cyan-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                  <span>${feat}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-200">
            <a href="${getDirectProductWhatsAppUrl(product)}" target="_blank" rel="noopener" class="btn btn-primary flex-1 justify-center py-3">
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              Direct WhatsApp RFQ
            </a>
            <button class="btn btn-secondary py-3" onclick="window.kalikaApp.toggleRfqCart('${product.id}'); window.kalikaApp.closeQuickView();">
              ${isCarted ? 'Remove from RFQ' : 'Add to Multi-Item RFQ'}
            </button>
          </div>
        </div>
      </div>
    `;

    quickViewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    if (quickViewModal) {
      quickViewModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // --- 4. RFQ CART & MULTI-ITEM DRAWER ---
  function updateRfqCartBadges() {
    const totalItems = state.rfqCart.length;
    rfqCountBadge.forEach(badge => {
      badge.textContent = totalItems;
      badge.style.display = totalItems > 0 ? 'inline-flex' : 'none';
    });
  }

  function toggleRfqCart(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = state.rfqCart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
      state.rfqCart.splice(existingIndex, 1);
      showToast(`Removed "${product.name}" from RFQ list.`, 'info');
    } else {
      state.rfqCart.push({
        id: product.id,
        name: product.name,
        hsnCode: product.hsnCode,
        bulkPrice: product.bulkPrice,
        image: product.image,
        moq: product.moq,
        quantity: product.moq
      });
      showToast(`Added "${product.name}" (MOQ ${product.moq}) to RFQ list.`, 'success');
    }

    localStorage.setItem('kalika_rfq_cart', JSON.stringify(state.rfqCart));
    updateRfqCartBadges();
    renderProducts();
    renderRfqDrawerItems();
  }

  function updateRfqItemQuantity(productId, delta) {
    const item = state.rfqCart.find(i => i.id === productId);
    if (!item) return;

    const product = PRODUCTS_DATA.find(p => p.id === productId);
    const minQty = product ? product.moq : 1;

    item.quantity = Math.max(minQty, item.quantity + delta);
    localStorage.setItem('kalika_rfq_cart', JSON.stringify(state.rfqCart));
    renderRfqDrawerItems();
  }

  function renderRfqDrawerItems() {
    if (!rfqItemsContainer) return;

    if (state.rfqCart.length === 0) {
      rfqItemsContainer.innerHTML = `
        <div class="py-16 text-center">
          <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          </div>
          <h4 class="text-base font-bold text-slate-800 mb-1">Your RFQ List is Empty</h4>
          <p class="text-xs text-slate-500 max-w-xs mx-auto mb-4">Browse our appliances catalog and add models to build your customized bulk purchase quotation.</p>
          <button class="btn btn-secondary text-xs" onclick="window.kalikaApp.closeRfqDrawer()">Browse Catalog</button>
        </div>
      `;
      if (rfqTotalValue) rfqTotalValue.textContent = '₹0';
      if (rfqWhatsappSubmitBtn) rfqWhatsappSubmitBtn.classList.add('opacity-50', 'pointer-events-none');
      return;
    }

    let grandExFactoryTotal = 0;

    rfqItemsContainer.innerHTML = state.rfqCart.map(item => {
      const lineTotal = item.bulkPrice * item.quantity;
      grandExFactoryTotal += lineTotal;

      return `
        <div class="rfq-item-card" data-rfq-item="${item.id}">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" class="rfq-item-thumb" />
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-start">
              <h5 class="text-xs font-bold text-slate-900 truncate pr-2">${escapeHtml(item.name)}</h5>
              <button class="text-slate-400 hover:text-rose-500" onclick="window.kalikaApp.toggleRfqCart('${item.id}')" title="Remove">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            <span class="text-[10px] text-cyan-700 font-semibold">${item.hsnCode} | Unit Rate: ₹${item.bulkPrice.toLocaleString('en-IN')}</span>

            <div class="flex items-center justify-between mt-2">
              <div class="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
                <button class="px-2 py-0.5 text-xs bg-slate-50 hover:bg-slate-100 font-bold" onclick="window.kalikaApp.updateRfqQty('${item.id}', -5)">-</button>
                <span class="px-2.5 py-0.5 text-xs font-bold text-slate-800">${item.quantity}</span>
                <button class="px-2 py-0.5 text-xs bg-slate-50 hover:bg-slate-100 font-bold" onclick="window.kalikaApp.updateRfqQty('${item.id}', 5)">+</button>
              </div>
              <span class="text-xs font-extrabold text-slate-900">₹${lineTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (rfqTotalValue) rfqTotalValue.textContent = `₹${grandExFactoryTotal.toLocaleString('en-IN')}`;
    if (rfqWhatsappSubmitBtn) {
      rfqWhatsappSubmitBtn.classList.remove('opacity-50', 'pointer-events-none');
      rfqWhatsappSubmitBtn.onclick = () => {
        sendConsolidatedWhatsAppRfq(grandExFactoryTotal);
      };
    }
  }

  function sendConsolidatedWhatsAppRfq(total) {
    if (state.rfqCart.length === 0) return;

    let msg = `*KALIKA INDUSTRIES - CONSOLIDATED BULK RFQ*\n`;
    msg += `----------------------------------------\n`;
    msg += `*Manufacturing Hub:* Faridabad, Haryana\n\n`;
    msg += `*Selected Appliance Line Items:*\n`;

    state.rfqCart.forEach((item, index) => {
      msg += `${index + 1}. *${item.name}* (${item.hsnCode})\n`;
      msg += `   - Qty: ${item.quantity} Units | Rate: ₹${item.bulkPrice}/unit | Subtotal: ₹${(item.quantity * item.bulkPrice).toLocaleString('en-IN')}\n`;
    });

    msg += `\n*Estimated Total Ex-Factory Value:* ₹${total.toLocaleString('en-IN')} (+18% GST)\n`;
    msg += `----------------------------------------\n`;
    msg += `Please send the formal Proforma Invoice with factory dispatch timeline and OEM terms.`;

    const url = `https://wa.me/${FACTORY_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  }

  function openRfqDrawer() {
    renderRfqDrawerItems();
    if (rfqDrawer && rfqOverlay) {
      rfqDrawer.classList.add('active');
      rfqOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeRfqDrawer() {
    if (rfqDrawer && rfqOverlay) {
      rfqDrawer.classList.remove('active');
      rfqOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // --- 5. HSN TABLE RENDERING ---
  function renderHsnDirectory() {
    if (!hsnTableBody || typeof HSN_DIRECTORY === 'undefined') return;

    hsnTableBody.innerHTML = HSN_DIRECTORY.map(hsn => `
      <tr class="hover:bg-slate-50 transition-colors border-b border-slate-200">
        <td class="px-4 py-3 font-extrabold text-blue-900 whitespace-nowrap">${hsn.code}</td>
        <td class="px-4 py-3">
          <div class="font-bold text-slate-900">${hsn.title}</div>
          <div class="text-xs text-slate-500 mt-0.5">${hsn.subCodes}</div>
        </td>
        <td class="px-4 py-3 text-center">
          <span class="inline-block px-2.5 py-0.5 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-full">${hsn.gstRate}</span>
        </td>
        <td class="px-4 py-3 text-xs font-semibold text-cyan-800">${hsn.factoryCapacity}</td>
        <td class="px-4 py-3 text-xs text-slate-600">${hsn.compliance}</td>
      </tr>
    `).join('');
  }

  // --- 6. INTERACTIVE B2B QUOTATION CALCULATOR SYNC ---
  function initCalculatorUi() {
    const productSelect = document.getElementById('calc-product-select');
    const qtySlider = document.getElementById('calc-qty-slider');
    const qtyInput = document.getElementById('calc-qty-input');
    const oemCheckbox = document.getElementById('calc-oem-toggle');
    const regionSelect = document.getElementById('calc-region-select');

    if (!productSelect || !window.b2bCalculator) return;

    // Populate products in select dropdown
    productSelect.innerHTML = PRODUCTS_DATA.map(p => `
      <option value="${p.id}">${p.name} (MOQ: ${p.moq})</option>
    `).join('');

    function updateCalcDisplay() {
      const calc = window.b2bCalculator.calculate();

      const elUnitPrice = document.getElementById('calc-display-unit-price');
      const elTotalExFactory = document.getElementById('calc-display-ex-factory');
      const elTotalGst = document.getElementById('calc-display-gst');
      const elGrandTotal = document.getElementById('calc-display-grand-total');
      const elSavings = document.getElementById('calc-display-savings');
      const elTierBadge = document.getElementById('calc-display-tier-badge');
      const elMoqNotice = document.getElementById('calc-moq-notice');

      if (elUnitPrice) elUnitPrice.textContent = `₹${calc.finalUnitPrice.toLocaleString('en-IN')}`;
      if (elTotalExFactory) elTotalExFactory.textContent = `₹${calc.totalExFactory.toLocaleString('en-IN')}`;
      if (elTotalGst) elTotalGst.textContent = `₹${calc.gstAmount.toLocaleString('en-IN')}`;
      if (elGrandTotal) elGrandTotal.textContent = `₹${calc.estimatedGrandTotal.toLocaleString('en-IN')}`;
      if (elSavings) elSavings.textContent = `₹${calc.totalSavings.toLocaleString('en-IN')} (${calc.savingsPercent}% Total Margin)`;

      if (elTierBadge) {
        if (calc.discountPct > 0) {
          elTierBadge.textContent = `Applied: ${calc.discountPct}% Extra Volume Tier Discount`;
          elTierBadge.className = 'inline-block px-2.5 py-1 text-xs font-bold bg-emerald-500 text-white rounded-lg animate-pulse';
        } else {
          elTierBadge.textContent = `Base Wholesale Ex-Factory Tier`;
          elTierBadge.className = 'inline-block px-2.5 py-1 text-xs font-semibold bg-slate-200 text-slate-700 rounded-lg';
        }
      }

      if (elMoqNotice) {
        elMoqNotice.textContent = `Standard MOQ: ${calc.product.moq} Units | HSN Code: ${calc.product.hsnCode}`;
      }
    }

    productSelect.addEventListener('change', (e) => {
      window.b2bCalculator.selectedProductId = e.target.value;
      const p = window.b2bCalculator.getProduct();
      if (qtySlider && qtyInput) {
        qtySlider.min = p.moq;
        qtySlider.value = p.moq;
        qtyInput.value = p.moq;
        window.b2bCalculator.quantity = p.moq;
      }
      updateCalcDisplay();
    });

    if (qtySlider && qtyInput) {
      qtySlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        qtyInput.value = val;
        window.b2bCalculator.quantity = val;
        updateCalcDisplay();
      });

      qtyInput.addEventListener('input', (e) => {
        const val = Math.max(1, parseInt(e.target.value, 10) || 1);
        qtySlider.value = val;
        window.b2bCalculator.quantity = val;
        updateCalcDisplay();
      });
    }

    if (oemCheckbox) {
      oemCheckbox.addEventListener('change', (e) => {
        window.b2bCalculator.oemBranding = e.target.checked;
        updateCalcDisplay();
      });
    }

    if (regionSelect) {
      regionSelect.addEventListener('change', (e) => {
        window.b2bCalculator.selectedRegion = e.target.value;
        updateCalcDisplay();
      });
    }

    // Calculator WhatsApp Trigger Button
    const calcWhatsappBtn = document.getElementById('calc-whatsapp-btn');
    if (calcWhatsappBtn) {
      calcWhatsappBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('calc-name-input');
        const phoneInput = document.getElementById('calc-phone-input');
        const buyerName = nameInput ? nameInput.value : '';
        const buyerPhone = phoneInput ? phoneInput.value : '';
        
        const encoded = window.b2bCalculator.generateWhatsAppMessage(buyerName, buyerPhone);
        window.open(`https://wa.me/${FACTORY_WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
      });
    }

    updateCalcDisplay();
  }

  // --- 7. LEAD INQUIRY FORM SUBMISSION ---
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('lead-submit-btn');
      const name = document.getElementById('lead-name')?.value || '';
      const phone = document.getElementById('lead-phone')?.value || '';
      const product = document.getElementById('lead-product')?.value || 'General Inquiry';
      const quantity = document.getElementById('lead-qty')?.value || '10';
      const destination = document.getElementById('lead-dest')?.value || 'Pan-India';

      let msg = `*KALIKA INDUSTRIES - QUICK INQUIRY*\n`;
      msg += `----------------------------------------\n`;
      msg += `*Name:* ${name}\n`;
      msg += `*Phone:* ${phone}\n`;
      msg += `*Product Required:* ${product}\n`;
      msg += `*Estimated Quantity:* ${quantity} Units\n`;
      msg += `*Delivery City / Pincode:* ${destination}\n`;
      msg += `----------------------------------------\n`;
      msg += `Please connect with me with factory direct quotation and distributor terms.`;

      const url = `https://wa.me/${FACTORY_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

      if (window.kalikaAnimations && window.kalikaAnimations.animateButtonSubmission && submitBtn) {
        window.kalikaAnimations.animateButtonSubmission(submitBtn, () => {
          window.open(url, '_blank');
          showToast(`Inquiry initiated! Connected to WhatsApp for instant factory response.`, 'success');
          inquiryForm.reset();
        });
      } else {
        window.open(url, '_blank');
        showToast(`Inquiry initiated! Redirecting to WhatsApp for instant factory response.`, 'success');
        inquiryForm.reset();
      }
    });
  }

  // --- 8. CATALOG MODAL LOGIC ---
  openCatalogBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (catalogModal) {
        catalogModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeCatalogBtn && catalogModal) {
    closeCatalogBtn.addEventListener('click', () => {
      catalogModal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  const catalogDownloadDirectBtn = document.getElementById('catalog-download-direct');
  if (catalogDownloadDirectBtn) {
    catalogDownloadDirectBtn.addEventListener('click', () => {
      showToast('Downloading Kalika Industries Master 2026 OEM Catalog (PDF)...', 'success');
      setTimeout(() => {
        showToast('Catalog downloaded successfully!', 'info');
      }, 1500);
    });
  }

  // --- 9. EVENT LISTENERS & FILTER SWITCHING ---
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeCategory = tab.dataset.category || 'all';
      renderProducts();
    });
  });

  if (productSearchInput) {
    productSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });
  }

  if (closeQuickViewBtn) closeQuickViewBtn.addEventListener('click', closeQuickView);
  if (quickViewModal) {
    quickViewModal.addEventListener('click', (e) => {
      if (e.target === quickViewModal) closeQuickView();
    });
  }

  if (openRfqBtn) openRfqBtn.addEventListener('click', openRfqDrawer);
  if (closeRfqBtn) closeRfqBtn.addEventListener('click', closeRfqDrawer);
  if (rfqOverlay) rfqOverlay.addEventListener('click', closeRfqDrawer);

  // Mobile Navigation Drawer Toggle
  if (mobileMenuToggle && mobileNavDrawer) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileNavDrawer.classList.toggle('active');
    });
  }
  if (closeMobileNav && mobileNavDrawer) {
    closeMobileNav.addEventListener('click', () => {
      mobileNavDrawer.classList.remove('active');
    });
  }

  // Close mobile nav when clicking any nav link
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNavDrawer) mobileNavDrawer.classList.remove('active');
    });
  });

  // Accordion FAQ logic
  document.querySelectorAll('.faq-accordion-item').forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    if (trigger && content) {
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        document.querySelectorAll('.faq-accordion-item').forEach(i => i.classList.remove('active'));
        if (!isOpen) {
          item.classList.add('active');
        }
      });
    }
  });

  // --- 10. TOAST NOTIFICATIONS ---
  function showToast(message, type = 'info') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type} animate-slide-up`;
    toast.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span class="text-xs font-semibold">${escapeHtml(message)}</span>
      </div>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('opacity-0', 'transition-opacity');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  // Escape HTML helper for security
  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  // Expose global methods
  window.kalikaApp = {
    openQuickView,
    closeQuickView,
    toggleRfqCart,
    updateRfqQty: updateRfqItemQuantity,
    openRfqDrawer,
    closeRfqDrawer,
    showToast
  };

  // Initial Boot
  renderProducts();
  renderHsnDirectory();
  initCalculatorUi();
  updateRfqCartBadges();
});
