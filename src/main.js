import './styles/main.css';
import { IMAGES, SPICE_LOGO_SRC, TIP_QR_SRC } from './assets/media.js';
import {
  STORAGE_KEY as key,
  catalog,
  spiceDishes,
  teDesc,
  stages,
  methods,
  types,
  roles,
  homes,
  navs,
  pairings,
  recipes,
  labelPages,
  winLines
} from './data/catalog.js';

const $ = (s) => document.querySelector(s);
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const round = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

const paths = {
  overview: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  orders: 'M5 3h14v18l-3-2-4 2-4-2-3 2z M8 8h8 M8 12h6',
  tables: 'M3 7h18v5H3z M5 12v8 M19 12v8 M8 4h8',
  menu: 'M4 4v6q0 3 3 3t3-3V4 M7 4v17 M19 21V3q-5 2-5 9h5',
  stock: 'm3 7 9-4 9 4-9 4z M3 7v10l9 4 9-4V7 M12 11v10',
  team: 'M15 20v-2a5 5 0 0 0-10 0v2 M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 4q5 2 2 6 M18 14q4 1 3 6',
  growth: 'M3 18l6-6 4 3 8-10 M15 5h6v6',
  report: 'M4 20V4 M4 20h17 M8 16v-4 M13 16V6 M18 16v-7',
  settings: 'M4 7h16 M4 17h16 M9 4v6 M15 14v6',
  bell: 'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4z M10 20q2 2 4 0',
  moon: 'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12',
  role: 'M3 4h18v15H3z M7 9h7 M7 13h4',
  store: 'M3 10l2-6h14l2 6q-2 3-5 0-2 3-4 0-2 3-4 0-3 3-5 0 M5 12v8h14v-8 M9 20v-5h5v5',
  plus: 'M12 5v14 M5 12h14',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v6l4 2',
  rupee: 'M5 5h14 M5 9h14 M10 5q8 7-4 8l8 7',
  wallet: 'M3 6h17v14H3z M3 6l14-3v3 M15 11h6v5h-6z',
  fire: 'M13 2q1 5-3 9-2-1-2-4-8 11 3 14 13 0 7-13-1 4-3 4 1-5-2-10',
  bag: 'M4 7h16l1 14H3z M8 8V6a4 4 0 0 1 8 0v2',
  close: 'M5 5l14 14 M19 5L5 19',
  hamb: 'M3 6h18 M3 12h18 M3 18h18',
  calendar: 'M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16',
  plate: 'M3 8l9-4 9 4-9 4z M3 12l9 4 9-4 M3 16l9 4 9-4',
  chat: 'M3 4h18v13H9l-5 4v-4H3z',
  qr: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M15 14v4h6v3 M19 13h2',
  star: 'm12 3 3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z'
};

const ic = (k) =>
  '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="' + (paths[k] || paths.plate) + '"/></svg>';

const btn = (label, js, style = '', icon = '') =>
  '<button class="btn ' + style + '" onclick="' + js + '">' + (icon ? ic(icon) : '') + esc(label) + '</button>';

const badge = (s) =>
  '<span class="badge ' +
  ({
    Preparing: 'amber',
    New: 'blue',
    Cleaning: 'amber',
    Occupied: 'amber',
    Cancelled: 'red',
    Paid: 'gray',
    Served: 'gray',
    Low: 'red'
  }[s] || '') +
  '">' +
  esc(s) +
  '</span>';

const blank = (s) => '<div class="empty">' + esc(s) + '</div>';

const table = (heads, rows) =>
  '<div class="scroll"><table><thead><tr>' +
  heads.map((h) => '<th>' + esc(h) + '</th>').join('') +
  '</tr></thead><tbody>' +
  rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') +
  '</tbody></table></div>';

const form = (name, body, submit) =>
  '<form onsubmit="event.preventDefault();submitForm(\'' +
  name +
  '\',this)">' +
  body +
  '<button class="btn primary">' +
  esc(submit) +
  '</button></form>';

const field = (label, name, value = '', type = 'text', extra = 'required maxlength="80"') =>
  '<label>' +
  esc(label) +
  '<input type="' +
  type +
  '" name="' +
  name +
  '" value="' +
  esc(value) +
  '" ' +
  extra +
  '></label>';

const opts = (items, val) =>
  items
    .map((x) => {
      const [v, n] = Array.isArray(x) ? x : [x, x];
      return '<option value="' + esc(v) + '" ' + (String(v) === String(val) ? 'selected' : '') + '>' + esc(n) + '</option>';
    })
    .join('');

const select = (label, name, items, val) =>
  '<label>' + esc(label) + '<select name="' + name + '">' + opts(items, val) + '</select></label>';

let toastTimer;
function notify(s) {
  const t = $('#toast');
  const host = $('#modal').open ? $('#modal') : document.body;
  host.append(t);
  t.textContent = s;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.textContent = '';
    document.body.append(t);
  }, 3300);
}

function dialog(title, html) {
  const d = $('#modal');
  if ($('#toast') && d.contains($('#toast'))) document.body.append($('#toast'));
  d.innerHTML =
    '<div class="panelHead"><h2>' +
    esc(title) +
    '</h2><button class="iconbtn" aria-label="Close" onclick="closeDialog()">' +
    ic('close') +
    '</button></div>' +
    html;
  if (!d.open) d.showModal();
}

function closeDialog() {
  const t = $('#toast');
  if (t) document.body.append(t);
  $('#modal').close();
}

$('#modal').addEventListener('click', (e) => {
  if (e.target === $('#modal')) {
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog();
  }
});

const dayStart = (offset = 0) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return +d;
};
const datefmt = (n, op) => new Date(n).toLocaleDateString('en-IN', op);
const timefmt = (n) => new Date(n).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
const sum = (a, f) => a.reduce((n, x) => n + f(x), 0);

function lineFor(m, q = 1, note = '') {
  return { mid: m.id, name: m.name, te: m.te, cat: m.cat, price: m.price, cost: m.cost, q, note, img: m.img };
}

function totals(o) {
  const sub = round(sum(o.lines, (l) => l.price * l.q));
  const discount = round((sub * (+o.discount || 0)) / 100);
  const net = round(sub - discount);
  const tax = round((net * o.gst) / 100);
  return { sub, discount, net, tax, total: round(net + tax) };
}

function seed() {
  const menu = catalog.slice(0, 8).map(([name, te, cat, price, img, veg, desc], i) => ({
    id: i + 1,
    name,
    te,
    cat,
    price,
    img,
    veg: !!veg,
    desc,
    available: true,
    cost: Math.round(price * 0.32)
  }));
  const orders = [];
  let id = 1000;
  const now = Date.now();
  const names = ['Asha Rao', 'Ravi Kumar', 'Meera Shah', 'Nikhil Reddy', 'Sai Priya', 'Arjun Das'];
  let rng = 1147;
  const rand = () => (rng = (rng * 16807) % 2147483647) / 2147483647;

  for (let d = 59; d >= 0; d--) {
    const start = dayStart(-d);
    const end = d ? dayStart(1 - d) : now;
    const entries = d ? 13 + Math.floor(rand() * 18) : Math.max(1, Math.ceil((22 * (now - start)) / 864e5));
    for (let j = 0; j < entries; j++) {
      const hour = 9 + rand() * 13.5;
      const t = d ? start + hour * 36e5 : start + (end - start) * ((j + 0.3) / entries);
      const mid = Math.floor(rand() ** 1.55 * menu.length);
      const o = {
        id: ++id,
        time: Math.floor(t),
        paidAt: Math.floor(t),
        name: names[j % 6],
        table: (j % 10) + 1,
        type: types[j % 5 === 0 ? 1 : 0],
        status: 'Paid',
        gst: 5,
        discount: 0,
        lines: [lineFor(menu[mid], 1 + Math.floor(rand() * 3)), lineFor(menu[3 + (j % 2)])],
        method: methods[Math.floor(rand() * 3)],
        split: 1
      };
      if (o.type !== 'Dine-in') o.table = 0;
      orders.push(o);
    }
  }

  for (let j = 0; j < 8; j++) {
    orders.push({
      id: ++id,
      time: now - (8 - j) * 150000,
      name: names[j % 6],
      table: [1, 3, 5, 7, 8, 9, 0, 0][j],
      type: j < 6 ? 'Dine-in' : types[j - 5],
      status: stages[j % 4],
      gst: 5,
      discount: 0,
      lines: [lineFor(menu[j], (j % 3) + 1), lineFor(menu[(j + 2) % 8])],
      priority: j === 0
    });
  }

  return {
    v: 4,
    brand: 'Spice Arena',
    location: 'Hyderabad',
    gst: 5,
    pos: true,
    orders,
    menu,
    seq: id,
    tables: Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      clean: i === 11,
      reserved: i === 3 || i === 9,
      staff: i % 2 ? 'Kiran' : 'Anjali',
      seats: i % 3 === 0 ? 6 : 4
    })),
    requests: [{ id: 1, table: 5, type: 'Water', done: false }],
    stock: [
      ['Basmati rice', 18, 12, 'kg'],
      ['Paneer', 2.5, 4, 'kg'],
      ['Coffee beans', 3, 2, 'kg'],
      ['Milk', 6, 8, 'L'],
      ['Mango pulp', 5, 3, 'kg']
    ].map(([name, qty, min, unit], i) => ({ id: i + 1, name, qty, min, unit })),
    waste: [],
    staff: [
      ['Anjali', 'Waiter'],
      ['Kiran', 'Waiter'],
      ['Fatima', 'Kitchen'],
      ['Dev', 'Cashier']
    ].map(([name, r], i) => ({ id: i + 1, name, role: r, enabled: true })),
    feedback: [{ name: 'Meera Shah', rating: 5, text: 'The dosa arrived crisp and hot.', time: now - 90 * 60000 }],
    points: 40,
    reward: false,
    marketing: true,
    reviewAuto: true,
    autoReport: true,
    reports: [],
    messages: [],
    guestIds: [],
    cart: [],
    lang: 'English',
    session: null
  };
}

let db;
try {
  db = JSON.parse(localStorage.getItem(key));
  if (!db || db.v !== 4) db = seed();
} catch {
  db = seed();
}

let storageWarning = false;
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(db));
  } catch {
    storageWarning = true;
    notify('Browser storage is unavailable. Changes last for this session.');
  }
}
save();

let role = 'Owner';
let page = 'Overview';
let period = 'Day';
let category = 'All';
let search = '';
let vegOnly = false;
let station = 'All';
let kitchenCat = 'All';
let stageFilter = 'Active';
let editing = null;
let staffBasket = [];
let draftTarget = null;
let theme = 'light';
let paymentDays = 7;
let game;

try {
  theme = localStorage.getItem(key + '.theme') || 'light';
} catch {
  theme = 'light';
}
document.body.classList.toggle('dark', theme === 'dark');

const active = (o) => stages.includes(o.status);
const occupied = (t) => db.orders.some((o) => o.table === t && active(o));
const stateOf = (t) => (occupied(t.id) ? 'Occupied' : t.clean ? 'Cleaning' : t.reserved ? 'Reserved' : 'Available');
const order = (id) => db.orders.find((o) => o.id === Number(id));
const getM = (id) => db.menu.find((m) => m.id === Number(id));
const where = (o) => (o.table ? 'Table ' + String(o.table).padStart(2, '0') : o.type);

const L = (en, te) => (role === 'Customer' && db.lang === 'తెలుగు' ? te : en);
const displayName = (m) => L(m.name, m.te || m.name);

function go(dest) {
  page = dest;
  search = '';
  category = 'All';
  vegOnly = false;
  stageFilter = 'Active';
  document.body.classList.remove('navOpen');
  render();
  window.scrollTo(0, 0);
}

function switchRole(r) {
  role = r;
  go(homes[r]);
}

function themeToggle() {
  theme = theme === 'light' ? 'dark' : 'light';
  document.body.classList.toggle('dark', theme === 'dark');
  try {
    localStorage.setItem(key + '.theme', theme);
  } catch {
    // ignore storage failures
  }
}

