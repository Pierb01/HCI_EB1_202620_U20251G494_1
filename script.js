/* =========================================================
   MERCADO VIVO — LÓGICA PRINCIPAL (JAVASCRIPT PURO)
   Incluye datos de ejemplo, carrito funcional, filtros,
   mapa interactivo, asistente de voz simulado e IA.
========================================================= */

// 1. DATOS DE EJEMPLO: MERCADOS Y FERIAS LOCALES
const MARKETS = [
  {
    id: 'm1',
    name: 'Mercado Municipal Central',
    type: 'Mercado Municipal',
    address: 'Av. Libertad 420',
    hours: '06:30 - 19:00',
    openNow: true,
    budget: 'economico',
    budgetLabel: '$ Económico',
    avgBasket: 28,
    rating: 4.7,
    parking: true,
    cardPayment: true,
    organic: false,
    delivery: true,
    paymentMethods: ['Efectivo', 'Tarjeta', 'QR / Billetera'],
    coords: { x: 48, y: 45 },
    distances: { centro: 0.8, norte: 3.4, sur: 2.9 },
    specialty: 'Mejor precio en verduras y carnes frescas'
  },
  {
    id: 'm2',
    name: 'Feria Verde de Productores',
    type: 'Feria Agroecológica',
    address: 'Parque Las Flores s/n',
    hours: '07:00 - 15:00',
    openNow: true,
    budget: 'moderado',
    budgetLabel: '$$ Moderado',
    avgBasket: 36,
    rating: 4.9,
    parking: true,
    cardPayment: true,
    organic: true,
    delivery: false,
    paymentMethods: ['Efectivo', 'Tarjeta', 'QR / Billetera'],
    coords: { x: 24, y: 30 },
    distances: { centro: 2.1, norte: 1.1, sur: 4.8 },
    specialty: '100% agricultura familiar y productos orgánicos'
  },
  {
    id: 'm3',
    name: 'Mercado San Isidro',
    type: 'Mercado Tradicional',
    address: 'Calle Los Olivos 185',
    hours: '07:00 - 20:00',
    openNow: true,
    budget: 'moderado',
    budgetLabel: '$$ Moderado',
    avgBasket: 34,
    rating: 4.6,
    parking: false,
    cardPayment: true,
    organic: true,
    delivery: true,
    paymentMethods: ['Efectivo', 'Tarjeta'],
    coords: { x: 75, y: 34 },
    distances: { centro: 1.9, norte: 2.5, sur: 3.7 },
    specialty: 'Excelente variedad de frutas de estación y lácteos'
  },
  {
    id: 'm4',
    name: 'Feria del Agricultor del Sur',
    type: 'Feria Municipal',
    address: 'Explanada Sur km 3',
    hours: '06:00 - 14:30',
    openNow: true,
    budget: 'economico',
    budgetLabel: '$ Económico',
    avgBasket: 24,
    rating: 4.5,
    parking: true,
    cardPayment: false,
    organic: false,
    delivery: false,
    paymentMethods: ['Solo Efectivo'],
    coords: { x: 64, y: 76 },
    distances: { centro: 4.2, norte: 6.5, sur: 1.2 },
    specialty: 'Compras al por mayor directo del campo'
  },
  {
    id: 'm5',
    name: 'Mercado Artesanal La Cosecha',
    type: 'Mercado Gourmet Local',
    address: 'Paseo del Molino 90',
    hours: '08:30 - 20:30',
    openNow: true,
    budget: 'premium',
    budgetLabel: '$$$ Artesanal',
    avgBasket: 48,
    rating: 4.8,
    parking: true,
    cardPayment: true,
    organic: true,
    delivery: true,
    paymentMethods: ['Tarjeta', 'QR / Billetera', 'Efectivo'],
    coords: { x: 28, y: 72 },
    distances: { centro: 3.1, norte: 4.9, sur: 2.2 },
    specialty: 'Quesos madurados, miel orgánica y cortes seleccionados'
  }
];

// Coordenadas del usuario según la zona elegida en el Segmento 3
const USER_COORDS = {
  centro: { x: 50, y: 52, label: 'Tú (Centro)' },
  norte: { x: 34, y: 22, label: 'Tú (Norte)' },
  sur: { x: 56, y: 80, label: 'Tú (Sur)' }
};

