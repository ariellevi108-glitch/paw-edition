/* ============================================================
   PAW ÉDITION — Interactive Live Studio & Global Checkout (EN)
   ============================================================ */

(function () {
  const CFG = window.PAW_STORE_CONFIG;

  const state = {
    style: 'magazine',      // 'magazine' | 'royal' | 'minimal'
    frame: 'oak',           // 'oak' | 'black' | 'brass'
    petName: 'LUNA',
    petSubtitle: 'MOST SPOILED IN TOWN',
    selectedProductId: 'framed',
    selectedUpsells: new Set(),
    uploadedImage: null,
    hoodieBaseImg: null,
    uploadedFile: null,
    demoKey: 'golden',
    isCustomUpload: false
  };

  const DEMO_ASSETS = {
    golden: {
      src: './assets/hero-magazine-frame.jpg',
      crop: { x: 0.428, y: 0.315, w: 0.144, h: 0.215 },
      name: 'LUNA',
      sub: 'MOST SPOILED IN TOWN'
    },
    cat: {
      src: './assets/style-royal-cat.jpg',
      crop: { x: 0.33, y: 0.29, w: 0.36, h: 0.43 },
      name: 'OLIVER',
      sub: 'HIS ROYAL MAJESTY'
    },
    frenchie: {
      src: './assets/product-hoodie.jpg',
      crop: { x: 0.39, y: 0.40, w: 0.22, h: 0.22 },
      name: 'MAX',
      sub: 'DECEMBER COVER ICON'
    }
  };

  const FRAME_LABELS = {
    oak: 'Natural Oak',
    black: 'Matte Black',
    brass: 'Brushed Brass'
  };

  // DOM Elements
  const canvas = document.getElementById('petPreviewCanvas');
  const ctx = canvas.getContext('2d');
  const petPhotoInput = document.getElementById('petPhotoInput');
  const uploadDropzone = document.getElementById('uploadDropzone');
  const petNameInput = document.getElementById('petNameInput');
  const petSubtitleInput = document.getElementById('petSubtitleInput');
  const pricingGrid = document.getElementById('pricingGrid');
  const checkoutModal = document.getElementById('checkoutModal');
  const modalProductSelect = document.getElementById('modalProductSelect');
  const modalFrameSelect = document.getElementById('modalFrameSelect');
  const modalSizeSelect = document.getElementById('modalSizeSelect');
  const upsellList = document.getElementById('upsellList');

  function getProductById(id) {
    return CFG.products.find((p) => p.id === id) || CFG.products[0];
  }

  function getStyleLabel(styleKey) {
    if (styleKey === 'magazine') return 'Magazine Cover';
    if (styleKey === 'royal') return 'Royal Oil';
    return 'Nordic Gallery';
  }

  // ---------- Canvas Live Rendering ----------
  function loadImageFromSrc(src, isCustom = false) {
    const img = new Image();
    img.onload = () => {
      state.uploadedImage = img;
      state.isCustomUpload = isCustom;
      renderCanvas();
    };
    img.onerror = () => {
      state.uploadedImage = null;
      renderCanvas();
    };
    img.src = src;
  }

  function drawCoverImage(img, x, y, w, h) {
    let baseX = 0, baseY = 0, baseW = img.width, baseH = img.height;
    if (!state.isCustomUpload && DEMO_ASSETS[state.demoKey] && DEMO_ASSETS[state.demoKey].crop) {
      const c = DEMO_ASSETS[state.demoKey].crop;
      baseX = img.width * c.x;
      baseY = img.height * c.y;
      baseW = img.width * c.w;
      baseH = img.height * c.h;
    }

    const imgRatio = baseW / baseH;
    const boxRatio = w / h;
    let sx = baseX, sy = baseY, sw = baseW, sh = baseH;
    if (imgRatio > boxRatio) {
      sw = baseH * boxRatio;
      sx = baseX + (baseW - sw) / 2;
    } else {
      sh = baseW / boxRatio;
      sy = baseY + (baseH - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function renderCanvas() {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const petName = (state.petName || 'LUNA').trim().toUpperCase();
    const subtitle = (state.petSubtitle || '').trim();

    // HOODIE LIVE MOCKUP MODE — Seamless DTG Fabric-Absorbed Print (Zero Sticker Halo)
    if (state.selectedProductId === 'hoodie') {
      if (state.hoodieBaseImg) {
        ctx.drawImage(state.hoodieBaseImg, 0, 0, W, H);
      } else {
        ctx.fillStyle = '#ECE7DF';
        ctx.fillRect(0, 0, W, H);
      }

      // Exact inner area INSIDE the hoodie's real photographed black print border (keeps real fabric & real border intact!)
      const px = 339;
      const py = 472;
      const pw = 222;
      const ph = 281;

      const isNativeFrenchie = !state.isCustomUpload && state.demoKey === 'frenchie' && state.style === 'minimal';

      if (!isNativeFrenchie) {
        // 1. Cleanly mask ONLY strictly inside the photographed print frame (ZERO outer halo on the cotton!)
        ctx.save();
        ctx.beginPath();
        ctx.rect(px + 2, py + 2, pw - 4, ph - 4);
        ctx.clip();

        // Match exact sunlit fleece base color inside the frame
        const fleeceGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
        fleeceGrad.addColorStop(0, '#EEE7D9');
        fleeceGrad.addColorStop(0.55, '#EAE2D2');
        fleeceGrad.addColorStop(1, '#E2D8C6');
        ctx.fillStyle = fleeceGrad;
        ctx.fillRect(px + 2, py + 2, pw - 4, ph - 4);

        // 2. Multiply-blend the pet portrait directly INTO the cotton fleece like real matte DTG ink
        ctx.globalCompositeOperation = 'multiply';
        ctx.globalAlpha = 0.87;

        if (state.uploadedImage) {
          if (state.style === 'minimal') {
            ctx.filter = 'grayscale(1) contrast(1.08) brightness(1.08)';
          } else if (state.style === 'royal') {
            ctx.filter = 'contrast(1.04) saturate(0.75) sepia(0.24) brightness(1.04)';
          } else {
            ctx.filter = 'contrast(1.03) saturate(0.76) brightness(1.07)';
          }
          drawCoverImage(state.uploadedImage, px + 2, py + 2, pw - 4, ph - 4);
          ctx.filter = 'none';
        }

        if (state.style === 'magazine') {
          ctx.globalCompositeOperation = 'multiply';
          ctx.globalAlpha = 0.9;
          ctx.fillStyle = '#181715';
          ctx.textAlign = 'center';
          ctx.font = '700 24px "Playfair Display", Georgia, serif';
          ctx.fillText('PAW ÉDITION', px + pw / 2, py + 31);
        }

        // 3. Natural diagonal hoodie sunlight + fleece fold shadow strictly inside the print area
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        const foldShadow = ctx.createLinearGradient(px, py, px + pw, py + ph);
        foldShadow.addColorStop(0, 'rgba(255, 251, 242, 0.14)');
        foldShadow.addColorStop(0.5, 'rgba(0, 0, 0, 0.01)');
        foldShadow.addColorStop(0.85, 'rgba(42, 34, 24, 0.11)');
        foldShadow.addColorStop(1, 'rgba(42, 34, 24, 0.06)');
        ctx.fillStyle = foldShadow;
        ctx.fillRect(px + 2, py + 2, pw - 4, ph - 4);
        ctx.restore();
      }

      // 4. Seamlessly replace ONLY the tiny caption line using REAL cotton fleece texture sampled from the hoodie right below it!
      if (petName && state.hoodieBaseImg) {
        ctx.save();
        const capY = py + ph + 7;
        const srcScaleX = state.hoodieBaseImg.width / W;
        const srcScaleY = state.hoodieBaseImg.height / H;
        ctx.drawImage(
          state.hoodieBaseImg,
          (px + 20) * srcScaleX,
          (capY + 26) * srcScaleY,
          (pw - 40) * srcScaleX,
          24 * srcScaleY,
          px + 20,
          capY,
          pw - 40,
          24
        );

        ctx.globalCompositeOperation = 'multiply';
        ctx.fillStyle = 'rgba(28, 27, 25, 0.84)';
        ctx.textAlign = 'center';
        ctx.font = '600 12.5px "Playfair Display", Georgia, serif';
        ctx.fillText(`PAW ÉDITION — ${petName}`, px + pw / 2, capY + 16);
        ctx.restore();
      }

      ctx.save();
      ctx.fillStyle = 'rgba(18,18,17,0.42)';
      ctx.font = '600 14px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PAW ÉDITION • 350 GSM BOXY HOODIE PREVIEW', W / 2, H - 18);
      ctx.restore();
      return;
    }

    const frameStyles = {
      oak:   { outer: '#C69F6E', inner: '#9E784B', highlight: '#DFC096' },
      black: { outer: '#181817', inner: '#0C0C0B', highlight: '#343432' },
      brass: { outer: '#B78E4E', inner: '#8C6931', highlight: '#E0C287' }
    };
    const fCol = frameStyles[state.frame] || frameStyles.oak;

    // 1. Outer Frame (Gallery Canvas uses slim wrap edge, Framed uses full wood/metal border)
    const isCanvas = state.selectedProductId === 'canvas';
    const frameThick = isCanvas ? 16 : 46;
    ctx.fillStyle = isCanvas ? '#24221F' : fCol.outer;
    ctx.fillRect(0, 0, W, H);

    if (!isCanvas) {
      ctx.strokeStyle = fCol.highlight;
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, W - 6, H - 6);

      ctx.strokeStyle = fCol.inner;
      ctx.lineWidth = 8;
      ctx.strokeRect(frameThick - 4, frameThick - 4, W - (frameThick - 4) * 2, H - (frameThick - 4) * 2);
    }

    // 2. Paper Mat Interior
    const ix = frameThick;
    const iy = frameThick;
    const iw = W - frameThick * 2;
    const ih = H - frameThick * 2;

    ctx.fillStyle = '#FAF7F1';
    ctx.fillRect(ix, iy, iw, ih);

    if (state.style === 'magazine') {
      const pad = 26;
      const artX = ix + pad;
      const artY = iy + pad;
      const artW = iw - pad * 2;
      const artH = ih - pad * 2;

      ctx.save();
      ctx.beginPath();
      ctx.rect(artX, artY, artW, artH);
      ctx.clip();

      if (state.uploadedImage) {
        drawCoverImage(state.uploadedImage, artX, artY, artW, artH);
      } else {
        ctx.fillStyle = '#E6DDD0';
        ctx.fillRect(artX, artY, artW, artH);
      }

      const topGrad = ctx.createLinearGradient(0, artY, 0, artY + 260);
      topGrad.addColorStop(0, 'rgba(18,18,17,0.58)');
      topGrad.addColorStop(1, 'rgba(18,18,17,0)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(artX, artY, artW, 260);

      const botGrad = ctx.createLinearGradient(0, artY + artH - 320, 0, artY + artH);
      botGrad.addColorStop(0, 'rgba(18,18,17,0)');
      botGrad.addColorStop(1, 'rgba(18,18,17,0.72)');
      ctx.fillStyle = botGrad;
      ctx.fillRect(artX, artY + artH - 320, artW, 320);

      ctx.fillStyle = '#FAF8F4';
      ctx.textAlign = 'center';
      ctx.font = '700 94px "Playfair Display", Georgia, serif';
      ctx.fillText('PAW ÉDITION', W / 2, artY + 114);

      ctx.font = '600 18px "Inter", sans-serif';
      ctx.fillStyle = 'rgba(250,248,244,0.88)';
      ctx.fillText('ISSUE 01  •  DECEMBER 2026  •  COLLECTOR’S PRINT', W / 2, artY + 148);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#E8C991';
      ctx.font = '700 20px "Inter", sans-serif';
      ctx.fillText('EXCLUSIVE FEATURE', artX + 28, artY + artH - 210);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 72px "Playfair Display", Georgia, serif';
      ctx.fillText(petName, artX + 28, artY + artH - 125);

      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = '500 26px "Inter", sans-serif';
      ctx.fillText(subtitle, artX + 28, artY + artH - 76);

      // Faux Barcode
      const bx = artX + artW - 128;
      const by = artY + artH - 96;
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.fillRect(bx, by, 102, 68);
      ctx.fillStyle = '#111111';
      const bars = [3, 2, 5, 2, 4, 1, 3, 2, 5, 3, 2, 4, 2, 3, 1, 4, 2, 3];
      let curX = bx + 10;
      bars.forEach((bw, idx) => {
        if (idx % 2 === 0) ctx.fillRect(curX, by + 8, bw, 42);
        curX += bw + 2.6;
      });
      ctx.font = '600 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('2026-PAW-01', bx + 51, by + 62);

      ctx.restore();
    } else if (state.style === 'royal') {
      ctx.fillStyle = '#1D1A17';
      ctx.fillRect(ix, iy, iw, ih);

      const matX = ix + 54;
      const matY = iy + 54;
      const matW = iw - 108;
      const matH = ih - 190;

      ctx.save();
      ctx.beginPath();
      ctx.rect(matX, matY, matW, matH);
      ctx.clip();

      if (state.uploadedImage) {
        ctx.filter = 'contrast(1.08) saturate(1.12) sepia(0.22)';
        drawCoverImage(state.uploadedImage, matX, matY, matW, matH);
        ctx.filter = 'none';
      }

      const vig = ctx.createRadialGradient(W / 2, matY + matH / 2, matW * 0.25, W / 2, matY + matH / 2, matW * 0.78);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(18,12,6,0.58)');
      ctx.fillStyle = vig;
      ctx.fillRect(matX, matY, matW, matH);
      ctx.restore();

      ctx.strokeStyle = '#C9A35E';
      ctx.lineWidth = 4;
      ctx.strokeRect(matX, matY, matW, matH);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(matX + 10, matY + 10, matW - 20, matH - 20);

      const px = W / 2 - 190;
      const py = matY + matH + 34;
      const pw = 380;
      const ph = 80;
      const brassGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
      brassGrad.addColorStop(0, '#B48B49');
      brassGrad.addColorStop(0.5, '#E4C687');
      brassGrad.addColorStop(1, '#9E7637');
      ctx.fillStyle = brassGrad;
      ctx.fillRect(px, py, pw, ph);
      ctx.strokeStyle = '#5E441A';
      ctx.lineWidth = 2;
      ctx.strokeRect(px + 4, py + 4, pw - 8, ph - 8);

      ctx.fillStyle = '#1E160A';
      ctx.textAlign = 'center';
      ctx.font = '700 32px "Playfair Display", Georgia, serif';
      ctx.fillText(petName, W / 2, py + 39);
      ctx.font = '600 15px "Inter", sans-serif';
      ctx.fillText(subtitle || 'ROYAL ARCHIVE • EST. 2026', W / 2, py + 64);
    } else {
      ctx.fillStyle = '#FAF8F4';
      ctx.fillRect(ix, iy, iw, ih);

      const artX = ix + 84;
      const artY = iy + 84;
      const artW = iw - 168;
      const artH = ih - 290;

      ctx.save();
      ctx.beginPath();
      ctx.rect(artX, artY, artW, artH);
      ctx.clip();
      if (state.uploadedImage) {
        ctx.filter = 'grayscale(0.25) contrast(1.06)';
        drawCoverImage(state.uploadedImage, artX, artY, artW, artH);
        ctx.filter = 'none';
      }
      ctx.restore();

      ctx.strokeStyle = 'rgba(18,18,17,0.16)';
      ctx.lineWidth = 2;
      ctx.strokeRect(artX, artY, artW, artH);

      ctx.fillStyle = '#121211';
      ctx.textAlign = 'center';
      ctx.font = '700 50px "Playfair Display", Georgia, serif';
      ctx.fillText(petName, W / 2, artY + artH + 78);

      ctx.fillStyle = '#6E695F';
      ctx.font = '500 20px "Inter", sans-serif';
      ctx.fillText(subtitle || 'PAW ÉDITION • GALLERY SERIES NO. 01', W / 2, artY + artH + 118);

      ctx.fillStyle = '#B78E4E';
      ctx.fillRect(W / 2 - 28, artY + artH + 140, 56, 2);
    }

    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.font = '600 15px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PAW ÉDITION • LIVE STUDIO PREVIEW', W / 2, H - 17);
    ctx.restore();
  }

  // ---------- Render Pricing Cards ----------
  function renderPricingGrid() {
    pricingGrid.innerHTML = '';

    CFG.products.forEach((prod) => {
      const isFeatured = prod.id === 'framed';
      const card = document.createElement('article');
      card.className = `product-card${isFeatured ? ' featured' : ''}`;
      card.innerHTML = `
        <span class="product-badge">${prod.badge}</span>
        <div class="product-thumb">
          <img src="${prod.image}" alt="${prod.name}" loading="lazy" />
        </div>
        <div class="product-body">
          <h3 class="product-title">${prod.name}</h3>
          <p class="product-desc">${prod.desc}</p>
          <div class="product-price-row">
            <span class="price-now">$${prod.priceUsd}</span>
            <span class="price-compare">$${prod.compareUsd}</span>
          </div>
          <button type="button" class="btn ${isFeatured ? 'btn-accent' : 'btn-primary'} btn-full open-checkout-btn" data-product="${prod.id}">
            Select This Format
          </button>
        </div>
      `;
      pricingGrid.appendChild(card);
    });

    document.querySelectorAll('.open-checkout-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openCheckoutModal(btn.dataset.product);
      });
    });
  }

  // ---------- Checkout Modal Logic ----------
  function populateModalControls() {
    modalProductSelect.innerHTML = CFG.products
      .map((p) => `<option value="${p.id}" ${p.id === state.selectedProductId ? 'selected' : ''}>${p.name} — $${p.priceUsd}</option>`)
      .join('');

    upsellList.innerHTML = CFG.upsells
      .map((u) => {
        const checked = state.selectedUpsells.has(u.id) ? 'checked' : '';
        return `
          <label class="upsell-option">
            <span class="upsell-left">
              <input type="checkbox" value="${u.id}" ${checked} />
              <span>${u.name}</span>
            </span>
            <span class="upsell-price">+$${u.priceUsd}</span>
          </label>
        `;
      })
      .join('');

    upsellList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.selectedUpsells.add(cb.value);
        else state.selectedUpsells.delete(cb.value);
        updateCheckoutSummary();
      });
    });

    modalFrameSelect.value = FRAME_LABELS[state.frame] || 'Natural Oak';
    updateCheckoutSummary();
  }

  function calculateTotalUsd() {
    const prod = getProductById(state.selectedProductId);
    let total = prod.priceUsd;
    CFG.upsells.forEach((u) => {
      if (state.selectedUpsells.has(u.id)) total += u.priceUsd;
    });
    return total;
  }

  function setProductMode(productId) {
    state.selectedProductId = productId;
    document.querySelectorAll('#productModeSelector .pill-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.productMode === productId);
    });
    const frameGroup = document.getElementById('studioFrameGroup');
    if (frameGroup) {
      frameGroup.style.display = productId === 'framed' ? 'block' : 'none';
    }
    renderCanvas();
  }

  function updateCheckoutSummary() {
    const prod = getProductById(state.selectedProductId);
    const totalUsd = calculateTotalUsd();

    const thumbEl = document.getElementById('summaryProductImg');
    if (thumbEl) {
      thumbEl.src = prod.image;
      thumbEl.alt = prod.name;
    }
    document.getElementById('summaryProductName').textContent = prod.name;
    document.getElementById('summaryBasePrice').textContent = `$${prod.priceUsd}`;
    document.getElementById('summaryMeta').textContent = `Style: ${getStyleLabel(state.style)} • Pet: ${state.petName || 'TBD'}`;
    document.getElementById('modalTotalPrice').textContent = `$${totalUsd}`;

    document.getElementById('frameOptionField').style.display = prod.hasFrameChoice ? 'block' : 'none';
    document.getElementById('hoodieSizeField').style.display = prod.hasSizeChoice ? 'block' : 'none';

    const addrWrap = document.getElementById('shippingAddressWrap');
    const addrInput = document.getElementById('custAddress');
    addrWrap.style.display = prod.needsShipping ? 'block' : 'none';
    addrInput.required = prod.needsShipping;
  }

  function openCheckoutModal(productId) {
    if (productId) {
      setProductMode(productId);
    }
    document.getElementById('checkoutFormView').style.display = 'block';
    document.getElementById('checkoutSuccessView').style.display = 'none';
    populateModalControls();
    checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCheckoutModal() {
    checkoutModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ---------- Event Bindings ----------
  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    state.uploadedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      loadImageFromSrc(e.target.result, true);
      document.querySelectorAll('.demo-chip').forEach((c) => c.classList.remove('active'));
    };
    reader.readAsDataURL(file);
  }

  petPhotoInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

  uploadDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadDropzone.classList.add('dragover');
  });
  uploadDropzone.addEventListener('dragleave', () => uploadDropzone.classList.remove('dragover'));
  uploadDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadDropzone.classList.remove('dragover');
    handleFile(e.dataTransfer.files[0]);
  });

  document.querySelectorAll('.demo-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.demo-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const key = chip.dataset.demo;
      state.demoKey = key;
      const demo = DEMO_ASSETS[key];
      state.petName = demo.name;
      state.petSubtitle = demo.sub;
      petNameInput.value = state.petName;
      petSubtitleInput.value = state.petSubtitle;
      loadImageFromSrc(demo.src, false);
    });
  });

  petNameInput.addEventListener('input', (e) => {
    state.petName = e.target.value;
    renderCanvas();
  });
  petSubtitleInput.addEventListener('input', (e) => {
    state.petSubtitle = e.target.value;
    renderCanvas();
  });

  function setActiveStyle(styleKey) {
    state.style = styleKey;
    document.querySelectorAll('#styleSelector .pill-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.style === styleKey);
    });
    renderCanvas();
  }

  document.querySelectorAll('#productModeSelector .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => setProductMode(btn.dataset.productMode));
  });

  document.querySelectorAll('#styleSelector .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => setActiveStyle(btn.dataset.style));
  });

  document.querySelectorAll('.select-style-jump').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.productMode) setProductMode(btn.dataset.productMode);
      else setProductMode('framed');
      setActiveStyle(btn.dataset.style);
      document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('#frameSelector .swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.frame = btn.dataset.frame;
      document.querySelectorAll('#frameSelector .swatch-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCanvas();
    });
  });

  document.getElementById('downloadPreviewBtn').addEventListener('click', () => {
    try {
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `paw-edition-${(state.petName || 'preview').replace(/\s+/g, '-').toLowerCase()}.png`;
      a.click();
    } catch (err) {
      alert('Upload your own pet photo first (or open on the live site) to download the PNG preview.');
    }
  });

  document.getElementById('studioOrderBtn').addEventListener('click', () => openCheckoutModal(state.selectedProductId));

  modalProductSelect.addEventListener('change', (e) => {
    setProductMode(e.target.value);
    updateCheckoutSummary();
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeCheckoutModal);
  document.getElementById('backToStoreBtn').addEventListener('click', closeCheckoutModal);
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeCheckoutModal();
  });

  // Order Submit -> Submits to Netlify Forms (zero backend) + Displays PayPal / Email handoff
  document.getElementById('orderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const prod = getProductById(state.selectedProductId);
    const totalUsd = calculateTotalUsd();
    const orderId = 'PE-' + Math.floor(1000 + Math.random() * 9000);

    const chosenUpsells = CFG.upsells
      .filter((u) => state.selectedUpsells.has(u.id))
      .map((u) => u.name);

    document.getElementById('hiddenOrderId').value = orderId;
    document.getElementById('hiddenMailSubject').value = `New PAW ÉDITION Order #${orderId} ($${totalUsd})`;
    document.getElementById('hiddenStyle').value = getStyleLabel(state.style);
    document.getElementById('hiddenPetName').value = state.petName || '-';
    document.getElementById('hiddenSubtitle').value = state.petSubtitle || '-';
    document.getElementById('hiddenUpsells').value = chosenUpsells.join(', ') || 'None';
    document.getElementById('hiddenTotal').value = `$${totalUsd}`;

    const submitBtn = document.getElementById('submitOrderBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving order...';

    // Submit directly to owner email via FormSubmit (works free on GitHub Pages & Netlify)
    try {
      const formData = new FormData(form);
      const fileInput = document.getElementById('checkoutPhotoFile');
      if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
        formData.delete('attachment');
      }
      const endpoint = CFG.formSubmitToken || encodeURIComponent(CFG.supportEmail);
      await fetch(`https://formsubmit.co/ajax/${endpoint}`, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      });
    } catch (_) {
      // Fallback email button still shown on confirmation screen
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Continue to Secure Payment →';
    }

    const custName = document.getElementById('custName').value.trim();
    const custEmail = document.getElementById('custEmail').value.trim();
    const custAddress = document.getElementById('custAddress').value.trim();
    const custNotes = document.getElementById('custNotes').value.trim();

    const extraVariant = prod.hasFrameChoice
      ? `Frame: ${modalFrameSelect.value}`
      : prod.hasSizeChoice
      ? `Hoodie Size: ${modalSizeSelect.value}`
      : '';

    const mailSubject = encodeURIComponent(`PAW ÉDITION Order #${orderId} — ${state.petName || 'Custom Portrait'}`);
    const mailBody = encodeURIComponent(
      [
        `Order ID: #${orderId}`,
        `Format: ${prod.name}`,
        extraVariant,
        `Style: ${getStyleLabel(state.style)}`,
        `Pet Name: ${state.petName || '-'}`,
        `Cover Headline: ${state.petSubtitle || '-'}`,
        chosenUpsells.length ? `Upgrades: ${chosenUpsells.join(', ')}` : '',
        `Total: $${totalUsd}`,
        `---`,
        `Customer: ${custName} (${custEmail})`,
        prod.needsShipping ? `Shipping Address: ${custAddress}` : 'Delivery: 4K Digital Email Delivery',
        custNotes ? `Notes: ${custNotes}` : '',
        ``,
        `(Attaching my pet photo here if not uploaded on the site!)`
      ]
        .filter(Boolean)
        .join('\n')
    );

    document.getElementById('orderCodeDisplay').textContent = `Order #${orderId} • Total $${totalUsd}`;
    document.getElementById('emailOrderBtn').href = `mailto:${CFG.supportEmail}?subject=${mailSubject}&body=${mailBody}`;

    const directPayBtn = document.getElementById('directPayBtn');
    const paymentNoteDisplay = document.getElementById('paymentNoteDisplay');

    if (CFG.paypalMeBaseUrl) {
      directPayBtn.href = `${CFG.paypalMeBaseUrl.replace(/\/$/, '')}/${totalUsd}USD`;
      directPayBtn.textContent = `Pay Securely with PayPal ($${totalUsd}) →`;
      directPayBtn.style.display = 'inline-flex';
      paymentNoteDisplay.textContent = `Include #${orderId} in your PayPal note. Your first digital proof arrives in 24h!`;
    } else {
      directPayBtn.style.display = 'none';
      paymentNoteDisplay.textContent = `We’ve received your order details (#${orderId}) and will email your secure PayPal/Card checkout link & proof preview shortly.`;
    }

    document.getElementById('checkoutFormView').style.display = 'none';
    document.getElementById('checkoutSuccessView').style.display = 'block';
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const content = item.querySelector('.faq-content');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-content').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Footer dynamic config
  document.getElementById('footerDeliveryText').textContent = CFG.deliveryEstimate;
  document.getElementById('footerSupportEmail').textContent = CFG.supportEmail;
  document.getElementById('footerSupportEmail').href = `mailto:${CFG.supportEmail}`;

  // Preload hoodie base image for instant live hoodie mockup preview
  const hoodieImg = new Image();
  hoodieImg.onload = () => {
    state.hoodieBaseImg = hoodieImg;
    if (state.selectedProductId === 'hoodie') renderCanvas();
  };
  hoodieImg.src = './assets/product-hoodie.jpg';

  // Init
  renderPricingGrid();
  loadImageFromSrc(DEMO_ASSETS.golden.src, false);
})();