function render() {
  upgradeSpice();
  normalizeTables();
  seedDemoActivity();
  document.documentElement.lang = role === 'Customer' && db.lang === 'తెలుగు' ? 'te' : 'en';
  const name = esc(db.brand);
  const curr = L(page, labelPages[page] || page);

  $('#side').innerHTML =
    '<div class="brand"><img class="spiceLogo" alt="Spice Arena Restaurant and Café" src="' +
    SPICE_LOGO_SRC +
    '"></div><div class="venue"><span class="venue-icon">' +
    ic('store') +
    '</span><div>' +
    name +
    '<small>' +
    esc(db.location) +
    '</small></div></div>' +
    navs[role]
      .map(
        ([g, links]) =>
          '<div class="navgroup">' +
          esc(g) +
          '</div>' +
          links
            .map(
              ([p, i]) =>
                '<button class="navbtn ' +
                (p === page ? 'active' : '') +
                '" onclick="go(\'' +
                p +
                '\')">' +
                ic(i) +
                esc(L(p, labelPages[p] || p)) +
                (p === 'Orders' && role === 'Owner' ? '<b>' + db.orders.filter(active).length + '</b>' : '') +
                '</button>'
            )
            .join('')
      )
      .join('') +
    '<div class="asideFoot"><span class="demo"><i class="dot"></i> Demo workspace</span></div>';

  $('#top').innerHTML =
    '<div class="row"><button aria-label="Navigation" class="iconbtn mobileNav" onclick="document.body.classList.toggle(\'navOpen\')">' +
    ic('hamb') +
    '</button><div class="crumb">' +
    ic('store') +
    '<span>Workspace &nbsp; / &nbsp;</span><strong>' +
    esc(curr) +
    '</strong></div></div><div class="actions"><label class="switcher">' +
    ic('role') +
    '<select aria-label="Switch role" onchange="switchRole(this.value)">' +
    opts(
      roles.map((r) => [r, { Owner: 'Owner / Admin', Kitchen: 'Kitchen Staff' }[r] || r]),
      role
    ) +
    '</select></label><button class="iconbtn" aria-label="Toggle dark mode" onclick="themeToggle()">' +
    ic('moon') +
    '</button><button class="iconbtn" aria-label="Notifications" onclick="notices()">' +
    ic('bell') +
    '</button><span class="avatar">' +
    esc(role.slice(0, 2).toUpperCase()) +
    '</span></div>';

  draw();
}

function head(title, descr = '', actions = '', k = '') {
  return (
    '<div class="pagehead"><div><div class="kicker">' +
    esc(k || role + ' workspace') +
    '</div><h1>' +
    esc(title) +
    '</h1>' +
    (descr ? '<p>' + esc(descr) + '</p>' : '') +
    '</div><div class="actions">' +
    actions +
    '</div></div>'
  );
}

function draw() {
  const screens = {
    Overview: overview,
    'Digital menu': customerMenu,
    'My orders': myOrders,
    Rewards: rewards,
    Games: games,
    Orders: ordersScreen,
    'Floor plan': floor,
    'Service requests': requests,
    'Kitchen display': kitchen,
    'Served tickets': kitchen,
    'Billing desk': cashier,
    'Payment summary': paymentSummary,
    'Split bills': splitBills,
    Inventory: inventory,
    'Menu manager': menuManager,
    Team: team,
    'Growth studio': growth,
    Settings: settings,
    Reports: reports
  };
  $('#main').innerHTML = (screens[page] || overview)();
  if (storageWarning) {
    $('#main').insertAdjacentHTML('afterbegin', '<div class="callout mb">Session-only mode · Browser storage is unavailable.</div>');
  }
}

function commit(message) {
  save();
  render();
  if (message) notify(message);
}

function changePeriod(v) {
  period = v;
  draw();
}

const seg = () =>
  '<div class="seg" aria-label="Reporting period">' +
  ['Day', 'Week', 'Month']
    .map((p) => '<button aria-pressed="' + (period === p) + '" class="' + (period === p ? 'on' : '') + '" onclick="changePeriod(\'' + p + '\')">' + p + '</button>')
    .join('') +
  '</div>';

const selectedDays = () => ({ Day: 1, Week: 7, Month: 30 }[period]);
const paid = (start, end = Date.now() + 1) => db.orders.filter((o) => o.status === 'Paid' && o.paidAt >= start && o.paidAt < end);
const sales = (os) => round(sum(os, (o) => totals(o).net));
const gross = (os) => round(sum(os, (o) => totals(o).total));
const rank = (os) => {
  const r = {};
  os.forEach((o) =>
    o.lines.forEach((l) => {
      const x = (r[l.mid] ||= { ...l, units: 0, revenue: 0 });
      x.units += l.q;
      x.revenue += l.q * l.price * (1 - o.discount / 100);
    })
  );
  return Object.values(r).sort((a, b) => b.units - a.units || b.revenue - a.revenue);
};

function reportRecord(offset = 0) {
  const start = dayStart(offset);
  const end = dayStart(offset + 1);
  const os = paid(start, end);
  return { date: datefmt(start), sales: sales(os), n: os.length, total: gross(os), time: Date.now() };
}

function updateDaily() {
  if (!db.autoReport) return;
  const r = reportRecord();
  const i = db.reports.findIndex((x) => x.date === r.date);
  if (i < 0) db.reports.unshift(r);
  else db.reports[i] = r;
}
updateDaily();
save();

function photo(l) {
  return '<img src="' + (IMAGES[l.img] || IMAGES.paneer) + '" alt="' + esc(l.name) + '">';
}

function chartData() {
  const days = selectedDays();
  const n = days === 1 ? 8 : days === 7 ? 7 : 10;
  const start = dayStart(1 - days);
  const prior = dayStart(1 - days * 2);
  const step = (days * 864e5) / n;
  const points = Array.from({ length: n }, (_, i) => ({
    label:
      days === 1
        ? String(i * 3).padStart(2, '0') + ':00'
        : datefmt(start + i * step, days === 7 ? { weekday: 'short' } : { day: 'numeric', month: 'short' }),
    a: 0,
    b: 0
  }));
  paid(prior, dayStart(1)).forEach((o) => {
    const current = o.paidAt >= start;
    const i = Math.min(n - 1, Math.floor((o.paidAt - (current ? start : prior)) / step));
    if (points[i]) points[i][current ? 'a' : 'b'] += totals(o).net;
  });
  return points;
}

function chart() {
  const p = chartData();
  const max = Math.max(100, ...p.flatMap((d) => [d.a, d.b]));
  const scale = Math.ceil(max / 500) * 500;
  const W = 620;
  const H = 175;
  const left = 47;
  const right = 14;
  const base = 143;
  const px = (i) => left + (i * (W - left - right)) / (p.length - 1);
  const py = (v) => base - (v / scale) * 118;

  function path(k) {
    let s = 'M' + px(0) + ' ' + py(p[0][k]);
    for (let i = 1; i < p.length; i++) {
      const mid = (px(i - 1) + px(i)) / 2;
      s += ' C' + mid + ' ' + py(p[i - 1][k]) + ' ' + mid + ' ' + py(p[i][k]) + ' ' + px(i) + ' ' + py(p[i][k]);
    }
    return s;
  }

  return (
    '<div class="panel"><div class="panelHead"><div><h2>Sales performance</h2><p>Net sales across the selected period</p></div>' +
    seg() +
    '</div><div class="legend"><span><i></i>This period</span><span><i class="prev"></i>Previous period</span></div><svg class="chart" viewBox="0 0 ' +
    W +
    ' ' +
    H +
    '" preserveAspectRatio="none" role="group" aria-label="Sales comparison chart"><defs><linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#83b776" stop-opacity=".37"/><stop offset="1" stop-color="#83b776" stop-opacity=".04"/></linearGradient></defs>' +
    [0, 1, 2, 3]
      .map((i) => {
        const y = py((scale * i) / 3);
        return (
          '<path d="M' +
          left +
          ' ' +
          y +
          'H' +
          (W - right) +
          '" stroke="var(--line)" stroke-dasharray="3 5"/><text x="0" y="' +
          (y + 4) +
          '" fill="var(--mute)" font-size="12">' +
          (i ? '₹' + ((scale * i) / 3000).toFixed(1) + 'k' : '₹0') +
          '</text>'
        );
      })
      .join('') +
    '<path d="' +
    path('a') +
    ' L' +
    px(p.length - 1) +
    ' ' +
    base +
    ' H' +
    left +
    'Z" fill="url(#shade)"/><path d="' +
    path('b') +
    '" fill="none" stroke="#bd904d" stroke-width="2" stroke-dasharray="5 5"/><path d="' +
    path('a') +
    '" fill="none" stroke="#518258" stroke-width="3"/>' +
    p
      .map(
        (d, i) =>
          '<g tabindex="0" role="button" aria-label="' +
          esc(d.label + ' ' + money(d.a)) +
          '" onfocus="chartTip(' +
          i +
          ')" onmouseover="chartTip(' +
          i +
          ')" onclick="chartTip(' +
          i +
          ')"><circle cx="' +
          px(i) +
          '" cy="' +
          py(d.a) +
          '" r="12" fill="transparent"/><circle cx="' +
          px(i) +
          '" cy="' +
          py(d.a) +
          '" r="3.2" fill="#518258" stroke="var(--card)"/><text x="' +
          px(i) +
          '" y="166" text-anchor="middle" fill="var(--mute)" font-size="11">' +
          d.label +
          '</text></g>'
      )
      .join('') +
    '</svg><div id="chartTip" class="charttip">Select a point for sales details</div></div>'
  );
}

function chartTip(i) {
  const d = chartData()[i];
  $('#chartTip').textContent = d.label + ' · ' + money(d.a) + ' this period · ' + money(d.b) + ' previous period';
}

function metric(label, value, context, icon) {
  return (
    '<div class="card metric"><div class="row spread"><span class="metricTitle">' +
    label +
    '</span><span class="metricIcon">' +
    ic(icon) +
    '</span></div><div class="metricNum">' +
    value +
    '</div><small>' +
    context +
    '</small></div>'
  );
}

const newOrderBtn = () => btn('New order', 'startStaffOrder()', 'primary', 'plus');

function overview() {
  const today = paid(dayStart());
  const all = db.orders.filter((o) => o.time >= dayStart() && o.status !== 'Cancelled');
  const busy = db.tables.filter((t) => occupied(t.id)).length;
  const best = rank(paid(dayStart(1 - selectedDays()))).slice(0, 4);
  return (
    head(
      'Service overview',
      'A view of your sales, tables and kitchen.',
      btn('Floor plan', "go('Floor plan')", '', 'tables') + newOrderBtn(),
      datefmt(Date.now(), { weekday: 'long', day: 'numeric', month: 'long' })
    ) +
    '<div class="cards">' +
    metric('Net sales', money(sales(today)), today.length + ' settled bills today', 'rupee') +
    metric('Orders today', all.length, db.orders.filter(active).length + ' currently open', 'bag') +
    metric(
      'Tables occupied',
      busy + '<span style="font-size:.55em;color:var(--mute)"> / ' + db.tables.length + '</span>',
      Math.round((busy / db.tables.length) * 100) + '% occupancy',
      'tables'
    ) +
    metric('Average bill', money(today.length ? round(gross(today) / today.length) : 0), 'Per settled bill today', 'wallet') +
    '</div><div class="chartrow">' +
    chart() +
    '<section class="panel"><div class="panelHead"><div><h2>Popular dishes</h2><p>' +
    { Day: 'Portions sold today', Week: 'Portions sold in the last 7 days', Month: 'Portions sold in the last 30 days' }[period] +
    '</p></div>' +
    ic('menu') +
    '</div>' +
    (best.length
      ? best
          .map(
            (m) =>
              '<div class="dish">' +
              photo(m) +
              '<div><strong>' +
              esc(m.name) +
              '</strong><small>' +
              esc(m.cat) +
              '</small></div><b>' +
              m.units +
              ' <small>sold</small></b></div>'
          )
          .join('')
      : blank('Sales will appear after the first payment.')) +
    '</section></div><section class="panel"><div class="panelHead"><div><h2>Recent orders</h2><p>Latest activity across all service channels</p></div>' +
    btn('View all orders', "go('Orders')") +
    '</div>' +
    ordersTable([...db.orders].sort((a, b) => b.time - a.time).slice(0, 6)) +
    '</section>'
  );
}

function ordersTable(list) {
  return list.length
    ? table(
        ['Order', 'Customer', 'Service', 'Time', 'Amount', 'Status'],
        list.map((o) => [
          '<button class="link" onclick="showOrder(' + o.id + ')">#' + o.id + '</button>',
          esc(o.name),
          esc(where(o)),
          timefmt(o.time),
          money(totals(o).total),
          badge(o.status)
        ])
      )
    : blank('No orders match this view.');
}

function statusSelect() {
  return (
    '<select aria-label="Order status" onchange="setStageFilter(this.value)">' +
    opts(['Active', 'All', 'New', 'Preparing', 'Ready', 'Served', 'Paid', 'Cancelled'], stageFilter) +
    '</select>'
  );
}

function queryBox(hint) {
  return (
    '<input id="search" aria-label="' +
    esc(hint) +
    '" placeholder="' +
    esc(hint) +
    '" value="' +
    esc(search) +
    '" oninput="setSearch(this.value,this.selectionStart)">'
  );
}

function refreshSearch(pos) {
  draw();
  const el = $('#search');
  if (el) {
    el.focus();
    el.setSelectionRange(pos, pos);
  }
}

function ordersScreen() {
  const list = [...db.orders]
    .reverse()
    .filter(
      (o) =>
        (stageFilter === 'All' || (stageFilter === 'Active' ? active(o) : o.status === stageFilter)) &&
        ('#' + o.id + ' ' + o.name + ' ' + where(o)).toLowerCase().includes(search.toLowerCase())
    );
  return (
    head('Orders', 'Track tickets from placement to settlement.', newOrderBtn()) +
    '<div class="panel"><div class="filters">' +
    queryBox('Search order, guest or table') +
    statusSelect() +
    '</div>' +
    ordersTable(list.slice(0, 200)) +
    (list.length > 200 ? '<p>Showing the latest 200 matching orders.</p>' : '') +
    '</div>'
  );
}