// 2. DATOS DE EJEMPLO: PRODUCTOS
const PRODUCTS = [
  { id: 'p1', name: 'Manzana Roja Criolla', category: 'frutas', emoji: '🍎', price: 2.20, oldPrice: 3.00, unit: 'kg', marketId: 'm1', stock: 'Disponible', offer: true, seasonal: true, organic: false },
  { id: 'p2', name: 'Tomate Orgánico de Huerta', category: 'verduras', emoji: '🍅', price: 1.90, oldPrice: 2.60, unit: 'kg', marketId: 'm2', stock: 'Disponible', offer: true, seasonal: true, organic: true },
  { id: 'p3', name: 'Queso Fresco Artesanal', category: 'lacteos', emoji: '🧀', price: 4.50, oldPrice: 5.50, unit: '500g', marketId: 'm5', stock: 'Últimas unidades', offer: true, seasonal: false, organic: true },
  { id: 'p4', name: 'Pechuga de Pollo de Granja', category: 'carnes', emoji: '🍗', price: 5.20, oldPrice: 6.10, unit: 'kg', marketId: 'm1', stock: 'Disponible', offer: true, seasonal: false, organic: false },
  { id: 'p5', name: 'Palta / Aguacate Hass', category: 'frutas', emoji: '🥑', price: 3.40, oldPrice: null, unit: 'kg', marketId: 'm2', stock: 'Disponible', offer: false, seasonal: true, organic: true },
  { id: 'p6', name: 'Espinaca Fresca en Manojo', category: 'verduras', emoji: '🥬', price: 1.30, oldPrice: null, unit: 'atado', marketId: 'm4', stock: 'Disponible', offer: false, seasonal: true, organic: true },
  { id: 'p7', name: 'Leche Entera de Establo', category: 'lacteos', emoji: '🥛', price: 1.80, oldPrice: null, unit: 'litro', marketId: 'm3', stock: 'Disponible', offer: false, seasonal: false, organic: false },
  { id: 'p8', name: 'Carne Molida Especial', category: 'carnes', emoji: '🥩', price: 6.90, oldPrice: null, unit: 'kg', marketId: 'm1', stock: 'Últimas unidades', offer: false, seasonal: false, organic: false },
  { id: 'p9', name: 'Fresas Dulces de Estación', category: 'frutas', emoji: '🍓', price: 2.80, oldPrice: 3.50, unit: '500g', marketId: 'm3', stock: 'Disponible', offer: true, seasonal: true, organic: true },
  { id: 'p10', name: 'Zanahoria de Chacra', category: 'verduras', emoji: '🥕', price: 1.10, oldPrice: null, unit: 'kg', marketId: 'm4', stock: 'Disponible', offer: false, seasonal: true, organic: false },
  { id: 'p11', name: 'Yogurt Natural con Miel', category: 'lacteos', emoji: '🍯', price: 3.60, oldPrice: null, unit: 'litro', marketId: 'm5', stock: 'Disponible', offer: false, seasonal: false, organic: true },
  { id: 'p12', name: 'Filete de Trucha Fresca', category: 'carnes', emoji: '🐟', price: 7.50, oldPrice: null, unit: 'kg', marketId: 'm3', stock: 'Disponible', offer: false, seasonal: true, organic: false }
];

// 3. RECETAS CON PRODUCTOS DE TEMPORADA
const RECIPES = [
  {
    id: 'r1',
    title: 'Ensalada Fresca de Palta, Tomate y Queso',
    time: '15 min',
    cost: '$8.60 aprox.',
    tag: 'Saludable y rápida',
    description: 'Ideal para un almuerzo ligero aprovechando tomates orgánicos y palta de temporada.',
    productIds: ['p2', 'p5', 'p3']
  },
  {
    id: 'r2',
    title: 'Salteado Campesino de Pollo y Verduras',
    time: '25 min',
    cost: '$7.60 aprox.',
    tag: 'Rinde 4 porciones',
    description: 'Combina pechuga de granja con espinaca fresca y zanahorias dulces del mercado.',
    productIds: ['p4', 'p6', 'p10']
  },
  {
    id: 'r3',
    title: 'Bowl Energético de Fresas, Manzana y Yogurt',
    time: '10 min',
    cost: '$8.60 aprox.',
    tag: 'Desayuno natural',
    description: 'Frutas de estación con yogurt artesanal endulzado con miel pura de abeja.',
    productIds: ['p9', 'p1', 'p11']
  }
];

// 4. ESTADO GLOBAL DE LA APLICACIÓN
const state = {
  activeSegment: '1',
  s1SubView: 'home',
  cart: [
    { productId: 'p1', qty: 1 },
    { productId: 'p2', qty: 2 }
  ],
  pastOrders: [],
  // Filtros Segmento 2
  s2Category: 'todas',
  s2Search: '',
  s2MarketId: null,
  // Filtros Segmento 3
  s3Location: 'centro',
  s3Search: '',
  s3Budget: 'all',
  s3MaxDistance: 6,
  s3Parking: false,
  s3Card: false,
  s3Organic: false,
  s3Delivery: false,
  s3SelectedMarketId: 'm1',
  s3CompareIds: ['m1', 'm2'],
  s3AiPref: 'ahorro'
};

// =========================================================
// UTILIDADES GENERALES
// =========================================================
const getMarketById = (id) => MARKETS.find((m) => m.id === id);
const getProductById = (id) => PRODUCTS.find((p) => p.id === id);
const formatPrice = (num) => `$${num.toFixed(2)}`;

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

// =========================================================
// GESTIÓN DEL CARRITO DE COMPRAS
// =========================================================
function addToCart(productId, triggerBtn = null) {
  const product = getProductById(productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.productId === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ productId, qty: 1 });
  }

  updateCartUI();
  renderS1Orders();
  showToast(`✅ ${product.name} agregado al carrito`);

  if (triggerBtn) {
    const originalText = triggerBtn.textContent;
    triggerBtn.classList.add('added');
    triggerBtn.textContent = '✓ Agregado';
    setTimeout(() => {
      triggerBtn.classList.remove('added');
      triggerBtn.textContent = originalText;
    }, 900);
  }
}

function updateCartQty(productId, delta) {
  const index = state.cart.findIndex((item) => item.productId === productId);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }

  updateCartUI();
  renderS1Orders();
}

function removeFromCart(productId) {
  const product = getProductById(productId);
  state.cart = state.cart.filter((item) => item.productId !== productId);
  updateCartUI();
  renderS1Orders();
  if (product) showToast(`🗑️ ${product.name} eliminado del carrito`);
}

