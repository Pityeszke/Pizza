// Pizza rendelő - csak a JS rész
const pizzaData = {
  sizes: [
    { id: 1, nev: 'Kicsi', meret: 'S', ar: 0 },
    { id: 2, nev: 'Közepes', meret: 'M', ar: 800 },
    { id: 3, nev: 'Nagy', meret: 'L', ar: 1500 }
  ],
  basePrice: 2000,
  sauces: [
    { id: 1, nev: 'Paradicsomos', ar: 300 },
    { id: 2, nev: 'Tejfölös', ar: 400 }
  ],
  toppings: [
    { id: 1, nev: 'Sajt', ar: 500 },
    { id: 2, nev: 'Sonka', ar: 600 },
    { id: 3, nev: 'Gomba', ar: 450 }
  ]
};

// Kibővíti a body-t egy egyszerű rendelő felülettel
function buildUI() {
  const container = document.createElement('div');
  container.className = 'pizza-app';

  const title = document.createElement('h2');
  title.textContent = 'Pizza rendelés';
  container.appendChild(title);

  // Sizes (radio)
  container.appendChild(createSectionTitle('Méret (válassz egyet)'));
  const sizesWrap = document.createElement('div');
  pizzaData.sizes.forEach(s => {
    const id = `size-${s.id}`;
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'size';
    input.value = s.id;
    input.id = id;
    input.addEventListener('change', updatePrice);
    label.htmlFor = id;
    label.textContent = `${s.nev} (+${s.ar} Ft)`;
    label.prepend(input);
    sizesWrap.appendChild(label);
  });
  container.appendChild(sizesWrap);

  // Sauces (radio)
  container.appendChild(createSectionTitle('Szósz (válassz egyet)'));
  const saucesWrap = document.createElement('div');
  pizzaData.sauces.forEach(s => {
    const id = `sauce-${s.id}`;
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'sauce';
    input.value = s.id;
    input.id = id;
    input.addEventListener('change', updatePrice);
    label.htmlFor = id;
    label.textContent = `${s.nev} (+${s.ar} Ft)`;
    label.prepend(input);
    saucesWrap.appendChild(label);
  });
  container.appendChild(saucesWrap);

  // Toppings (checkboxes)
  container.appendChild(createSectionTitle('Feltétek (több választható)'));
  const toppingsWrap = document.createElement('div');
  pizzaData.toppings.forEach(t => {
    const id = `top-${t.id}`;
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = 'topping';
    input.value = t.id;
    input.id = id;
    input.addEventListener('change', updatePrice);
    label.htmlFor = id;
    label.textContent = `${t.nev} (+${t.ar} Ft)`;
    label.prepend(input);
    toppingsWrap.appendChild(label);
  });
  container.appendChild(toppingsWrap);

  // Quantity
  container.appendChild(createSectionTitle('Darabszám'));
  const qtyWrap = document.createElement('div');
  const qtyInput = document.createElement('input');
  qtyInput.type = 'number';
  qtyInput.min = '1';
  qtyInput.value = '1';
  qtyInput.id = 'pizza-qty';
  qtyInput.addEventListener('input', updatePrice);
  qtyWrap.appendChild(qtyInput);
  container.appendChild(qtyWrap);

  // Price display
  const priceBox = document.createElement('div');
  priceBox.id = 'price-box';
  priceBox.textContent = 'Várható ár: 0 Ft';
  container.appendChild(priceBox);

  // Order button
  const orderBtn = document.createElement('button');
  orderBtn.textContent = 'Megrendelés';
  orderBtn.type = 'button';
  orderBtn.addEventListener('click', placeOrder);
  container.appendChild(orderBtn);

  // Summary area
  const summary = document.createElement('div');
  summary.id = 'order-summary';
  container.appendChild(summary);

  document.body.prepend(container);
  updatePrice();
}

function createSectionTitle(text) {
  const el = document.createElement('h4');
  el.textContent = text;
  return el;
}

function getSelectedSize() {
  const sel = document.querySelector('input[name="size"]:checked');
  if (!sel) return null;
  const id = Number(sel.value);
  return pizzaData.sizes.find(s => s.id === id) || null;
}

function getSelectedSauce() {
  const sel = document.querySelector('input[name="sauce"]:checked');
  if (!sel) return null;
  const id = Number(sel.value);
  return pizzaData.sauces.find(s => s.id === id) || null;
}

function getSelectedToppings() {
  const nodes = Array.from(document.querySelectorAll('input[name="topping"]:checked'));
  return nodes.map(n => pizzaData.toppings.find(t => t.id === Number(n.value))).filter(Boolean);
}

function getQty() {
  const el = document.getElementById('pizza-qty');
  const v = Number(el ? el.value : 1);
  return isNaN(v) || v < 1 ? 1 : Math.floor(v);
}

function calculateTotal() {
  const size = getSelectedSize();
  const sauce = getSelectedSauce();
  const toppings = getSelectedToppings();
  const qty = getQty();

  let unit = pizzaData.basePrice;
  if (size) unit += size.ar;
  if (sauce) unit += sauce.ar;
  if (toppings.length) unit += toppings.reduce((s, t) => s + (t.ar || 0), 0);

  return { unitPrice: unit, total: unit * qty };
}

function updatePrice() {
  const box = document.getElementById('price-box');
  if (!box) return;
  const { unitPrice, total } = calculateTotal();
  box.textContent = `Egységár: ${unitPrice} Ft — Összesen: ${total} Ft`;
}

function placeOrder() {
  const size = getSelectedSize();
  if (!size) {
    alert('Kérlek válassz méretet!');
    return;
  }

  const sauce = getSelectedSauce();
  const toppings = getSelectedToppings();
  const qty = getQty();
  const { unitPrice, total } = calculateTotal();

  const summary = document.getElementById('order-summary');
  summary.innerHTML = '';

  const h = document.createElement('h3');
  h.textContent = 'Rendelés összegzés';
  summary.appendChild(h);

  const ul = document.createElement('ul');
  const liSize = document.createElement('li');
  liSize.textContent = `Méret: ${size.nev}`;
  ul.appendChild(liSize);

  const liSauce = document.createElement('li');
  liSauce.textContent = `Szósz: ${sauce ? sauce.nev : '—'}`;
  ul.appendChild(liSauce);

  const liTops = document.createElement('li');
  liTops.textContent = `Feltétek: ${toppings.length ? toppings.map(t => t.nev).join(', ') : '—'}`;
  ul.appendChild(liTops);

  const liQty = document.createElement('li');
  liQty.textContent = `Darabszám: ${qty}`;
  ul.appendChild(liQty);

  const liPrice = document.createElement('li');
  liPrice.textContent = `Egységár: ${unitPrice} Ft — Összesen: ${total} Ft`;
  ul.appendChild(liPrice);

  summary.appendChild(ul);
  const ok = document.createElement('div');
  ok.textContent = 'Köszönjük! A rendelés rögzítve.';
  summary.appendChild(ok);
}

// Init
document.addEventListener('DOMContentLoaded', buildUI);