function menuManager() {
  const list = db.menu.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()));
  return (
    head('Menu manager', 'Changes appear in the customer menu immediately.', btn('Add dish', 'editDish(0)', 'primary', 'plus')) +
    '<section class="panel"><div class="filters">' +
    queryBox('Search dishes') +
    '</div>' +
    table(
      ['Dish', 'Category', 'Selling price', 'Availability', 'Manage'],
      list.map((m) => [
        '<div class="row"><img style="width:38px;height:38px;object-fit:cover;border-radius:8px" src="' +
          (IMAGES[m.img] || IMAGES.paneer) +
          '">' +
          esc(m.name) +
          '</div>',
        esc(m.cat),
        money(m.price),
        btn(m.available ? 'Available' : 'Sold out', 'toggleDish(' + m.id + ')', 'subtle'),
        btn('Edit', 'editDish(' + m.id + ')')
      ])
    ) +
    '</section>'
  );
}

function toggleDish(id) {
  const m = getM(id);
  m.available = !m.available;
  commit('Menu availability updated');
}

function editDish(id) {
  editing = id;
  const m = getM(id) || { name: '', te: '', price: 100, cost: 30, cat: 'Mains', img: 'paneer', desc: '', veg: true };
  dialog(
    id ? 'Edit dish' : 'Add dish',
    form(
      'dish',
      field('Dish name', 'name', m.name) +
        field('Telugu name', 'te', m.te, 'text', 'maxlength="80"') +
        field('Description', 'desc', m.desc, 'text', 'maxlength="180"') +
        '<div class="grid2">' +
        field('Price (₹)', 'price', m.price, 'number', 'min="1" max="99999" step=".01" required') +
        field('Food cost (₹)', 'cost', m.cost, 'number', 'min="0" max="99999" step=".01" required') +
        '</div>' +
        select('Category', 'cat', ['Starters', 'Mains', 'Tiffins', 'Drinks', 'Desserts', 'Breads'], m.cat) +
        select(
          'Photo',
          'img',
          catalog.map((x) => [x[4], x[0]]),
          m.img
        ) +
        select(
          'Diet',
          'veg',
          [
            ['yes', 'Vegetarian'],
            ['no', 'Non vegetarian']
          ],
          m.veg ? 'yes' : 'no'
        ),
      'Save dish'
    ) + (id ? '<div class="mt">' + btn('Delete dish', 'confirmDeleteDish(' + id + ')', 'danger') + '</div>' : '')
  );
}

function confirmDeleteDish(id) {
  dialog(
    'Delete this dish?',
    '<p>Existing orders keep their item and price history.</p><div class="actions mt">' +
      btn('Keep dish', 'closeDialog()') +
      btn('Delete dish', 'removeDish(' + id + ')', 'danger') +
      '</div>'
  );
}

function removeDish(id) {
  db.menu = db.menu.filter((m) => m.id !== id);
  closeDialog();
  commit('Dish removed from the menu');
}

function inventory() {
  return (
    head('Inventory', 'Tracked recipe ingredients are deducted when the kitchen accepts a ticket. Negative balances flag stock discrepancies.') +
    '<section class="panel mb"><div class="panelHead"><h2>Ingredient stock</h2>' +
    badge(db.stock.filter((s) => s.qty < s.min).length + ' low stock') +
    '</div>' +
    table(
      ['Ingredient', 'Available', 'Alert below', 'Stock level', 'Action'],
      db.stock.map((s) => [esc(s.name), s.qty + ' ' + s.unit, s.min + ' ' + s.unit, badge(s.qty < s.min ? 'Low' : 'Healthy'), btn('Adjust', 'adjustStock(' + s.id + ')')])
    ) +
    '</section><section class="panel"><h2>Food waste log</h2>' +
    (db.waste.length
      ? table(
          ['Ingredient', 'Quantity', 'Reason', 'Date'],
          db.waste.slice().reverse().map((w) => [esc(w.name), w.qty + ' ' + w.unit, esc(w.reason), datefmt(w.time)])
        )
      : blank('Record a waste adjustment to start the log.')) +
    '</section>'
  );
}

function adjustStock(id) {
  editing = id;
  const s = db.stock.find((x) => x.id === id);
  dialog(
    s.name,
    form(
      'stock',
      select('Movement', 'kind', ['Restock', 'Food waste']) +
        field('Quantity (' + s.unit + ')', 'qty', 1, 'number', 'min=".01" step=".01" max="99999" required') +
        field('Reason or supplier', 'reason', '', 'text', 'maxlength="120" required'),
      'Save adjustment'
    )
  );
}

function team() {
  return (
    head('Team & permissions', 'Assign a workspace and enable staff for service.', btn('Add staff', 'editStaff(0)', 'primary', 'plus')) +
    '<section class="panel">' +
    table(
      ['Team member', 'Role', 'Workspace permissions', 'Assignment status', 'Manage'],
      db.staff.map((s) => [
        esc(s.name),
        s.role,
        { Waiter: 'Tables, requests, service', Kitchen: 'Tickets and preparation', Cashier: 'Billing and settlement' }[s.role],
        badge(s.enabled ? 'Available' : 'Off shift'),
        btn('Edit', 'editStaff(' + s.id + ')')
      ])
    ) +
    '<p class="meta">Demo role permissions control available screens. The presentation switcher can explore every role.</p></section>'
  );
}

function editStaff(id) {
  editing = id;
  const s = db.staff.find((x) => x.id === id) || { name: '', role: 'Waiter', enabled: true };
  dialog(
    'Staff profile',
    form(
      'staff',
      field('Name', 'name', s.name) +
        select('Role', 'role', ['Waiter', 'Kitchen', 'Cashier'], s.role) +
        select('Shift availability', 'enabled', ['On shift', 'Off shift'], s.enabled ? 'On shift' : 'Off shift'),
      'Save profile'
    )
  );
}

function reports() {
  const os = paid(dayStart(1 - selectedDays()));
  const net = sales(os);
  const cost = round(sum(os, (o) => sum(o.lines, (l) => l.cost * l.q)));
  const cats = {};
  rank(os).forEach((x) => (cats[x.cat] = (cats[x.cat] || 0) + x.revenue));
  return (
    head('Business reports', 'Review sales, ingredient cost estimates and daily summaries.', seg()) +
    '<div class="cards">' +
    metric('Net sales', money(net), 'After discounts, before GST', 'rupee') +
    metric('Food cost', money(cost), 'Menu cost estimates', 'stock') +
    metric('Gross profit', money(round(net - cost)), 'Before overhead expenses', 'growth') +
    metric('Gross margin', (net ? (((net - cost) / net) * 100).toFixed(1) : 0) + '%', 'For selected period', 'report') +
    '</div><div class="grid2 wide"><section class="panel"><h2>Category performance</h2>' +
    table(
      ['Category', 'Net sales'],
      Object.entries(cats)
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => [esc(k), money(v)])
    ) +
    '</section><section class="panel"><h2>Daily sales reports</h2><p>' +
    (db.autoReport ? 'Updates when a payment is recorded while the demo is open.' : 'Automatic reporting is paused.') +
    '</p>' +
    table(
      ['Date', 'Paid bills', 'Net sales'],
      db.reports.slice(0, 14).map((r) => [esc(r.date), r.n, money(r.sales)])
    ) +
    '<div class="actions mt">' +
    btn('Export period CSV', 'exportSales()') +
    '</div></section></div>'
  );
}