function clearCart() {
  if (state.cart.length === 0) return;
  state.cart = [];
  updateCartUI();
  renderS1Orders();
  showToast('🧺 Carrito vaciado');
}

function calculateCartTotals() {
  let subtotal = 0;
  let savings = 0;

  state.cart.forEach((item) => {
    const prod = getProductById(item.productId);
    if (!prod) return;
    subtotal += prod.price * item.qty;
    if (prod.oldPrice && prod.oldPrice > prod.price) {
      savings += (prod.oldPrice - prod.price) * item.qty;
    }
  });

  return { subtotal, savings, total: subtotal };
}

function confirmOrder() {
  if (state.cart.length === 0) {
    showToast('⚠️ Tu carrito está vacío. Agrega productos primero.');
    return;
  }

  const { total } = calculateCartTotals();
  const itemCount = state.cart.reduce((acc, i) => acc + i.qty, 0);
  const orderCode = `MV-${Math.floor(1000 + Math.random() * 9000)}`;

  state.pastOrders.unshift({
    code: orderCode,
    items: itemCount,
    total,
    date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });

  state.cart = [];
  updateCartUI();
  renderS1Orders();
  closeCartDrawer();
  showToast(`🎉 ¡Pedido ${orderCode} confirmado por ${formatPrice(total)}!`);
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('global-cart-count').textContent = totalItems;

  const container = document.getElementById('cart-items-container');
  const { subtotal, savings, total } = calculateCartTotals();

  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal + savings);
  document.getElementById('cart-savings').textContent = `-${formatPrice(savings)}`;
  document.getElementById('cart-total').textContent = formatPrice(total);

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding: 36px 12px; color: var(--text-muted);">
        <p style="font-size: 2.5rem; margin-bottom: 8px;">🛒</p>
        <p><strong>Tu carrito está vacío</strong></p>
        <p style="font-size: 0.9rem;">Explora las ofertas y agrega productos frescos.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart
    .map((item) => {
      const prod = getProductById(item.productId);
      const market = getMarketById(prod.marketId);
      return `
        <div class="cart-item">
          <div>
            <strong>${prod.emoji} ${prod.name}</strong>
            <div style="font-size: 0.82rem; color: var(--text-muted);">${market.name}</div>
            <div style="font-weight: 700; color: var(--primary-green-dark);">
              ${formatPrice(prod.price * item.qty)} <small>(${formatPrice(prod.price)} / ${prod.unit})</small>
            </div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateCartQty('${prod.id}', -1)" aria-label="Restar">−</button>
            <strong>${item.qty}</strong>
            <button class="qty-btn" onclick="updateCartQty('${prod.id}', 1)" aria-label="Sumar">+</button>
            <button class="remove-btn" onclick="removeFromCart('${prod.id}')" title="Eliminar">✕</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function openCartDrawer() {
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
}

function closeCartDrawer() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
}

// =========================================================
// NAVEGACIÓN ENTRE LOS 3 SEGMENTOS
// =========================================================
function switchSegment(segmentNumber) {
  state.activeSegment = String(segmentNumber);

  document.querySelectorAll('.segment-tab').forEach((tab) => {
    const isActive = tab.dataset.segment === state.activeSegment;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-pressed', isActive);
  });

  document.querySelectorAll('.segment-view').forEach((view) => {
    view.classList.toggle('active', view.id === `segment-${state.activeSegment}`);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================
// SEGMENTO 1: INTERFAZ ACCESIBLE + ASISTENTE DE VOZ SIMULADO
// =========================================================
function navigateS1(subView) {
  state.s1SubView = subView;

  document.querySelectorAll('.s1-subview').forEach((v) => {
    v.classList.toggle('active', v.id === `s1-${subView}-view`);
  });

  document.querySelectorAll('.s1-bottom-btn[data-s1-nav]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.s1Nav === subView);
  });

  if (subView === 'products') renderS1Products();
  if (subView === 'markets') renderS1Markets();
  if (subView === 'orders') renderS1Orders();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderS1Products(query = '') {
  const list = document.getElementById('s1-products-list');
  const q = query.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));

  if (filtered.length === 0) {
    list.innerHTML = `<p style="font-size:1.2rem;">No encontramos productos con "${query}". Intenta otra palabra.</p>`;
    return;
  }

  list.innerHTML = filtered
    .map((p) => {
      const m = getMarketById(p.marketId);
      return `
        <div class="s1-item-card">
          <div class="s1-item-title"><span>${p.emoji}</span> ${p.name}</div>
          <div class="s1-item-price">${formatPrice(p.price)} <small style="font-size:0.9rem; font-weight:600;">por ${p.unit}</small></div>
          <div class="s1-item-meta">📍 ${m.name}</div>
          <div class="s1-item-meta">${p.offer ? '🔥 ¡En oferta esta semana!' : '✅ Producto fresco disponible'}</div>
          <button class="s1-add-btn" onclick="addToCart('${p.id}', this)">➕ Agregar a mi pedido</button>
        </div>
      `;
    })
    .join('');
}

function renderS1Markets() {
  const list = document.getElementById('s1-markets-list');
  list.innerHTML = MARKETS.map((m) => `
    <div class="s1-item-card">
      <div class="s1-item-title">🏪 ${m.name}</div>
      <div class="s1-item-meta">📍 Dirección: <strong>${m.address}</strong></div>
      <div class="s1-item-meta">🕒 Horario: <strong>${m.hours}</strong></div>
      <div class="s1-item-meta">📏 A solo <strong>${m.distances.centro} km</strong> de distancia</div>
      <div class="s1-item-meta">💳 Pagos: ${m.paymentMethods.join(', ')}</div>
      <button class="s1-add-btn" onclick="showToast('📞 Indicaciones enviadas para llegar a ${m.name}')">
        🧭 Ver cómo llegar
      </button>
    </div>
  `).join('');
}

function renderS1Orders() {
  const list = document.getElementById('s1-orders-list');
  const totalEl = document.getElementById('s1-orders-total');
  const pastEl = document.getElementById('s1-past-orders');
  const { total } = calculateCartTotals();

  totalEl.textContent = formatPrice(total);

  if (state.cart.length === 0) {
    list.innerHTML = `
      <div class="s1-item-card">
        <p style="font-size:1.2rem;">Todavía no tienes productos en tu pedido actual.</p>
        <button class="s1-add-btn" onclick="navigateS1('products')">🍎 Ir a buscar productos</button>
      </div>
    `;
  } else {
    list.innerHTML = state.cart
      .map((item) => {
        const p = getProductById(item.productId);
        return `
          <div class="s1-order-row">
            <div>
              <strong>${p.emoji} ${p.name}</strong><br />
              <small>${item.qty} ${p.unit} × ${formatPrice(p.price)} = <strong>${formatPrice(p.price * item.qty)}</strong></small>
            </div>
            <div class="qty-controls">
              <button class="s1-back-btn" style="padding:8px 14px;" onclick="updateCartQty('${p.id}', -1)">−</button>
              <button class="s1-back-btn" style="padding:8px 14px;" onclick="updateCartQty('${p.id}', 1)">+</button>
              <button class="s1-back-btn" style="padding:8px 14px; border-color:var(--danger); color:var(--danger);" onclick="removeFromCart('${p.id}')">Quitar</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  if (state.pastOrders.length > 0) {
    pastEl.innerHTML = `
      <h3 style="font-size:1.3rem; margin-bottom:10px; color:var(--primary-green-dark);">Historial de pedidos confirmados</h3>
      ${state.pastOrders
        .map(
          (o) => `
          <div class="s1-order-row" style="margin-bottom:10px;">
            <span>✅ Pedido <strong>${o.code}</strong> (${o.items} productos) — ${o.date}</span>
            <strong>${formatPrice(o.total)}</strong>
          </div>`
        )
        .join('')}
    `;
  } else {
    pastEl.innerHTML = '';
  }
}

// Simulación del Asistente Virtual con Voz
function triggerVoiceAssistant(queryType = null) {
  const btn = document.getElementById('s1-voice-btn');
  const btnText = document.getElementById('s1-voice-btn-text');
  const status = document.getElementById('s1-voice-status');
  const responseBox = document.getElementById('s1-voice-response');

  const queries = ['ofertas', 'mercado', 'manzanas', 'pedido'];
  const chosen = queryType || queries[Math.floor(Math.random() * queries.length)];

  btn.classList.add('listening');
  btnText.textContent = 'Escuchando...';
  status.textContent = '🎙️ Procesando tu voz...';

  setTimeout(() => {
    btn.classList.remove('listening');
    btnText.textContent = 'Presiona para hablar';
    status.textContent = 'Respuesta lista';

    let reply = '';
    if (chosen === 'ofertas') {
      reply = '🔥 Hoy tenemos ofertas especiales: Manzana Roja a $2.20 el kilo en el Mercado Municipal Central y Tomate Orgánico a $1.90 en la Feria Verde.';
    } else if (chosen === 'mercado') {
      reply = '📍 El mercado más cercano es el Mercado Municipal Central en Av. Libertad 420, a solo 800 metros. Está abierto hoy hasta las 7:00 PM.';
    } else if (chosen === 'manzanas') {
      addToCart('p1');
      reply = '🍎 ¡Listo! Agregué 1 kilo de Manzana Roja Criolla ($2.20) a tu pedido. Puedes revisarlo en el botón "Mis pedidos".';
    } else {
      const count = state.cart.reduce((a, b) => a + b.qty, 0);
      const { total } = calculateCartTotals();
      reply = count > 0
        ? `📦 Tienes ${count} producto(s) en tu pedido por un total de ${formatPrice(total)}. Toca "Mis pedidos" para confirmarlo.`
        : '📦 Tu pedido está vacío por ahora. Toca "Buscar productos" para empezar a agregar frutas o verduras.';
    }

    responseBox.innerHTML = `<strong>Asistente:</strong> ${reply}`;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const speech = new SpeechSynthesisUtterance(reply.replace(/[🔥📍🍎📦]/g, ''));
      speech.lang = 'es-ES';
      speech.rate = 0.95;
      window.speechSynthesis.speak(speech);
    }
  }, 950);
}