function download(content, name, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportSales() {
  const os = paid(dayStart(1 - selectedDays()));
  download(
    'Order ID,Net sales,GST,Total,Method\n' +
      os.map((o) => [o.id, totals(o).net, totals(o).tax, totals(o).total, o.method].join(',')).join('\n'),
    'passline-sales.csv',
    'text/csv'
  );
  notify('Sales report exported');
}

function settings() {
  return (
    head('Restaurant settings', 'Configure the brand, billing setup and demo workspace.') +
    '<div class="grid2 wide"><div class="panel"><h2 class="mb">Restaurant profile</h2>' +
    form(
      'settings',
      field('Restaurant name', 'brand', db.brand) +
        field('Location', 'location', db.location) +
        field('Default demo GST (%)', 'gst', db.gst, 'number', 'min="0" max="30" step=".01" required') +
        select(
          'Billing setup',
          'pos',
          [
            ['on', 'Spice Arena POS'],
            ['off', 'Existing restaurant billing software']
          ],
          db.pos ? 'on' : 'off'
        ),
      'Save settings'
    ) +
    '</div><div class="panel"><h2>Demo data</h2><p>Reset clears local orders, payments, feedback and settings and restores the sample restaurant.</p>' +
    btn('Reset demo data', 'resetPrompt()', 'danger') +
    '</div></div>'
  );
}

function resetPrompt() {
  dialog(
    'Reset demo data?',
    '<p>This replaces changes in this browser with the original sample restaurant.</p><div class="actions mt">' +
      btn('Keep my data', 'closeDialog()') +
      btn('Reset demo', 'resetDemo()', 'danger') +
      '</div>'
  );
}

function resetDemo() {
  db = seed();
  updateDaily();
  save();
  closeDialog();
  period = 'Day';
  switchRole('Owner');
  notify('Sample restaurant restored');
}

const language = () =>
  '<select aria-label="Customer language" onchange="setLang(this.value)">' + opts(['English', 'తెలుగు'], db.lang) + '</select>';

function customerMenu() {
  const t = db.session;
  const visible = db.menu.filter(
    (m) =>
      (category === 'All' || m.cat === category) &&
      (!vegOnly || m.veg) &&
      (m.name + ' ' + m.te).toLowerCase().includes(search.toLowerCase())
  );
  return (
    '<div class="customerHero" style="--hero:url(' +
    IMAGES.biryani +
    ')">' +
    head(
      L(db.brand, db.brand),
      L('Order from the kitchen and follow your meal to the table.', 'మీకు నచ్చిన వంటకాలను ఎంచుకుని ఆర్డర్ చేయండి.'),
      language() +
        btn(L('Games', 'ఆటలు'), "go('Games')") +
        btn(L('Cart', 'కార్ట్') + ' (' + sum(db.cart, (x) => x.q) + ')', 'openCart()', 'primary', 'bag'),
      L('Customer menu', 'వినియోగదారు మెనూ')
    ) +
    '</div><div class="panel mb"><div class="row spread"><div class="row">' +
    ic('qr') +
    '<div><h3>' +
    esc(t ? (t.table ? L('Table ', 'టేబుల్ ') + t.table : L('Takeaway', 'పార్సిల్')) : L('Start your visit', 'మీ సందర్శన ప్రారంభించండి')) +
    '</h3><small>' +
    esc(t ? t.name : L('Choose a table QR or order for pickup.', 'టేబుల్ QR లేదా పార్సిల్ ఎంచుకోండి.')) +
    '</small></div></div><div class="actions">' +
    btn(t ? L('Change visit', 'మార్చండి') : L('Scan table QR', 'టేబుల్ QR స్కాన్'), 'visitModal()', 'subtle', 'qr') +
    btn(L('Takeaway', 'పార్సిల్'), "visitModal('Takeaway')") +
    '</div></div></div>' +
    (t?.table
      ? '<div class="actions mb">' +
        btn(L('Waiter', 'వెయిటర్'), 'waiterHelp()', 'primary', 'bell') +
        btn(L('Request water', 'నీరు కావాలి'), "makeRequest('Water')", 'subtle') +
        btn(L('Leave a tip', 'టిప్ ఇవ్వండి'), 'tipPhoto()', '', 'qr') +
        btn(L('Split bill calculator', 'బిల్లు విభజించండి'), 'splitCalculator()') +
        '</div>'
      : '') +
    '<div class="filters">' +
    queryBox(L('Search the menu', 'వంటకం వెతకండి')) +
    ['All', ...new Set(db.menu.map((m) => m.cat))]
      .map(
        (c) =>
          '<button class="chip ' +
          (category === c ? 'on' : '') +
          '" onclick="setCategory(this.dataset.cat)" data-cat="' +
          esc(c) +
          '">' +
          esc(catName(c)) +
          '</button>'
      )
      .join('') +
    '<button class="chip ' +
    (vegOnly ? 'on' : '') +
    '" onclick="toggleVegOnly()">' +
    L('Veg only', 'శాకాహారం') +
    '</button></div><div class="menuGrid">' +
    visible
      .map(
        (m) =>
          '<article class="panel menuItem" style="padding:0">' +
          photo(m) +
          '<div class="menuBody"><small>' +
          esc(catName(m.cat)) +
          ' · ' +
          (m.veg ? L('Veg', 'శాకాహారం') : L('Non veg', 'మాంసాహారం')) +
          '</small><h3>' +
          esc(displayName(m)) +
          '</h3><p>' +
          esc(L(m.desc, teDesc[m.img] || m.desc)) +
          '</p><div class="row spread"><b>' +
          money(m.price) +
          '</b>' +
          (m.available ? btn(L('Add', 'చేర్చండి'), 'customize(' + m.id + ')', 'subtle', 'plus') : badge(L('Sold out', 'అయిపోయింది'))) +
          '</div></div></article>'
      )
      .join('') +
    '</div>' +
    (!visible.length ? blank(L('No dishes match your filters.', 'వంటకాలు ఏవీ లేవు.')) : '')
  );
}

const catName = (c) =>
  L(
    c,
    {
      All: 'అన్నీ',
      Starters: 'స్టార్టర్స్',
      Mains: 'ప్రధాన వంటకాలు',
      Tiffins: 'టిఫిన్లు',
      Drinks: 'పానీయాలు',
      Desserts: 'స్వీట్లు',
      Breads: 'రొట్టెలు'
    }[c] || c
  );

function visitModal(type = 'Dine-in') {
  const free = db.tables.filter((t) => !t.clean && !t.reserved);
  if (type === 'Dine-in' && !free.length) return notify(L('No tables available for QR ordering', 'QR ఆర్డర్ కోసం టేబుళ్లు లేవు'));
  dialog(
    type === 'Dine-in' ? L('Simulate a table scan', 'టేబుల్ స్కాన్ డెమో') : L('Direct takeaway', 'నేరుగా పార్సిల్'),
    (type === 'Dine-in'
      ? '<div class="row mb"><div class="qr" aria-hidden="true">' +
        ic('qr') +
        '</div><small>' +
        L('Demo QR · Pick the table shown on your tent card.', 'డెమో QR · మీ టేబుల్ నంబర్ ఎంచుకోండి.') +
        '</small></div>'
      : '') +
      form(
        'visit',
        '<input type="hidden" name="type" value="' +
          type +
          '">' +
          field(L('Guest name', 'మీ పేరు'), 'name', db.session?.name || '') +
          (type === 'Dine-in'
            ? select(
                L('Table', 'టేబుల్'),
                'table',
                free.map((t) => [t.id, L('Table ', 'టేబుల్ ') + t.id]),
                db.session?.table || 2
              )
            : ''),
        L('Start ordering', 'ఆర్డర్ ప్రారంభించండి')
      )
  );
}

function customize(id) {
  const m = getM(id);
  if (!m?.available) return notify('Dish is unavailable');
  editing = id;
  dialog(
    displayName(m),
    form(
      'cartItem',
      '<div class="row spread"><span>' +
        esc(catName(m.cat)) +
        '</span><b>' +
        money(m.price) +
        '</b></div>' +
        field(L('Quantity', 'సంఖ్య'), 'q', 1, 'number', 'min="1" max="25" required') +
        field(L('Kitchen notes', 'వంటగదికి సూచనలు'), 'note', '', 'text', 'maxlength="120" placeholder="' + L('e.g. less spicy', 'ఉదా. కారం తక్కువ') + '"'),
      L('Add to cart', 'కార్ట్‌లో చేర్చండి')
    )
  );
}

function cartStep(i, d) {
  const l = db.cart[i];
  if (!l) return;
  l.q = Math.max(0, Math.min(25, l.q + d));
  if (!l.q) db.cart.splice(i, 1);
  save();
  draw();
  openCart();
}

function openCart() {
  const subtotal = sum(db.cart, (l) => l.price * l.q);
  const offer = [...db.cart.map((l) => getM(pairings[l.mid])), ...db.menu.filter((m) => m.cat === 'Drinks')].find(
    (m) => m?.available && !db.cart.some((l) => l.mid === m.id)
  );
  const o = { lines: db.cart, gst: db.gst, discount: db.reward ? 10 : 0 };
  const t = totals(o);
  dialog(
    L('Your cart', 'మీ కార్ట్'),
    db.cart.length
      ? db.cart
          .map(
            (l, i) =>
              '<div class="line row spread"><div><strong>' +
              esc(displayName(l)) +
              '</strong><small style="display:block">' +
              esc(l.note) +
              '</small>' +
              money(l.price * l.q) +
              '</div><div class="actions">' +
              btn('−', 'cartStep(' + i + ',-1)') +
              l.q +
              btn('+', 'cartStep(' + i + ',1)') +
              '</div></div>'
          )
          .join('') +
          (offer
            ? '<div class="callout mt"><b>' +
              L('Pair it with', 'దీనితో పాటు') +
              ' ' +
              esc(displayName(offer)) +
              '</b><div class="row spread">' +
              money(offer.price) +
              btn(L('Add pairing', 'కార్ట్‌లో చేర్చండి'), 'addPair(' + offer.id + ')') +
              '</div></div>'
            : '') +
          '<div class="line">' +
          L('Subtotal', 'ఉపమొత్తం') +
          ' ' +
          money(subtotal) +
          (db.reward ? ' · 10% ' + L('reward discount', 'రివార్డ్ తగ్గింపు') : '') +
          '</div><div class="line row spread"><b>' +
          L('Total including demo GST', 'డెమో GST తో మొత్తం') +
          '</b><b>' +
          money(t.total) +
          '</b></div><div class="actions mt">' +
          btn(
            db.session ? L('Place order', 'ఆర్డర్ చేయండి') : L('Select table or pickup', 'టేబుల్ ఎంచుకోండి'),
            db.session ? 'placeCustomer()' : 'visitModal()',
            'primary'
          ) +
          '</div>'
      : blank(L('Your cart is empty. Add a dish from the menu.', 'మీ కార్ట్ ఖాళీగా ఉంది. మెనూ నుండి చేర్చండి.'))
  );
}

function addPair(id) {
  const m = getM(id);
  if (m?.available) db.cart.push(lineFor(m));
  save();
  draw();
  openCart();
}

function createOrder(lines, visit, discount = 0) {
  if (!lines.length || lines.some((l) => !getM(l.mid)?.available)) {
    throw Error('An item is unavailable. Remove it before placing the order.');
  }
  if (visit.table && db.tables.find((t) => t.id === visit.table)?.clean) {
    throw Error('This table is being cleaned. Choose another table.');
  }
  const o = {
    id: ++db.seq,
    name: visit.name,
    table: visit.table || 0,
    type: visit.type,
    time: Date.now(),
    status: 'New',
    lines: lines.map((l) => ({ ...l })),
    gst: db.gst,
    discount,
    priority: false,
    method: '',
    split: 1
  };
  db.orders.push(o);
  if (o.table) db.tables.find((t) => t.id === o.table).reserved = false;
  return o;
}

function placeCustomer() {
  if (!db.session || !db.cart.length) return;
  try {
    const o = createOrder(db.cart, db.session, db.reward ? 10 : 0);
    db.reward = false;
    db.guestIds.push(o.id);
    db.cart = [];
    save();
    closeDialog();
    go('My orders');
    notify(L('Order sent to the kitchen', 'వంటగదికి ఆర్డర్ పంపబడింది') + ' · #' + o.id);
  } catch (e) {
    notify(e.message);
  }
}

function makeRequest(type) {
  if (!db.session?.table) return visitModal();
  const tableId = db.session.table;
  if (db.requests.some((r) => r.table === tableId && r.type === type && !r.done)) {
    return notify(L('Your request is already with the waiter.', 'మీ అభ్యర్థన ఇప్పటికే వెయిటర్ వద్ద ఉంది.'));
  }
  db.requests.unshift({ id: Date.now(), table: tableId, type, done: false });
  commit(L('Waiter notified', 'వెయిటర్‌కు తెలియజేశారు'));
}

const statusName = (s) =>
  L(s, { New: 'కొత్తది', Preparing: 'తయారవుతోంది', Ready: 'సిద్ధం', Served: 'వడ్డించారు', Paid: 'చెల్లించారు', Cancelled: 'రద్దయింది' }[s] || s);

function myOrders() {
  const orders = [...db.guestIds].reverse().map(order).filter(Boolean);
  return (
    head(
      L('My orders', 'నా ఆర్డర్లు'),
      L('Follow your tickets and open a digital bill after service.', 'ఆర్డర్ స్థితిని చూడండి. వడ్డించిన తర్వాత బిల్లు తెరవండి.'),
      language() +
        btn(L('Split bill', 'బిల్లు విభజించండి'), 'splitCalculator(' + (orders[0]?.id || 0) + ')') +
        (db.session?.table
          ? btn(L('Request water', 'నీరు కావాలి'), "makeRequest('Water')", 'subtle') + btn(L('Waiter', 'వెయిటర్'), 'waiterHelp()', 'primary', 'bell')
          : '') +
        btn(L('Games', 'ఆటలు'), "go('Games')", 'subtle') +
        btn(L('Add more items', 'మరిన్ని చేర్చండి'), "go('Digital menu')", 'primary', 'plus')
    ) +
    '<div class="grid2 wide">' +
    orders
      .map(
        (o) =>
          '<div class="ticket"><div class="row spread"><h2>#' +
          o.id +
          '</h2>' +
          badge(statusName(o.status)) +
          '</div><p>' +
          esc(where(o)) +
          ' · ' +
          timefmt(o.time) +
          '</p>' +
          o.lines.map((l) => '<div>' + l.q + ' × ' + esc(displayName(l)) + '</div>').join('') +
          '<div class="callout mt">' +
          esc(trackText(o)) +
          '</div><div class="actions">' +
          btn(L('Digital bill', 'డిజిటల్ బిల్లు'), 'bill(' + o.id + ')') +
          btn(L('Split bill', 'బిల్లు విభజించండి'), 'splitCalculator(' + o.id + ')') +
          (o.status === 'Paid' && !o.reviewed ? btn(L('Rate your meal', 'అభిప్రాయం ఇవ్వండి'), 'feedbackForm(' + o.id + ')', 'subtle') : '') +
          '</div></div>'
      )
      .join('') +
    '</div>' +
    (!orders.length ? blank(L('Place an order to start tracking your meal.', 'ఆర్డర్ చేసిన తర్వాత స్థితి ఇక్కడ కనిపిస్తుంది.')) : '')
  );
}

function trackText(o) {
  const remain = Math.max(0, 18 - Math.floor((Date.now() - o.time) / 60000));
  return (
    {
      New: L('Kitchen ticket received', 'వంటగదికి ఆర్డర్ చేరింది'),
      Preparing: L('Your meal is being prepared', 'మీ వంటకం తయారవుతోంది'),
      Ready: L('Ready for pickup by your waiter', 'వడ్డించడానికి సిద్ధంగా ఉంది'),
      Served: L('Served · your bill is available', 'వడ్డించారు · బిల్లు సిద్ధం'),
      Paid: L('Payment recorded', 'చెల్లింపు నమోదైంది'),
      Cancelled: L('Ticket cancelled', 'ఆర్డర్ రద్దయింది')
    }[o.status] +
    (stages.indexOf(o.status) >= 0 && stages.indexOf(o.status) < 2
      ? ' · ' + (remain ? L('Estimated ', 'అంచనా ') + remain + L(' min', ' నిమి') : L('Past estimated time', 'అంచనా సమయం దాటింది'))
      : '')
  );
}

function feedbackForm(id) {
  editing = id;
  dialog(
    L('Rate your meal', 'మీ భోజనం ఎలా ఉంది?'),
    form(
      'feedback',
      select(
        L('Rating', 'రేటింగ్'),
        'rating',
        [5, 4, 3, 2, 1].map((i) => [i, '★'.repeat(i)])
      ) + field(L('Your feedback', 'మీ అభిప్రాయం'), 'text', '', 'text', 'required maxlength="250"'),
      L('Send feedback', 'అభిప్రాయం పంపండి')
    )
  );
}

function rewards() {
  return (
    head(
      L('Loyalty rewards', 'లాయల్టీ రివార్డులు'),
      L('This browser holds one demo loyalty account. Earn 1 point per ₹10 of net sales.', 'ప్రతి ₹10 నికర కొనుగోలుకు 1 పాయింట్. ఈ బ్రౌజర్‌లో ఒక డెమో ఖాతా ఉంటుంది.'),
      language()
    ) +
    '<div class="grid2 wide"><div class="card metric"><div class="metricTitle">' +
    L('Your points', 'మీ పాయింట్లు') +
    '</div><div class="metricNum">' +
    db.points +
    '</div></div><div class="panel"><h2>' +
    L('10% off your next order', 'తదుపరి ఆర్డర్‌పై 10% తగ్గింపు') +
    '</h2><p>' +
    L('Redeem 40 points for a reward on your next checkout.', '40 పాయింట్లతో తదుపరి ఆర్డర్‌కు తగ్గింపు పొందండి.') +
    '</p>' +
    btn(db.reward ? L('Reward active', 'రివార్డ్ సిద్ధం') : L('Redeem 40 points', '40 పాయింట్లు వాడండి'), 'redeem()', 'subtle') +
    '</div></div>'
  );
}

function redeem() {
  if (db.reward || db.points < 40) {
    return notify(db.reward ? L('Reward already active', 'రివార్డ్ ఇప్పటికే సిద్ధం') : L('You need 40 points', '40 పాయింట్లు అవసరం'));
  }
  db.points -= 40;
  db.reward = true;
  commit(L('Discount added to your next cart', 'తదుపరి కార్ట్‌కు తగ్గింపు జోడించబడింది'));
}

function floor() {
  if (role === 'Waiter' || role === 'Owner') return waiterMap();
  return (
    head('Floor plan', 'Open a table to view its orders, assign a waiter or update cleaning.', newOrderBtn()) +
    '<div class="filters">' +
    ['All', 'Available', 'Occupied', 'Cleaning']
      .map((s) => '<button class="chip ' + (category === s ? 'on' : '') + '" onclick="setCategory(\'' + s + '\')">' + s + '</button>')
      .join('') +
    '</div><div class="grid3">' +
    db.tables
      .filter((t) => category === 'All' || stateOf(t) === category)
      .map(
        (t) =>
          '<div class="ticket tableTile ' +
          (occupied(t.id) ? 'busy' : '') +
          '"><div class="row spread">' +
          ic('tables') +
          badge(stateOf(t)) +
          '</div><h2 class="mt">Table ' +
          String(t.id).padStart(2, '0') +
          '</h2><p>' +
          t.seats +
          ' seats · ' +
          esc(t.staff || 'Unassigned') +
          '</p>' +
          btn('Manage table', 'manageTable(' + t.id + ')') +
          '</div>'
      )
      .join('') +
    '</div>'
  );
}

function manageTable(id) {
  editing = id;
  const t = db.tables.find((x) => x.id === id);
  const open = db.orders.filter((o) => o.table === id && active(o));
  dialog(
    'Table ' + id,
    '<div class="row mb">' +
      badge(stateOf(t)) +
      '<span>' +
      t.seats +
      ' seats</span></div>' +
      open.map((o) => '<div class="line row spread"><b>#' + o.id + ' · ' + esc(o.name) + '</b>' + btn(o.status, 'showOrder(' + o.id + ')') + '</div>').join('') +
      form(
        'table',
        select('Assigned waiter', 'staff', ['Unassigned', ...db.staff.filter((s) => s.enabled && s.role === 'Waiter').map((s) => s.name)], t.staff) +
          (open.length ? '' : select('Table status', 'status', ['Available', 'Reserved', 'Cleaning'], stateOf(t))),
        'Update table'
      ) +
      (!t.clean ? '<div class="mt">' + btn('Add order', 'startStaffOrder(' + id + ')', 'subtle', 'plus') + '</div>' : '')
  );
}

function notices() {
  const ready = db.orders.filter((o) => o.status === 'Ready');
  const reqs = db.requests.filter((r) => !r.done);
  if (role === 'Customer') {
    return dialog(
      L('Visit updates', 'సందర్శన వివరాలు'),
      db.guestIds.length
        ? db.guestIds
            .slice(-5)
            .reverse()
            .map((id) => {
              const o = order(id);
              return '<div class="line">#' + id + ' · ' + esc(trackText(o)) + '</div>';
            })
            .join('')
        : blank(L('Your order updates appear here.', 'మీ ఆర్డర్ వివరాలు ఇక్కడ కనిపిస్తాయి.'))
    );
  }
  dialog(
    'Service notifications',
    [
      ...ready.map(
        (o) =>
          '<div class="line row spread"><div><b>' +
          esc(where(o)) +
          '</b><br><small>#' +
          o.id +
          ' ready for pickup</small></div>' +
          btn('View ticket', 'showOrder(' + o.id + ')') +
          '</div>'
      ),
      ...reqs.map((r) => '<div class="line"><b>Table ' + r.table + '</b> · ' + esc(r.type) + '</div>')
    ].join('') || blank('All caught up.')
  );
}

function requests() {
  const open = db.requests.filter((r) => !r.done);
  const ready = db.orders.filter((o) => o.status === 'Ready');
  return (
    head('Service requests', 'Handle guest requests and pick up finished dishes.') +
    '<div class="grid2 wide"><div class="panel"><h2>Guest requests</h2>' +
    (open.length
      ? open
          .map(
            (r) =>
              '<div class="line row spread"><div><b>Table ' +
              r.table +
              '</b><small> · ' +
              esc(r.type + (r.note ? ' · ' + r.note : '')) +
              '</small></div>' +
              btn('Complete', 'finishRequest(' + r.id + ')', 'subtle') +
              '</div>'
          )
          .join('')
      : blank('No open guest requests.')) +
    '</div><div class="panel"><h2>Ready for pickup</h2>' +
    (ready.length
      ? ready.map((o) => '<div class="line row spread"><b>#' + o.id + ' · ' + where(o) + '</b>' + btn('Mark served', "advance(" + o.id + ",'Ready')", 'primary') + '</div>').join('')
      : blank('Ready dishes appear here.')) +
    '</div></div>'
  );
}

function finishRequest(id) {
  const r = db.requests.find((x) => x.id === id);
  if (r) r.done = true;
  commit('Service request completed');
}

function startStaffOrder(tableId = 0, id = 0) {
  const o = id ? order(id) : null;
  if (o && o.status !== 'New') return notify('Only new tickets can be edited');
  draftTarget = id;
  staffBasket = o ? o.lines.map((l) => ({ ...l })) : [];
  staffVisit = o
    ? { name: o.name, table: o.table, type: o.type }
    : { name: 'Walk-in guest', table: tableId || db.tables.find((t) => !occupied(t.id) && !t.clean)?.id || 1, type: 'Dine-in' };
  staffForm();
}

let staffVisit = {};
function keepStaffFields() {
  const f = $('#staffForm');
  if (!f) return;
  staffVisit = { name: f.elements.name.value, type: f.elements.type.value, table: +f.elements.table.value };
}

function staffForm() {
  const avail = db.menu.filter((m) => m.available);
  dialog(
    draftTarget ? 'Edit ticket #' + draftTarget : 'New counter order',
    '<form id="staffForm" onsubmit="event.preventDefault();submitStaff()">' +
      field('Guest or pickup name', 'name', staffVisit.name) +
      select('Service channel', 'type', types, staffVisit.type) +
      select(
        'Dine-in table',
        'table',
        db.tables.filter((t) => !t.clean).map((t) => [t.id, 'Table ' + t.id]),
        staffVisit.table
      ) +
      '<div class="callout">Takeaway and delivery tickets go directly to the kitchen without a table.</div><label>Menu item<select id="pickDish">' +
      opts(
        avail.map((m) => [m.id, m.name + ' · ' + money(m.price)]),
        undefined
      ) +
      '</select></label><button class="btn" type="button" onclick="staffAdd()">Add item</button>' +
      staffBasket
        .map(
          (l, i) =>
            '<div class="row spread"><div>' +
            l.q +
            ' × ' +
            esc(l.name) +
            ' <small>' +
            money(l.q * l.price) +
            '</small></div><button type="button" class="link" onclick="staffRemove(' +
            i +
            ')">Remove one</button></div>'
        )
        .join('') +
      '<button class="btn primary">' +
      (draftTarget ? 'Save ticket' : 'Send to kitchen') +
      '</button></form>'
  );
}

function staffAdd() {
  keepStaffFields();
  const m = getM($('#pickDish').value);
  if (!m) return notify('No available dishes');
  const l = staffBasket.find((x) => x.mid === m.id && !x.note);
  if (l) l.q++;
  else staffBasket.push(lineFor(m));
  staffForm();
}

function staffRemove(i) {
  keepStaffFields();
  if (--staffBasket[i].q <= 0) staffBasket.splice(i, 1);
  staffForm();
}

function submitStaff() {
  keepStaffFields();
  if (!staffBasket.length) return notify('Add at least one item');
  if (staffVisit.type !== 'Dine-in') staffVisit.table = 0;
  try {
    if (draftTarget) {
      const o = order(draftTarget);
      if (!o || o.status !== 'New') throw Error('Ticket has moved to preparation');
      if (staffBasket.some((l) => !getM(l.mid)?.available)) throw Error('Remove unavailable items');
      Object.assign(o, staffVisit, { lines: staffBasket.map((l) => ({ ...l })) });
      if (o.table) db.tables.find((t) => t.id === o.table).reserved = false;
    } else createOrder(staffBasket, staffVisit);
    closeDialog();
    commit(draftTarget ? 'Ticket updated' : 'Order sent to kitchen');
  } catch (e) {
    notify(e.message);
  }
}

function useIngredients(o) {
  if (o.stockPosted) return;
  for (const l of o.lines) {
    for (const [id, qty] of recipes[catalog[l.mid - 1]?.[4]] || []) {
      const s = db.stock.find((x) => x.id === id);
      if (s) s.qty = round(s.qty - qty * l.q);
    }
  }
  o.stockPosted = true;
}

function advance(id, expected) {
  const o = order(id);
  const i = stages.indexOf(expected);
  if (!o || o.status !== expected || i < 0 || i >= 3) return notify('Ticket has already changed');
  if (expected === 'New') useIngredients(o);
  o.status = stages[i + 1];
  o.updated = Date.now();
  if ($('#modal').open) closeDialog();
  commit(o.status === 'Ready' ? 'Dish ready · waiter notified' : 'Ticket marked ' + o.status.toLowerCase());
}

function showOrder(id) {
  const o = order(id);
  if (!o) return;
  const canKitchen = role === 'Kitchen' || role === 'Owner';
  const canWait = role === 'Waiter' || role === 'Owner';
  dialog(
    'Order #' + id,
    '<div class="row spread">' +
      badge(o.status) +
      '<b>' +
      esc(where(o)) +
      '</b></div><p class="mt">' +
      esc(o.name) +
      ' · ' +
      timefmt(o.time) +
      '</p>' +
      o.lines
        .map((l) => '<div class="line row spread"><div>' + l.q + ' × ' + esc(l.name) + '<small style="display:block">' + esc(l.note) + '</small></div>' + money(l.q * l.price) + '</div>')
        .join('') +
      '<div class="actions mt">' +
      (o.status === 'New' && canKitchen ? btn('Accept ticket', "advance(" + id + ",'New')", 'primary') : '') +
      (o.status === 'Preparing' && canKitchen ? btn('Mark ready', "advance(" + id + ",'Preparing')", 'primary') : '') +
      (o.status === 'Ready' && canWait ? btn('Mark served', "advance(" + id + ",'Ready')", 'primary') : '') +
      (o.status === 'New' && ['Owner', 'Waiter', 'Cashier'].includes(role)
        ? btn('Edit order', 'startStaffOrder(0,' + id + ')') + btn('Cancel ticket', 'cancelPrompt(' + id + ')', 'danger')
        : '') +
      (['Served', 'Paid'].includes(o.status) && ['Cashier', 'Owner'].includes(role) ? btn('View bill', 'bill(' + id + ')', 'primary') : '') +
      '</div>'
  );
}

function cancelPrompt(id) {
  dialog(
    'Cancel ticket #' + id + '?',
    '<p>This removes the new ticket from the kitchen queue.</p><div class="actions mt">' +
      btn('Keep ticket', 'showOrder(' + id + ')') +
      btn('Cancel order', 'cancelOrder(' + id + ')', 'danger') +
      '</div>'
  );
}

function cancelOrder(id) {
  const o = order(id);
  if (o?.status === 'New') {
    o.status = 'Cancelled';
    if (o.discount === 10 && db.guestIds.includes(id)) db.points += 40;
  }
  closeDialog();
  commit('Ticket cancelled');
}

const stationOf = (l) => (l.cat === 'Drinks' ? 'Beverage' : l.cat === 'Breads' ? 'Tandoor' : l.cat === 'Desserts' ? 'Dessert' : 'Hot kitchen');
const elapsed = (o) => Math.max(0, Math.floor((Date.now() - o.time) / 60000));

function kitchen() {
  const served = page === 'Served tickets';
  const list = db.orders
    .filter(
      (o) =>
        (served ? o.status === 'Served' : ['New', 'Preparing', 'Ready'].includes(o.status)) &&
        o.lines.some((l) => (station === 'All' || stationOf(l) === station) && (kitchenCat === 'All' || l.cat === kitchenCat))
    )
    .sort((a, b) => Number(!!b.priority) - Number(!!a.priority) || a.time - b.time);

  return (
    head(served ? 'Served tickets' : 'Kitchen display', 'Kitchen order tickets grouped by service stage. Timers update every minute.') +
    '<div class="filters"><label>Kitchen station<select onchange="setStation(this.value)">' +
    opts(['All', 'Hot kitchen', 'Tandoor', 'Beverage', 'Dessert'], station) +
    '</select></label><label>Food category<select onchange="setKitchenCat(this.value)">' +
    opts(['All', ...new Set(db.menu.map((m) => m.cat))], kitchenCat) +
    '</select></label></div><div class="' +
    (served ? 'grid3 wide' : 'board') +
    '">' +
    (served
      ? list.map(kot).join('') || blank('No served tickets.')
      : ['New', 'Preparing', 'Ready']
          .map(
            (s) =>
              '<div class="lane"><h3>' +
              s +
              ' · ' +
              list.filter((o) => o.status === s).length +
              '</h3><div class="stack">' +
              (list.filter((o) => o.status === s).map(kot).join('') || blank('No tickets')) +
              '</div></div>'
          )
          .join('')) +
    '</div>'
  );
}

function kot(o) {
  const min = elapsed(o);
  return (
    '<article class="ticket"><div class="row spread"><h3>' +
    esc(where(o)) +
    '</h3><small>KOT #' +
    o.id +
    '</small></div><div class="row mt">' +
    badge(min > 18 && ['New', 'Preparing'].includes(o.status) ? 'Delayed · ' + min + ' min' : min + ' min') +
    (o.priority ? badge('Priority') : '') +
    '</div><div class="line">' +
    o.lines
      .map((l) => '<div><b>' + l.q + ' × ' + esc(l.name) + '</b><small style="display:block">' + esc(stationOf(l) + (l.note ? ' · ' + l.note : '')) + '</small></div>')
      .join('') +
    '</div><div class="actions">' +
    (o.status === 'New'
      ? btn('Accept ticket', "advance(" + o.id + ",'New')", 'primary')
      : o.status === 'Preparing'
      ? btn('Mark ready', "advance(" + o.id + ",'Preparing')", 'primary')
      : badge(o.status === 'Ready' ? 'Waiter notified' : 'Served')) +
    (['New', 'Preparing'].includes(o.status) ? btn(o.priority ? 'Clear priority' : 'Prioritise', 'priority(' + o.id + ')') : '') +
    '</div></article>'
  );
}

function priority(id) {
  const o = order(id);
  o.priority = !o.priority;
  commit('Ticket priority updated');
}

function cashier() {
  const ready = db.orders.filter((o) => o.status === 'Served');
  const others = db.orders.filter((o) => ['New', 'Preparing', 'Ready'].includes(o.status));
  return (
    head(
      db.pos ? 'Billing desk' : 'External billing handoff',
      db.pos
        ? 'Open a served ticket to issue a bill and record a demo payment.'
        : 'Copy the item summary into your existing POS, then record its receipt reference here.',
      newOrderBtn()
    ) +
    '<div class="panel mb"><div class="panelHead"><h2>' +
    (db.pos ? 'Ready to bill' : 'Ready for handoff') +
    '</h2>' +
    badge(ready.length + ' open') +
    '</div>' +
    (ready.length
      ? ready
          .map(
            (o) =>
              '<div class="line row spread"><div><b>' +
              esc(where(o)) +
              ' · #' +
              o.id +
              '</b><small style="display:block">' +
              esc(o.name) +
              '</small></div><div class="actions"><b>' +
              money(totals(o).total) +
              '</b>' +
              btn(db.pos ? 'Generate bill' : 'Open handoff', 'bill(' + o.id + ')', 'primary') +
              '</div></div>'
          )
          .join('')
      : blank('Served tickets will appear here.')) +
    '</div><div class="panel"><div class="panelHead"><h2>In service</h2></div>' +
    ordersTable(others) +
    '</div>'
  );
}

function parts(total, n) {
  const p = Math.round(total * 100);
  const base = Math.floor(p / n);
  return Array.from({ length: n }, (_, i) => (base + (i < p % n ? 1 : 0)) / 100);
}

function bill(id) {
  const o = order(id);
  if (!o) return;
  const t = totals(o);
  const settled = o.status === 'Paid';
  const payable = o.status === 'Served';
  const ps = o.payments || [];
  const n = o.split || 1;
  const oldBill = settled && !ps.length;
  const shares = parts(t.total, n);
  const number = ps.length;
  const canPay = payable && (db.pos || role !== 'Customer');
  const ext = !db.pos;
  const locked = ps.length || settled;

  const invoice =
    '<div class="receipt"><h3>' +
    esc(db.brand) +
    '</h3><small>' +
    esc(db.location) +
    ' · ' +
    esc(where(o)) +
    ' · #' +
    o.id +
    '</small>' +
    o.lines.map((l) => '<div class="row spread line"><span>' + l.q + ' × ' + esc(displayName(l)) + '</span><b>' + money(l.q * l.price) + '</b></div>').join('') +
    '<p>' +
    L('Subtotal', 'ఉపమొత్తం') +
    ' ' +
    money(t.sub) +
    ' · ' +
    L('Discount', 'తగ్గింపు') +
    ' ' +
    money(t.discount) +
    '</p><p>' +
    L('Demo GST', 'డెమో GST') +
    ' (' +
    o.gst +
    '%) ' +
    money(t.tax) +
    '</p><div class="row spread line total"><span>' +
    L('Total', 'మొత్తం') +
    '</span>' +
    money(t.total) +
    '</div>' +
    (locked || n > 1
      ? shares
          .map(
            (s, i) =>
              '<div class="line row spread"><span>' +
              L('Share', 'భాగం') +
              ' ' +
              (i + 1) +
              ' · ' +
              money(s) +
              '</span>' +
              badge(ps[i] ? ps[i].method : oldBill ? o.method : L('Due', 'బకాయి')) +
              '</div>'
          )
          .join('')
      : '') +
    (o.external ? '<small>External receipt ' + esc(o.external) + '</small>' : '') +
    '</div>';

  dialog(
    ext && !settled ? L('Billing handoff', 'బిల్లు వివరాలు') : L('Digital bill', 'డిజిటల్ బిల్లు'),
    invoice +
      '<div class="actions mt">' +
      btn(L('Print preview', 'ప్రింట్ ప్రివ్యూ'), 'window.print()') +
      (ext ? btn('Export item summary', 'exportBill(' + id + ')') : '') +
      '</div>' +
      (!settled && !payable
        ? '<div class="callout mt">' + L('Payment opens when the waiter marks this order served.', 'వడ్డించిన తర్వాత చెల్లింపు అందుబాటులో ఉంటుంది.') + '</div>'
        : '') +
      (payable && !locked
        ? '<div class="noprint mt"><label>' +
          L('Split equally', 'సమాన భాగాలు') +
          '<select onchange="setSplit(' +
          id +
          ',this.value)">' +
          opts(
            [1, 2, 3, 4, 5, 6].map((v) => [v, v + ' × ' + L('share', 'భాగం')]),
            n
          ) +
          '</select></label>' +
          (role !== 'Customer' ? btn('Adjust GST / discount', 'adjustBill(' + id + ')') : '') +
          '</div>'
        : '') +
      (canPay
        ? '<div class="callout mt">' +
          (ext
            ? 'Demo handoff · Enter the payment already recorded in the restaurant POS.'
            : L('Simulated payment · No money is transferred.', 'డెమో చెల్లింపు · డబ్బు బదిలీ కాదు.')) +
          '</div>' +
          form(
            'payment',
            '<input type="hidden" name="id" value="' +
              id +
              '"><input type="hidden" name="share" value="' +
              number +
              '">' +
              select(L('Payment method', 'చెల్లింపు విధానం'), 'method', methods) +
              (ext ? field('External receipt number', 'ref', o.external || '') : '') +
              (n > 1 ? '<b>' + L('Share', 'భాగం') + ' ' + (number + 1) + ' / ' + n + '</b>' : ''),
            L('Record payment', 'చెల్లింపును నమోదు చేయండి') + ' · ' + money(shares[number])
          )
        : payable && ext
        ? '<div class="callout mt">' + L('Please settle at the restaurant counter.', 'దయచేసి కౌంటర్ వద్ద చెల్లించండి.') + '</div>'
        : '') +
      (settled ? '<div class="actions mt">' + badge(L('Paid', 'చెల్లించారు')) + btn('WhatsApp receipt preview', "messagePreview('Receipt'," + id + ')') + '</div>' : '')
  );
}

function setSplit(id, n) {
  const o = order(id);
  if (o.status !== 'Served' || o.payments?.length) return;
  o.split = Math.max(1, Math.min(6, +n));
  save();
  bill(id);
}

function adjustBill(id) {
  const o = order(id);
  if (o.status !== 'Served' || o.payments?.length) return;
  editing = id;
  dialog(
    'Adjust bill',
    form(
      'billEdit',
      field('Demo GST (%)', 'gst', o.gst, 'number', 'min="0" max="30" step=".01" required') +
        field('Discount (%)', 'discount', o.discount, 'number', 'min="0" max="100" step=".01" required'),
      'Recalculate bill'
    )
  );
}

function exportBill(id) {
  const o = order(id);
  const t = totals(o);
  download(
    db.brand +
      '\nTicket #' +
      id +
      ' · ' +
      where(o) +
      '\n' +
      o.lines.map((l) => l.q + ' × ' + l.name + ' = ' + money(l.q * l.price)).join('\n') +
      '\nDiscount ' +
      money(t.discount) +
      '\nGST ' +
      money(t.tax) +
      '\nTotal ' +
      money(t.total),
    'ticket-' + id + '.txt',
    'text/plain'
  );
  notify('Billing handoff exported');
}

function settle(f) {
  const o = order(f.id);
  const ps = o?.payments || [];
  if (!o || o.status !== 'Served' || ps.length !== +f.share) return notify('This bill has changed. Reopen the ticket.');
  const amount = parts(totals(o).total, o.split || 1)[ps.length];
  o.payments = ps;
  o.payments.push({ method: f.method, amount, time: Date.now(), ref: f.ref || '' });
  if (f.ref) o.external = f.ref;
  if (o.payments.length === (o.split || 1)) {
    o.status = 'Paid';
    o.paidAt = Date.now();
    o.method = [...new Set(o.payments.map((p) => p.method))].join(' + ');
    if (o.table && !occupied(o.table)) db.tables.find((t) => t.id === o.table).clean = true;
    if (db.guestIds.includes(o.id)) db.points += Math.floor(totals(o).net / 10);
    if (db.reviewAuto) db.messages.unshift({ type: 'Review request', id: o.id, time: Date.now() });
    updateDaily();
  }
  save();
  render();
  bill(o.id);
  notify(o.status === 'Paid' ? L('Payment settled · dashboard updated', 'చెల్లింపు పూర్తయింది') : L('Share recorded', 'భాగం నమోదైంది'));
}

function paymentSummary() {
  const start = dayStart(1 - paymentDays);
  const os = paid(start);
  const by = Object.fromEntries(methods.map((m) => [m, 0]));
  db.orders.forEach((o) => {
    if (o.payments?.length) o.payments.filter((p) => p.time >= start).forEach((p) => (by[p.method] += p.amount));
    else if (o.status === 'Paid' && o.paidAt >= start) by[o.method] += totals(o).total;
  });
  return (
    head(
      'Payment summary',
      'Tender receipts include recorded shares of open bills.',
      '<select aria-label="Payment period" onchange="setPaymentDays(this.value)">' +
        opts(
          [
            [1, 'Today'],
            [7, 'Last 7 days'],
            [30, 'Last 30 days']
          ],
          paymentDays
        ) +
        '</select>'
    ) +
    '<div class="cards">' +
    methods.map((m) => metric(m, money(round(by[m])), 'Selected payment period', 'wallet')).join('') +
    metric('Settled sales', money(sales(os)), 'Excluding demo GST', 'rupee') +
    '</div><div class="panel"><h2 class="mb">Settled receipts</h2>' +
    ordersTable([...os].reverse()) +
    '</div>'
  );
}

function insights() {
  const os = paid(dayStart(-6));
  const top = rank(os)[0];
  const low = db.stock.filter((x) => x.qty < x.min);
  const delayed = db.orders.filter((o) => ['New', 'Preparing'].includes(o.status) && elapsed(o) > 18);
  return [
    top ? top.name + ' led the last seven days with ' + top.units + ' portions. Feature it alongside a drink in the customer menu.' : 'Record sales to identify a leading dish.',
    low.length ? 'Reorder ' + low.map((x) => x.name).join(', ') + '. These ingredients are below their stock thresholds.' : 'All tracked ingredients are above their reorder levels.',
    delayed.length ? delayed.length + ' open kitchen ticket(s) have exceeded the 18 minute estimate. Review their priority.' : 'All open kitchen tickets are within the 18 minute estimate.'
  ];
}

function growth() {
  const average = db.feedback.length ? sum(db.feedback, (x) => x.rating) / db.feedback.length : 0;
  return (
    head('Growth studio', 'Explore sales recommendations, loyalty rewards and guest feedback.') +
    growthOverview() +
    '<div class="grid2 wide"><section class="panel"><div class="panelHead"><h2>Business insights</h2>' +
    badge('AI demo') +
    '</div><p>Local rules generate these recommendations from your sales and service data.</p>' +
    insights().map((x) => '<div class="line">' + esc(x) + '</div>').join('') +
    '</section><section class="panel"><div class="panelHead"><h2>Guest messages</h2>' +
    badge('Preview only') +
    '</div><p>Preview a promotional message or review invitation for your restaurant.</p><div class="actions">' +
    btn('Preview offer', "messagePreview('Promotion')", 'subtle') +
    btn('Review message', "messagePreview('Review request')") +
    '</div><h3 class="mt">Automation settings</h3>' +
    [
      ['marketing', 'Promotional previews'],
      ['reviewAuto', 'Review prompt after payment'],
      ['autoReport', 'Daily sales report']
    ]
      .map(([k, v]) => '<div class="line row spread"><span>' + v + '</span>' + btn(db[k] ? 'On' : 'Off', "toggleSetting('" + k + "')", db[k] ? 'subtle' : '') + '</div>')
      .join('') +
    '</section><section class="panel"><h2>Ratings & feedback</h2><p>Average ' +
    average.toFixed(1) +
    ' / 5 · ' +
    db.feedback.length +
    ' reviews</p>' +
    db.feedback
      .slice(0, 8)
      .map((f) => '<div class="line"><b>' + esc(f.name) + '</b> · ' + f.rating + '/5<br>' + esc(f.text) + '</div>')
      .join('') +
    '</section><section class="panel"><h2>Offers & loyalty</h2><p>Customers see pairings such as masala dosa with filter coffee and paneer with garlic naan. They can add the suggested item, collect points on settled orders and redeem 40 points for 10% off.</p>' +
    btn('Explore customer rewards', 'exploreRewards()', 'subtle') +
    '<h3 class="mt">Prepared messages</h3>' +
    (db.messages
      .slice(0, 5)
      .map(
        (m) =>
          '<div class="line row spread"><span>' +
          esc(m.type) +
          (m.id ? ' · #' + m.id : '') +
          '</span>' +
          btn('View', "messagePreview('" + m.type + "'," + (m.id || 0) + ')') +
          '</div>'
      )
      .join('') || '<small>Settled tickets generate review previews when enabled.</small>') +
    '</section></div>'
  );
}

function toggleSetting(k) {
  db[k] = !db[k];
  if (k === 'autoReport') updateDaily();
  commit('Automation setting saved');
}

function messagePreview(type, id = 0) {
  if (type === 'Promotion' && !db.marketing) return notify('Enable promotional previews first');
  const o = order(id);
  const txt =
    type === 'Receipt' && o
      ? 'Thank you, ' + o.name + '! Your receipt #' + id + ' at ' + db.brand + ' totals ' + money(totals(o).total) + '. Payment recorded via ' + o.method + '.'
      : type === 'Review request'
      ? 'Thank you for visiting ' + db.brand + (o ? ', ' + o.name : '') + '! How was your meal? Open My orders and choose Rate your meal.'
      : 'A treat from ' + db.brand + '! Redeem 40 loyalty points for 10% off your next order. Explore today’s menu for a drink to pair with your meal.';
  dialog(
    'WhatsApp message preview',
    '<div class="callout mb">Simulation · No message is sent.</div><div class="ticket"><h3>' +
      esc(db.brand) +
      '</h3><p>' +
      esc(txt) +
      '</p></div>' +
      (type === 'Promotion' ? '<div class="actions mt">' + btn('Save offer preview', 'savePromo()', 'primary') + '</div>' : '')
  );
}

function savePromo() {
  db.messages.unshift({ type: 'Promotion', time: Date.now() });
  closeDialog();
  commit('Promotional preview saved');
}

function submitForm(kind, formEl) {
  if (!formEl.reportValidity()) return;
  const f = Object.fromEntries(new FormData(formEl));
  for (const k in f) if (typeof f[k] === 'string') f[k] = f[k].trim();
  if (('name' in f && !f.name) || ('brand' in f && (!f.brand || !f.location)) || ('reason' in f && !f.reason) || ('text' in f && !f.text) || ('ref' in f && !f.ref)) {
    return notify('Enter a value before saving');
  }
  if (kind === 'waiterHelp') {
    if (!db.session?.table) return;
    const tbl = db.session.table;
    if (db.requests.some((r) => r.table === tbl && r.type === f.type && (r.note || '') === f.note && !r.done)) {
      return notify(L('Request already sent', 'అభ్యర్థన ఇప్పటికే పంపబడింది'));
    }
    db.requests.unshift({ id: Date.now(), table: tbl, type: f.type, note: f.note, done: false });
    closeDialog();
    return commit(L('Waiter notified', 'వెయిటర్‌కు తెలియజేశారు'));
  }
  if (kind === 'reviewLink') {
    if (!f.url) {
      db.googleReviewUrl = '';
      closeDialog();
      return commit('Google review link cleared');
    }
    try {
      const url = new URL(f.url);
      if (
        url.protocol !== 'https:' ||
        !['g.page', 'maps.app.goo.gl', 'maps.google.com', 'www.google.com', 'google.com', 'search.google.com', 'business.google.com'].includes(url.hostname)
      ) {
        throw Error();
      }
      db.googleReviewUrl = url.href;
    } catch {
      return notify('Paste an HTTPS Google review or Business Profile link');
    }
    closeDialog();
    return commit('Google review link saved');
  }
  if (kind === 'payment') return settle(f);
  if (kind === 'billEdit') {
    const o = order(editing);
    if (!o || o.status !== 'Served' || o.payments?.length) return notify('Bill is locked');
    o.gst = +f.gst;
    o.discount = +f.discount;
    save();
    draw();
    return bill(o.id);
  }
  if (kind === 'visit') {
    db.session = { name: f.name, type: f.type, table: f.type === 'Dine-in' ? Number(f.table) : 0 };
    closeDialog();
    commit(L('Visit started', 'సందర్శన ప్రారంభమైంది'));
    if (db.cart.length) openCart();
    return;
  }
  if (kind === 'cartItem') {
    const m = getM(editing);
    if (!m?.available) return notify('Dish unavailable');
    db.cart.push(lineFor(m, +f.q, f.note));
    closeDialog();
    return commit(L('Added to cart', 'కార్ట్‌లో చేర్చబడింది'));
  }
  if (kind === 'feedback') {
    const o = order(editing);
    if (!o || o.status !== 'Paid' || o.reviewed) return notify('Review is already recorded');
    db.feedback.unshift({ rating: +f.rating, text: f.text, name: o.name, time: Date.now() });
    o.reviewed = true;
  }
  if (kind === 'stock') {
    const s = db.stock.find((x) => x.id === editing);
    const q = +f.qty;
    if (f.kind === 'Food waste' && q > s.qty) return notify('Waste quantity exceeds available stock');
    s.qty = round(s.qty + (f.kind === 'Food waste' ? -q : q));
    if (f.kind === 'Food waste') db.waste.push({ name: s.name, unit: s.unit, qty: q, reason: f.reason, time: Date.now() });
  }
  if (kind === 'dish') {
    let m = getM(editing);
    if (!m) {
      m = { id: Date.now(), available: true };
      db.menu.push(m);
    }
    Object.assign(m, f, { veg: f.veg === 'yes', cost: +f.cost, price: +f.price });
  }
  if (kind === 'staff') {
    let s = db.staff.find((x) => x.id === editing);
    if (!s) {
      s = { id: Date.now() };
      db.staff.push(s);
    }
    const before = s.name;
    if (db.staff.some((x) => x.id !== s.id && x.name.toLowerCase() === f.name.toLowerCase())) {
      if (!editing) db.staff.pop();
      return notify('Choose a unique staff name');
    }
    Object.assign(s, { name: f.name, role: f.role, enabled: f.enabled === 'On shift' });
    db.tables.forEach((t) => {
      if (t.staff === before) t.staff = s.enabled && s.role === 'Waiter' ? s.name : 'Unassigned';
    });
  }
  if (kind === 'settings') Object.assign(db, { brand: f.brand, location: f.location, pos: f.pos === 'on', gst: +f.gst });
  if (kind === 'table') {
    const t = db.tables.find((x) => x.id === editing);
    t.staff = f.staff;
    if (!occupied(t.id)) {
      t.clean = f.status === 'Cleaning';
      t.reserved = f.status === 'Reserved';
    }
  }
  closeDialog();
  commit(kind === 'feedback' ? L('Thank you for your feedback', 'మీ అభిప్రాయానికి ధన్యవాదాలు') : 'Changes saved');
}

window.addEventListener('storage', (e) => {
  if (e.key !== key || !e.newValue) return;
  try {
    const next = JSON.parse(e.newValue);
    if (next.v !== 4) return;
    db = next;
    if ($('#modal').open) closeDialog();
    render();
    notify('Workspace updated in another tab');
  } catch {
    // ignore malformed storage sync payloads
  }
});

setInterval(() => {
  if (!$('#modal').open && ['Kitchen display', 'My orders', 'Served tickets'].includes(page)) draw();
  if (db.autoReport && db.reports[0]?.date !== datefmt(Date.now())) {
    updateDaily();
    save();
    if (page === 'Reports') draw();
  }
}, 60000);

function normalizeTables() {
  const capacities = [2, 4, 4, 6, 4, 2, 6, 4, 4, 8, 2, 6];
  db.tables.forEach((tbl, index) => {
    if (Object.hasOwn(tbl, 'floorConfigured')) return;
    tbl.seats = capacities[index] ?? tbl.seats;
    if (tbl.reserved === undefined) tbl.reserved = [4, 10].includes(tbl.id) && !occupied(tbl.id) && !tbl.clean;
    tbl.floorConfigured = true;
  });
}

function waiterMap() {
  const states = ['Available', 'Occupied', 'Reserved', 'Cleaning'];
  const open = db.requests.filter((r) => !r.done);
  const counts = states.map((state) => db.tables.filter((t) => stateOf(t) === state).length);
  const legend =
    '<div class="filters" aria-label="Filter tables">' +
    ['All', ...states]
      .map(
        (state, index) =>
          '<button class="chip roomFilter ' +
          state.toLowerCase() +
          ' ' +
          (category === state ? 'on' : '') +
          '" aria-pressed="' +
          (category === state) +
          '" onclick="setCategory(\'' +
          state +
          '\')"><i></i>' +
          state +
          (index ? ' · ' + counts[index - 1] : '') +
          '</button>'
      )
      .join('') +
    '</div>';
  const visible = db.tables.filter((t) => category === 'All' || stateOf(t) === category);
  return (
    head(
      'Floor plan',
      'Select a table to manage service, reservations or cleaning.',
      (role === 'Waiter' ? btn('Service requests (' + open.length + ')', "go('Service requests')", 'subtle', 'bell') : '') + newOrderBtn()
    ) +
    legend +
    '<section class="roomMap" aria-label="Restaurant tables">' +
    (visible.length
      ? visible
          .map((t) => {
            const state = stateOf(t);
            const waiting = open.filter((r) => r.table === t.id).length;
            return (
              '<div class="roundSpace ' +
              state.toLowerCase() +
              '"><button class="roundTable" data-seats="' +
              t.seats +
              '" onclick="manageTable(' +
              t.id +
              ')" aria-label="Table ' +
              t.id +
              ', ' +
              t.seats +
              ' seats, ' +
              state +
              (waiting ? ', ' + waiting + ' service requests' : '') +
              '">' +
              Array.from(
                { length: t.seats },
                (_, seat) => '<i class="chair" aria-hidden="true" style="--angle:' + ((seat * 360) / t.seats + (t.seats === 2 ? 90 : 0)) + 'deg"></i>'
              ).join('') +
              '<strong>Table ' +
              String(t.id).padStart(2, '0') +
              '</strong><span>' +
              t.seats +
              ' seats</span><small>' +
              state +
              '</small>' +
              (waiting ? '<b class="tableAlert">' + waiting + '</b>' : '') +
              '</button></div>'
            );
          })
          .join('')
      : blank('No tables in this status.')) +
    '</section>'
  );
}

function waiterHelp() {
  dialog(
    L('Ask your waiter', 'వెయిటర్‌ను పిలవండి'),
    form(
      'waiterHelp',
      select(L('What do you need?', 'మీకు ఏమి కావాలి?'), 'type', [
        ['Water', L('Water', 'నీరు')],
        ['Extra items', L('Extra items', 'అదనపు వస్తువులు')],
        ['Bill', L('Bill', 'బిల్లు')],
        ['Waiter call', L('Other help', 'ఇతర సహాయం')]
      ]) + field(L('Details (optional)', 'వివరాలు (ఐచ్ఛికం)'), 'note', '', 'text', 'maxlength="120"'),
      L('Send request', 'అభ్యర్థన పంపండి')
    )
  );
}

function tipPhoto() {
  const tbl = db.tables.find((t) => t.id === db.session?.table);
  const waiter = tbl?.staff && tbl.staff !== 'Unassigned' ? tbl.staff : L('your waiter', 'మీ వెయిటర్');
  dialog(
    L('Leave a tip', 'టిప్ ఇవ్వండి'),
    '<div class="tipPhoto"><img width="230" height="230" src="' +
      TIP_QR_SRC +
      '" alt="Demo waiter tip QR"><h3>' +
      esc(waiter) +
      '</h3><small>' +
      L('Sample QR · no payment destination', 'నమూనా QR · చెల్లింపు కోసం కాదు') +
      '</small></div>'
  );
}

function splitCalculator(id = 0) {
  const ticket = order(id);
  dialog(
    L('Split bill calculator', 'బిల్లు విభజించండి'),
    '<form onsubmit="event.preventDefault();showShares(this)">' +
      field(L('Bill total (₹)', 'బిల్లు మొత్తం (₹)'), 'amount', ticket ? totals(ticket).total : '', 'number', 'min=".01" max="9999999" step=".01" required') +
      field(L('Number of people', 'వ్యక్తుల సంఖ్య'), 'people', 2, 'number', 'min="1" max="30" step="1" required') +
      '<button class="btn primary">' +
      L('Calculate shares', 'భాగాలు లెక్కించండి') +
      '</button></form><div id="splitResult" class="mt" aria-live="polite"></div>'
  );
  if (ticket) showShares($('#modal form'));
}

function showShares(formElement) {
  const shares = parts(Number(formElement.elements.amount.value), Number(formElement.elements.people.value));
  $('#splitResult').innerHTML = shares
    .map((share, index) => '<div class="line row spread"><span>' + L('Person', 'వ్యక్తి') + ' ' + (index + 1) + '</span><b>' + money(share) + '</b></div>')
    .join('');
}

function upgradeSpice() {
  if (db.spiceArenaVersion) return;
  if (db.brand === 'Tamarind House') db.brand = 'Spice Arena';
  spiceDishes.forEach(([name, te, cat, price, img, veg, desc], index) => {
    const id = 101 + index;
    if (!getM(id)) db.menu.push({ id, name, te, cat, price, img, veg, desc, available: true, cost: Math.round(price * 0.32) });
  });
  db.spiceArenaVersion = 1;
  save();
}

function games() {
  return (
    head(L('Table games', 'టేబుల్ ఆటలు'), L('Play a quick round while the kitchen prepares your order.', 'ఆర్డర్ సిద్ధమయ్యే వరకు ఆడండి.'), btn(L('My orders', 'నా ఆర్డర్లు'), "go('My orders')")) +
    '<div class="grid2 wide"><section class="panel"><h2>' +
    L('Tic-tac-toe', 'టిక్కు టాక్ టో') +
    '</h2><p>' +
    L('Play with someone at your table or play against the computer.', 'స్నేహితులతో లేదా కంప్యూటర్‌తో ఆడండి.') +
    '</p>' +
    btn(L('Play tic-tac-toe', 'ఆడండి'), "startGame('tic')", 'primary') +
    '</section><section class="panel"><h2>' +
    L('Food memory', 'వంటకాల జ్ఞాపక ఆట') +
    '</h2><p>' +
    L('Match six pairs of menu dishes.', 'ఆరు జతల వంటకాలను గుర్తించండి.') +
    '</p>' +
    btn(L('Play memory', 'ఆడండి'), "startGame('memory')", 'primary') +
    '</section></div>'
  );
}

function startGame(mode, solo = false) {
  const cards = Array.from({ length: 12 }, (_, i) => i % 6);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  game = { mode, solo, cards, open: [], matched: new Set(), moves: 0, cells: Array(9).fill(''), turn: 'X' };
  gameView();
}

function gameView() {
  const g = game;
  const tic = g.mode === 'tic';
  const winner = tic && winLines.find(([a, b, c]) => g.cells[a] && g.cells[a] === g.cells[b] && g.cells[a] === g.cells[c]);
  g.done = tic ? Boolean(winner || g.cells.every(Boolean)) : g.matched.size === 12;
  const message = tic
    ? winner
      ? g.cells[winner[0]] + ' wins!'
      : g.done
      ? 'Draw'
      : g.turn + ' to play'
    : g.done
    ? 'All pairs found in ' + g.moves + ' tries!'
    : g.matched.size / 2 + ' / 6 pairs · ' + g.moves + ' tries';

  dialog(
    tic ? 'Tic-tac-toe' : 'Food memory',
    '<p aria-live="polite">' +
      message +
      '</p><div class="gameBoard ' +
      (tic ? '' : 'memory') +
      '">' +
      (tic ? g.cells : g.cards)
        .map((value, i) => {
          const revealed = tic || g.open.includes(i) || g.matched.has(i);
          const dish = !tic && catalog[value] && revealed ? { name: catalog[value][0], img: catalog[value][4] } : null;
          return (
            '<button class="gameCell" aria-label="' +
            esc(dish ? dish.name : 'Square ' + (i + 1) + (tic && value ? ' ' + value : '')) +
            '" ' +
            (g.done || (tic ? value : g.matched.has(i) || g.open.includes(i)) ? 'disabled' : '') +
            ' onclick="playCell(' +
            i +
            ')">' +
            (tic ? value : dish ? photo(dish) : '?') +
            '</button>'
          );
        })
        .join('') +
      '</div><div class="actions mt">' +
      btn('New round', "startGame('" + g.mode + "'," + g.solo + ')') +
      (tic ? btn(g.solo ? 'Two players' : 'Play computer', "startGame('tic'," + !g.solo + ')') : '') +
      '</div>'
  );
}

function playCell(i) {
  const g = game;
  if (g.done) return;
  if (g.mode === 'tic') {
    if (g.cells[i]) return;
    g.cells[i] = g.turn;
    g.turn = g.turn === 'X' ? 'O' : 'X';
    gameView();
    if (g.solo && !g.done && g.turn === 'O') {
      const free = g.cells.map((v, n) => (v ? -1 : n)).filter((n) => n >= 0);
      g.cells[free.includes(4) ? 4 : free[Math.floor(Math.random() * free.length)]] = 'O';
      g.turn = 'X';
      gameView();
    }
    return;
  }
  if (g.open.length === 2 || g.matched.has(i) || g.open.includes(i)) return;
  g.open.push(i);
  if (g.open.length === 2) {
    g.moves++;
    const [a, b] = g.open;
    if (g.cards[a] === g.cards[b]) {
      g.matched.add(a);
      g.matched.add(b);
      g.open = [];
    } else {
      setTimeout(() => {
        g.open = [];
        if (game === g && $('#modal').open && $('.gameBoard')) gameView();
      }, 800);
    }
  }
  gameView();
}

function seedDemoActivity() {
  if (db.activitySampleVersion) return;
  const now = Date.now();
  const hadGuestActivity = db.guestIds.length > 0;
  const addRequest = (tbl, type, note, done = false) => {
    if (!db.requests.some((r) => r.table === tbl && r.type === type && !r.done)) {
      db.requests.push({ id: -(db.requests.length + 1), table: tbl, type, note, done });
    }
  };
  addRequest(2, 'Water', 'Two glasses');
  addRequest(5, 'Extra items', 'One extra plate');
  addRequest(7, 'Bill', 'Guest requested a split bill');
  addRequest(3, 'Waiter call', 'Table assistance', true);

  if (!db.waste.length) {
    db.waste.push(
      { name: 'Milk', unit: 'L', qty: 0.6, reason: 'End of shift discard', time: now - 3600000 },
      { name: 'Basmati rice', unit: 'kg', qty: 1.2, reason: 'Surplus from lunch prep', time: now - 7200000 },
      { name: 'Paneer', unit: 'kg', qty: 0.25, reason: 'Prep trimmings', time: now - 86400000 }
    );
  }
  if (db.feedback.length < 2) {
    db.feedback.push(
      { name: 'Ravi Kumar', rating: 4, text: 'Quick service and a good biryani. An extra plate would help.', time: now - 5400000 },
      { name: 'Asha Rao', rating: 5, text: 'Easy to order from the table. Loved the mango lassi.', time: now - 8400000 },
      { name: 'Sai Priya', rating: 3, text: 'The food was good. We had to ask twice for water.', time: now - 9000000 }
    );
  }
  if (!db.messages.length) db.messages.push({ type: 'Promotion', time: now - 300000 });
  if (!hadGuestActivity) {
    const sample = db.orders.filter((o) => o.status === 'Paid' && o.table === 2).slice(-1)[0];
    if (sample) db.guestIds.push(sample.id);
  }
  if (!db.orders.some((o) => o.status === 'Paid' && o.split > 1)) {
    const receipt = db.orders.find((o) => o.status === 'Paid' && o.paidAt >= dayStart(-6) && !o.payments?.length);
    if (receipt) {
      receipt.split = 2;
      receipt.payments = parts(totals(receipt).total, 2).map((amount, index) => ({ amount, method: index ? 'Cash' : 'UPI', time: receipt.paidAt }));
      receipt.method = 'UPI + Cash';
    }
  }
  db.activitySampleVersion = 1;
  updateDaily();
  save();
}

function splitBills() {
  const outstanding = db.orders.filter((o) => o.status === 'Served');
  const settled = [...db.orders].reverse().filter((o) => o.status === 'Paid' && o.split > 1).slice(0, 8);
  return (
    head('Split bills', 'Divide an open bill into equal shares and record each payment separately.', btn('Open calculator', 'splitCalculator()', 'primary', 'wallet')) +
    '<section class="panel mb"><div class="panelHead"><h2>Ready to split</h2>' +
    badge(outstanding.length + ' served bills') +
    '</div>' +
    (outstanding.length
      ? outstanding
          .map(
            (o) =>
              '<div class="line row spread"><div><b>#' +
              o.id +
              ' · ' +
              esc(where(o)) +
              '</b><br><small>' +
              money(totals(o).total) +
              ' · ' +
              (o.payments?.length || 0) +
              ' recorded shares</small></div>' +
              btn('Open bill', 'bill(' + o.id + ')', 'subtle') +
              '</div>'
          )
          .join('')
      : blank('Served orders will appear here.')) +
    '</section><section class="panel"><h2>Split settlement history</h2>' +
    (settled.length ? ordersTable(settled) : blank('Settled split bills will appear here.')) +
    '</section>'
  );
}

function growthOverview() {
  const responses = db.feedback.length;
  const average = responses ? sum(db.feedback, (x) => x.rating) / responses : 0;
  const issues = db.feedback.filter((x) => x.rating <= 3).length;
  const url = db.googleReviewUrl || 'https://business.google.com/';
  return (
    '<div class="cards">' +
    metric('Guest rating', average.toFixed(1) + ' / 5', responses + ' demo reviews', 'star') +
    metric('Feedback to review', issues, 'Ratings of 3 or lower', 'chat') +
    metric('Loyalty balance', db.points + ' pts', 'Demo customer account', 'star') +
    metric('Message previews', db.messages.length, 'Prepared in this workspace', 'chat') +
    '</div><section class="panel mb"><div class="panelHead"><div><h2>Google review management</h2><p>' +
    (db.googleReviewUrl ? 'Your configured review link opens in a new tab.' : 'Open Google Business Profile or add your restaurant’s review link.') +
    '</p></div><div class="actions"><a class="btn primary" href="' +
    esc(url) +
    '" target="_blank" rel="noopener noreferrer">' +
    (db.googleReviewUrl ? 'Open Google review link' : 'Open Google Business Profile') +
    '</a>' +
    btn('Edit review link', 'reviewLinkDialog()') +
    '</div></div></section>'
  );
}

function reviewLinkDialog() {
  dialog('Google review link', form('reviewLink', field('Google review or Business Profile URL', 'url', db.googleReviewUrl || '', 'url', 'maxlength="500"'), 'Save link'));
}

// Inline event handler helpers
function setStageFilter(v) {
  stageFilter = v;
  draw();
}
function setSearch(v, pos) {
  search = v;
  refreshSearch(pos);
}
function setCategory(c) {
  category = c;
  draw();
}
function toggleVegOnly() {
  vegOnly = !vegOnly;
  draw();
}
function setLang(v) {
  db.lang = v;
  commit();
}
function setStation(v) {
  station = v;
  draw();
}
function setKitchenCat(v) {
  kitchenCat = v;
  draw();
}
function setPaymentDays(v) {
  paymentDays = Number(v);
  draw();
}
function exploreRewards() {
  role = 'Customer';
  go('Rewards');
}

Object.assign(window, {
  go,
  switchRole,
  themeToggle,
  notices,
  closeDialog,
  changePeriod,
  chartTip,
  startStaffOrder,
  showOrder,
  setStageFilter,
  setSearch,
  toggleDish,
  editDish,
  confirmDeleteDish,
  removeDish,
  adjustStock,
  editStaff,
  exportSales,
  resetPrompt,
  resetDemo,
  setLang,
  setCategory,
  toggleVegOnly,
  visitModal,
  openCart,
  customize,
  cartStep,
  addPair,
  placeCustomer,
  makeRequest,
  splitCalculator,
  waiterHelp,
  tipPhoto,
  bill,
  feedbackForm,
  redeem,
  manageTable,
  finishRequest,
  advance,
  submitStaff,
  staffAdd,
  staffRemove,
  cancelPrompt,
  cancelOrder,
  setStation,
  setKitchenCat,
  priority,
  exportBill,
  setSplit,
  adjustBill,
  messagePreview,
  setPaymentDays,
  toggleSetting,
  exploreRewards,
  savePromo,
  submitForm,
  showShares,
  startGame,
  playCell,
  reviewLinkDialog
});

render();