// =========================================================
// SEGMENTO 2: COMPRADORES HABITUALES
// =========================================================
function renderS2Offers() {
  const container = document.getElementById('s2-offers-grid');
  const offers = PRODUCTS.filter((p) => p.offer);

  container.innerHTML = offers
    .map((p) => {
      const m = getMarketById(p.marketId);
      const discount = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
      return `
        <div class="offer-card">
          <span class="offer-badge">-${discount}%</span>
          <div style="font-size: 2rem;">${p.emoji}</div>
          <strong>${p.name}</strong>
          <small style="color: var(--text-muted);">📍 ${m.name}</small>
          <div class="price-row">
            <span class="price-now">${formatPrice(p.price)}</span>
            <span class="price-old">${formatPrice(p.oldPrice)}</span>
            <small>/${p.unit}</small>
          </div>
          <button class="add-cart-btn" onclick="addToCart('${p.id}', this)">+ Agregar oferta</button>
        </div>
      `;
    })
    .join('');
}

function renderS2Products() {
  const grid = document.getElementById('s2-products-grid');
  const filterInfo = document.getElementById('s2-active-filter-info');
  const q = state.s2Search.trim().toLowerCase();

  const filtered = PRODUCTS.filter((p) => {
    const market = getMarketById(p.marketId);
    const matchCat = state.s2Category === 'todas' || p.category === state.s2Category;
    const matchMarket = !state.s2MarketId || p.marketId === state.s2MarketId;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      market.name.toLowerCase().includes(q);
    return matchCat && matchMarket && matchSearch;
  });

  if (state.s2MarketId) {
    const m = getMarketById(state.s2MarketId);
    filterInfo.innerHTML = `
      Filtrando por: ${m.name}
      <button class="btn-outline-sm" style="padding:3px 9px;" onclick="clearS2MarketFilter()">✕ Quitar</button>
    `;
  } else {
    filterInfo.textContent = `${filtered.length} producto(s) disponibles`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="card-panel" style="grid-column: 1 / -1; text-align:center;">
        <p>No se encontraron productos con los filtros actuales.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const m = getMarketById(p.marketId);
      const isLow = p.stock.includes('Últimas');
      return `
        <article class="product-card">
          <div class="product-top">
            <span class="product-emoji">${p.emoji}</span>
            <span class="stock-tag ${isLow ? 'low' : ''}">${p.stock}</span>
          </div>
          <h4 class="product-name">${p.name}</h4>
          <p class="product-market">📍 ${m.name}</p>
          <div class="price-row">
            <span class="price-now">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
            <small style="color:var(--text-muted);">/ ${p.unit}</small>
          </div>
          <button class="add-cart-btn" onclick="addToCart('${p.id}', this)">+ Agregar al carrito</button>
        </article>
      `;
    })
    .join('');
}

function renderS2Markets() {
  const list = document.getElementById('s2-markets-list');
  list.innerHTML = MARKETS.map((m) => `
    <div class="s2-market-item ${state.s2MarketId === m.id ? 'selected' : ''}" onclick="toggleS2MarketFilter('${m.id}')">
      <h4>${m.name}</h4>
      <p>📍 ${m.address} • <strong>${m.distances.centro} km</strong></p>
      <p>🕒 ${m.hours} • <span style="color:var(--primary-green-dark); font-weight:700;">Abierto</span></p>
    </div>
  `).join('');
}

function toggleS2MarketFilter(marketId) {
  state.s2MarketId = state.s2MarketId === marketId ? null : marketId;
  renderS2Markets();
  renderS2Products();
}

function clearS2MarketFilter() {
  state.s2MarketId = null;
  renderS2Markets();
  renderS2Products();
}

// =========================================================
// SEGMENTO 3: PLANIFICADOR, MAPA, FILTROS E IA SIMULADA
// =========================================================
function getFilteredS3Markets() {
  const q = state.s3Search.trim().toLowerCase();
  return MARKETS.filter((m) => {
    const dist = m.distances[state.s3Location];
    const matchDist = dist <= state.s3MaxDistance;
    const matchBudget = state.s3Budget === 'all' || m.budget === state.s3Budget;
    const matchParking = !state.s3Parking || m.parking;
    const matchCard = !state.s3Card || m.cardPayment;
    const matchOrganic = !state.s3Organic || m.organic;
    const matchDelivery = !state.s3Delivery || m.delivery;
    const matchSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.type.toLowerCase().includes(q) ||
      m.specialty.toLowerCase().includes(q);
    return matchDist && matchBudget && matchParking && matchCard && matchOrganic && matchDelivery && matchSearch;
  }).sort((a, b) => a.distances[state.s3Location] - b.distances[state.s3Location]);
}

function renderS3All() {
  const filteredMarkets = getFilteredS3Markets();
  renderS3Map(filteredMarkets);
  renderS3MarketsList(filteredMarkets);
  renderS3AIRecommendations(filteredMarkets);
  renderS3SeasonalAndRecipes();
  document.getElementById('s3-compare-count').textContent = state.s3CompareIds.length;
}

function renderS3Map(markets) {
  const map = document.getElementById('s3-map-container');
  const userPos = USER_COORDS[state.s3Location];

  let html = `
    <div class="map-road h1"></div>
    <div class="map-road v1"></div>
    <div class="map-pin user-pin" style="left:${userPos.x}%; top:${userPos.y}%;">
      <div class="map-pin-dot">📍</div>
      <span class="map-pin-label">${userPos.label}</span>
    </div>
  `;

  markets.forEach((m) => {
    const isActive = state.s3SelectedMarketId === m.id;
    html += `
      <button class="map-pin ${isActive ? 'active' : ''}" style="left:${m.coords.x}%; top:${m.coords.y}%;" onclick="selectS3MapMarket('${m.id}')" title="${m.name}">
        <div class="map-pin-dot">🏪</div>
        <span class="map-pin-label">${m.name.split(' ').slice(0, 2).join(' ')} (${m.distances[state.s3Location]} km)</span>
      </button>
    `;
  });

  map.innerHTML = html;

  const selected = markets.find((m) => m.id === state.s3SelectedMarketId) || markets[0];
  const popup = document.getElementById('s3-map-popup');

  if (!selected) {
    popup.innerHTML = `<p>No hay mercados en el mapa que coincidan con tus filtros actuales. Prueba ampliar la distancia.</p>`;
    return;
  }

  state.s3SelectedMarketId = selected.id;
  popup.innerHTML = `
    <strong>🏪 ${selected.name}</strong> — <span style="color:var(--primary-green-dark); font-weight:700;">${selected.distances[state.s3Location]} km</span>
    <p style="margin:4px 0; color:var(--text-muted);">${selected.address} • Horario: ${selected.hours}</p>
    <p>🅿️ Estacionamiento: <strong>${selected.parking ? 'Sí disponible' : 'No disponible'}</strong> | 💳 Pagos: <strong>${selected.paymentMethods.join(', ')}</strong></p>
  `;
}

function selectS3MapMarket(marketId) {
  state.s3SelectedMarketId = marketId;
  renderS3Map(getFilteredS3Markets());
}

function renderS3MarketsList(markets) {
  const grid = document.getElementById('s3-markets-grid');
  document.getElementById('s3-markets-count').textContent = markets.length;

  if (markets.length === 0) {
    grid.innerHTML = `<div class="card-panel"><p>No se encontraron mercados con estos filtros. Ajusta el presupuesto o la distancia.</p></div>`;
    return;
  }

  grid.innerHTML = markets
    .map((m) => {
      const dist = m.distances[state.s3Location];
      const isCompared = state.s3CompareIds.includes(m.id);
      return `
        <article class="s3-market-card">
          <div class="s3-market-head">
            <div>
              <h4>${m.name}</h4>
              <small style="color:var(--text-muted);">${m.type} • ⭐ ${m.rating}</small>
            </div>
            <span class="pill-highlight">${m.budgetLabel}</span>
          </div>
          <p style="font-size:0.88rem; color:var(--text-muted);">${m.specialty}</p>
          <div class="s3-market-badges">
            <span class="info-chip">📏 ${dist} km</span>
            <span class="info-chip">🛒 Canasta prom. $${m.avgBasket}</span>
            <span class="info-chip">${m.parking ? '🅿️ Con estacionamiento' : '🚫 Sin estacionamiento'}</span>
            <span class="info-chip">💳 ${m.paymentMethods.join(' / ')}</span>
          </div>
          <div class="s3-market-footer">
            <button class="btn-outline-sm" onclick="selectS3MapMarket('${m.id}')">Ver en mapa</button>
            <button class="${isCompared ? 'btn-accent' : 'btn-primary'}" style="padding:7px 12px; font-size:0.84rem;" onclick="toggleCompareMarket('${m.id}')">
              ${isCompared ? '✓ En comparador' : '+ Comparar'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

// Motor de Recomendaciones IA Simulada
function renderS3AIRecommendations(filteredMarkets) {
  const out = document.getElementById('s3-ai-output');
  const pool = filteredMarkets.length > 0 ? filteredMarkets : MARKETS;
  const loc = state.s3Location;

  let bestMarket = pool[0];
  let suggestedProduct = PRODUCTS[0];
  let reason = '';

  if (state.s3AiPref === 'ahorro') {
    bestMarket = [...pool].sort((a, b) => a.avgBasket - b.avgBasket)[0];
    suggestedProduct = PRODUCTS.find((p) => p.id === 'p1');
    reason = `Tiene la canasta promedio más económica ($${bestMarket.avgBasket}) y está a ${bestMarket.distances[loc]} km de tu ubicación.`;
  } else if (state.s3AiPref === 'organico') {
    bestMarket = pool.find((m) => m.organic) || pool[0];
    suggestedProduct = PRODUCTS.find((p) => p.id === 'p2');
    reason = `Destaca por su oferta de productores agroecológicos certificados y calificación de ⭐ ${bestMarket.rating}.`;
  } else if (state.s3AiPref === 'familiar') {
    bestMarket = pool.find((m) => m.parking && m.cardPayment) || pool[0];
    suggestedProduct = PRODUCTS.find((p) => p.id === 'p4');
    reason = `Ideal para compras grandes: cuenta con estacionamiento, pago digital y amplio horario (${bestMarket.hours}).`;
  } else {
    bestMarket = pool.find((m) => m.budget === 'premium') || pool[0];
    suggestedProduct = PRODUCTS.find((p) => p.id === 'p3');
    reason = `Ofrece productos artesanales de pequeños productores locales y envío a domicilio.`;
  }

  const offerPick = PRODUCTS.find((p) => p.offer && p.id !== suggestedProduct.id) || PRODUCTS[1];

  out.innerHTML = `
    <div class="ai-card">
      <span class="ai-card-tag">🤖 Mejor Mercado para ti</span>
      <h4>${bestMarket.name}</h4>
      <p>${reason}</p>
      <button class="ai-action-btn" onclick="selectS3MapMarket('${bestMarket.id}')">Ubicar en mapa</button>
    </div>

    <div class="ai-card">
      <span class="ai-card-tag">✨ Producto Recomendado</span>
      <h4>${suggestedProduct.emoji} ${suggestedProduct.name}</h4>
      <p>Precio actual: <strong>${formatPrice(suggestedProduct.price)} / ${suggestedProduct.unit}</strong> en ${getMarketById(suggestedProduct.marketId).name}.</p>
      <button class="ai-action-btn" onclick="addToCart('${suggestedProduct.id}')">+ Agregar al carrito</button>
    </div>

    <div class="ai-card">
      <span class="ai-card-tag">🔥 Oferta Inteligente</span>
      <h4>${offerPick.emoji} ${offerPick.name}</h4>
      <p>Ahorra comprando hoy a <strong>${formatPrice(offerPick.price)}</strong> (antes ${formatPrice(offerPick.oldPrice)}). Alta demanda esta semana.</p>
      <button class="ai-action-btn" onclick="addToCart('${offerPick.id}')">Aprovechar oferta</button>
    </div>
  `;
}

function renderS3SeasonalAndRecipes() {
  const seasonalContainer = document.getElementById('s3-seasonal-grid');
  const recipesContainer = document.getElementById('s3-recipes-grid');
  const q = state.s3Search.trim().toLowerCase();

  const seasonalProducts = PRODUCTS.filter((p) => p.seasonal);
  seasonalContainer.innerHTML = seasonalProducts
    .map(
      (p) => `
      <div class="seasonal-chip">
        <span style="font-size:1.7rem;">${p.emoji}</span>
        <div>
          <strong style="display:block; font-size:0.9rem;">${p.name}</strong>
          <small style="color:var(--primary-green-dark); font-weight:700;">${formatPrice(p.price)} / ${p.unit}</small>
        </div>
        <button class="btn-outline-sm" style="padding:5px 10px;" onclick="addToCart('${p.id}')">+</button>
      </div>
    `
    )
    .join('');

  const filteredRecipes = RECIPES.filter(
    (r) => !q || r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)
  );

  recipesContainer.innerHTML = (filteredRecipes.length ? filteredRecipes : RECIPES)
    .map((r) => {
      const ingNames = r.productIds.map((id) => getProductById(id).name).join(', ');
      return `
        <article class="recipe-card">
          <div class="section-header-row" style="margin-bottom:0;">
            <h4>🍽️ ${r.title}</h4>
          </div>
          <div class="recipe-meta">
            <span>⏱️ ${r.time}</span>
            <span>💰 ${r.cost}</span>
            <span>🌿 ${r.tag}</span>
          </div>
          <p style="font-size:0.9rem; color:var(--text-muted);">${r.description}</p>
          <p class="recipe-ingredients"><strong>Ingredientes de temporada:</strong> ${ingNames}.</p>
          <button class="btn-primary" style="margin-top:auto;" onclick="addRecipeToCart('${r.id}')">
            🛒 Agregar ingredientes al carrito
          </button>
        </article>
      `;
    })
    .join('');
}

function addRecipeToCart(recipeId) {
  const recipe = RECIPES.find((r) => r.id === recipeId);
  if (!recipe) return;
  recipe.productIds.forEach((pid) => addToCart(pid));
  showToast(`🍽️ Ingredientes de "${recipe.title}" agregados al carrito`);
}

// =========================================================
// COMPARADOR DE MERCADOS (MODAL)
// =========================================================
function toggleCompareMarket(marketId) {
  if (state.s3CompareIds.includes(marketId)) {
    state.s3CompareIds = state.s3CompareIds.filter((id) => id !== marketId);
  } else {
    if (state.s3CompareIds.length >= 3) {
      showToast('⚖️ Puedes comparar hasta 3 mercados a la vez.');
      return;
    }
    state.s3CompareIds.push(marketId);
  }
  renderS3All();
  renderCompareModal();
}

function openCompareModal() {
  renderCompareModal();
  document.getElementById('compare-overlay').classList.add('open');
  document.getElementById('compare-modal').classList.add('open');
}

function closeCompareModal() {
  document.getElementById('compare-overlay').classList.remove('open');
  document.getElementById('compare-modal').classList.remove('open');
}

function renderCompareModal() {
  const selectors = document.getElementById('compare-selectors');
  const tableWrap = document.getElementById('compare-table-container');

  selectors.innerHTML = MARKETS.map((m) => {
    const active = state.s3CompareIds.includes(m.id);
    return `
      <button class="${active ? 'btn-primary' : 'btn-outline-sm'}" onclick="toggleCompareMarket('${m.id}')">
        ${active ? '✓ ' : '+ '}${m.name}
      </button>
    `;
  }).join('');

  const selected = state.s3CompareIds.map(getMarketById).filter(Boolean);
  if (selected.length < 2) {
    tableWrap.innerHTML = `<p style="padding:16px; color:var(--text-muted);">Selecciona al menos 2 mercados arriba para ver la tabla comparativa.</p>`;
    return;
  }

  tableWrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Criterio</th>
          ${selected.map((m) => `<th>${m.name}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Distancia desde tu zona</strong></td>
          ${selected.map((m) => `<td>${m.distances[state.s3Location]} km</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Nivel de precios</strong></td>
          ${selected.map((m) => `<td>${m.budgetLabel} (Canasta ~$${m.avgBasket})</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Horario</strong></td>
          ${selected.map((m) => `<td>${m.hours}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Estacionamiento</strong></td>
          ${selected.map((m) => `<td>${m.parking ? '✅ Sí' : '❌ No'}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Medios de pago</strong></td>
          ${selected.map((m) => `<td>${m.paymentMethods.join(', ')}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Productos orgánicos</strong></td>
          ${selected.map((m) => `<td>${m.organic ? '🌱 Sí' : 'Estándar'}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Calificación</strong></td>
          ${selected.map((m) => `<td>⭐ ${m.rating} / 5.0</td>`).join('')}
        </tr>
      </tbody>
    </table>
  `;
}

// =========================================================
// INICIALIZACIÓN Y EVENTOS
// =========================================================
function initEvents() {
  // Cambio de segmentos
  document.querySelectorAll('.segment-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchSegment(tab.dataset.segment));
  });

  document.getElementById('brand-logo').addEventListener('click', () => {
    switchSegment('1');
    navigateS1('home');
  });

  // Carrito drawer
  document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
  document.getElementById('cart-overlay').addEventListener('click', closeCartDrawer);
  document.getElementById('checkout-btn').addEventListener('click', confirmOrder);
  document.getElementById('clear-cart-btn').addEventListener('click', clearCart);

  // Segmento 1 navegación
  document.querySelectorAll('[data-s1-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigateS1(btn.dataset.s1Nav));
  });

  document.getElementById('s1-search-input').addEventListener('input', (e) => {
    renderS1Products(e.target.value);
  });

  document.getElementById('s1-confirm-order-btn').addEventListener('click', confirmOrder);
  document.getElementById('s1-voice-btn').addEventListener('click', () => triggerVoiceAssistant());
  document.getElementById('s1-bottom-voice-btn').addEventListener('click', () => {
    navigateS1('home');
    document.getElementById('s1-assistant-box').scrollIntoView({ behavior: 'smooth' });
    triggerVoiceAssistant();
  });

  document.querySelectorAll('.s1-voice-chip').forEach((chip) => {
    chip.addEventListener('click', () => triggerVoiceAssistant(chip.dataset.voiceQuery));
  });

  // Segmento 2 búsqueda y categorías
  document.getElementById('s2-search-input').addEventListener('input', (e) => {
    state.s2Search = e.target.value;
    renderS2Products();
  });

  document.getElementById('s2-clear-search').addEventListener('click', () => {
    state.s2Search = '';
    document.getElementById('s2-search-input').value = '';
    renderS2Products();
  });

  document.querySelectorAll('.cat-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.s2Category = pill.dataset.category;
      document.querySelectorAll('.cat-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderS2Products();
    });
  });

  // Segmento 3 ubicación, búsqueda y filtros
  document.getElementById('s3-location-select').addEventListener('change', (e) => {
    state.s3Location = e.target.value;
    renderS3All();
    showToast('📍 Distancias recalculadas según tu nueva ubicación');
  });

  document.getElementById('s3-search-input').addEventListener('input', (e) => {
    state.s3Search = e.target.value;
    renderS3All();
  });

  document.getElementById('s3-budget-filter').addEventListener('change', (e) => {
    state.s3Budget = e.target.value;
    renderS3All();
  });

  document.getElementById('s3-distance-range').addEventListener('input', (e) => {
    state.s3MaxDistance = parseFloat(e.target.value);
    document.getElementById('s3-distance-value').textContent = `${state.s3MaxDistance} km`;
    renderS3All();
  });

  document.getElementById('s3-filter-parking').addEventListener('change', (e) => {
    state.s3Parking = e.target.checked;
    renderS3All();
  });

  document.getElementById('s3-filter-card').addEventListener('change', (e) => {
    state.s3Card = e.target.checked;
    renderS3All();
  });

  document.getElementById('s3-filter-organic').addEventListener('change', (e) => {
    state.s3Organic = e.target.checked;
    renderS3All();
  });

  document.getElementById('s3-filter-delivery').addEventListener('change', (e) => {
    state.s3Delivery = e.target.checked;
    renderS3All();
  });

  document.getElementById('s3-reset-filters-btn').addEventListener('click', () => {
    state.s3Search = '';
    state.s3Budget = 'all';
    state.s3MaxDistance = 6;
    state.s3Parking = false;
    state.s3Card = false;
    state.s3Organic = false;
    state.s3Delivery = false;

    document.getElementById('s3-search-input').value = '';
    document.getElementById('s3-budget-filter').value = 'all';
    document.getElementById('s3-distance-range').value = '6';
    document.getElementById('s3-distance-value').textContent = '6 km';
    document.getElementById('s3-filter-parking').checked = false;
    document.getElementById('s3-filter-card').checked = false;
    document.getElementById('s3-filter-organic').checked = false;
    document.getElementById('s3-filter-delivery').checked = false;

    renderS3All();
    showToast('🔄 Filtros restablecidos');
  });

  // Preferencias IA Segmento 3
  document.querySelectorAll('.ai-pref-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.s3AiPref = btn.dataset.pref;
      document.querySelectorAll('.ai-pref-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderS3AIRecommendations(getFilteredS3Markets());
      showToast('✨ Recomendaciones IA actualizadas');
    });
  });

  // Modal Comparador
  document.getElementById('s3-compare-btn').addEventListener('click', openCompareModal);
  document.getElementById('close-compare-btn').addEventListener('click', closeCompareModal);
  document.getElementById('compare-overlay').addEventListener('click', closeCompareModal);
}

// Arranque inicial
document.addEventListener('DOMContentLoaded', () => {
  initEvents();
  updateCartUI();
  renderS1Products();
  renderS1Markets();
  renderS1Orders();
  renderS2Offers();
  renderS2Products();
  renderS2Markets();
  renderS3All();
});
