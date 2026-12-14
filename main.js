/* ==========================================================
   CONFIG — todo lo editable del sitio está aquí.
   Cambia un valor, guarda, haz push y el sitio se actualiza.
   ========================================================== */
const CONFIG = {
  brand: {
    name: 'Smenos',
    tagline: 'Si es menos, es más',
  },

  siteUrl: 'https://godelcomplete9.github.io/smenos-site/',

  contact: {
    email: '',   // vacío = se ocultan los botones de correo
    linkedin: '',   // URL completa de LinkedIn (vacío = no se muestra)
    github: 'godelcomplete9',
  },

  // Correos prellenados (solo se usan si hay correo en contact.email)
  mail: {
    default: { subject: 'Tareas que repetimos en la oficina',
               body: 'Hola, Smenos. Estas son las tareas que repetimos en la oficina:\n\n1.\n2.\n3.\n\nEmpresa:\nNúmero de computadoras:\n' },
    calc:    { subject: 'Mi cálculo con Smenos' },
  },

  // Precios en MXN + IVA. En los textos, {$ruta} muestra un precio y {ruta} el valor tal cual.
  pricing: {
    install:     1500,  // por máquina, pago único
    updates:     400,   // por máquina al mes, opcional
    integration: 20000, // por integración, pago único
    exampleMachines: 3, // ejemplo calculado en la sección de precios
  },

  // Textos editables de la página
  copy: {
    heroLine: 'Desde {$pricing.install} por computadora, en un solo pago.',
  },

  calculator: {
    weeksPerYear: 48,
    hoursPerDay: 8,
    paybackLimitMonths: 24,
    updatesDefault: true, // la casilla «Incluir actualizaciones» empieza marcada
    inputs: {
      machines: { value: 5,   min: 1,  max: 50,  step: 1 },
      hours:    { value: 4,   min: 1,  max: 15,  step: 0.5 },
      cost:     { value: 100, min: 50, max: 400, step: 10 },
      recover:  { value: 50,  min: 20, max: 80,  step: 5 },
    },
  },

  // Demo del hero (datos de ejemplo, ficticios): una tarea y su resultado
  demo: [
    {
      q: 'Pasa a Excel las facturas de proveedores de noviembre.',
      a: 'Listo: <b>48 facturas</b> en una hoja nueva, con subtotal, IVA y total.',
      sources: ['facturas_nov.xlsx'],
    },
    {
      q: 'Arma la tabla de vencimientos de los contratos de arrendamiento.',
      a: '<b>12 fechas</b> en 7 contratos, cada una con su contrato y página.',
      sources: ['vencimientos.xlsx', 'contrato_bodega_2.pdf · pág. 3'],
    },
    {
      q: 'Resume los correos de proveedores de esta semana.',
      a: '<b>9 correos</b> resumidos en una lista, con lo que pide cada proveedor.',
      sources: ['resumen_proveedores.docx'],
    },
  ],

};

/* ==========================================================
   Utilidades
   ========================================================== */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const fmtMoney = new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN', minimumFractionDigits: 0, maximumFractionDigits: 0,
});
const fmtInt = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 });
const fmtDec1 = new Intl.NumberFormat('es-MX', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fmtNum = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1 });

const money = (n) => fmtMoney.format(Math.round(n)).replace('-', '−');
const hours = (n) => `${fmtInt.format(Math.round(n))} h`;

// Lee una ruta de CONFIG ('pricing.install', 'copy.heroLine').
function getPath(path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), CONFIG);
}

// Sustituye {$ruta} por un precio y {ruta} por el valor tal cual.
function fill(text) {
  return String(text).replace(/\{(\$?)([a-zA-Z0-9_.]+)\}/g, (m, isMoney, path) => {
    const v = getPath(path);
    if (v === undefined) return m;
    return isMoney ? money(v) : String(v);
  });
}

// Costo para n máquinas: instalación única y, si se eligen, actualizaciones mensuales.
function costFor(n, withUpdates) {
  const P = CONFIG.pricing;
  return { setup: n * P.install, monthly: withUpdates ? n * P.updates : 0 };
}

function mailLink(subject, body) {
  const q = [`subject=${encodeURIComponent(subject)}`];
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONFIG.contact.email}?${q.join('&')}`;
}

/* ==========================================================
   Contacto y precios
   ========================================================== */
function setupContact() {
  const c = CONFIG.contact;
  const hasMail = Boolean(c.email);
  $$('[data-mail]').forEach((a) => {
    a.hidden = !hasMail;
    if (hasMail && a.dataset.mail === 'default') a.href = mailLink(CONFIG.mail.default.subject, CONFIG.mail.default.body);
  });
  $$('[data-no-mail]').forEach((a) => { a.hidden = hasMail; });
  if (c.email) {
    $('[data-if="email"]').hidden = false;
    $('[data-contact-href="email"]').href = `mailto:${c.email}`;
    $('[data-contact="email"]').textContent = c.email;
  }
  if (c.linkedin) {
    $('[data-if="linkedin"]').hidden = false;
    $('[data-contact-href="linkedin"]').href = c.linkedin;
  }
  if (c.github) {
    $('[data-contact-href="github"]').href = `https://github.com/${c.github}`;
    $('[data-contact="github"]').textContent = `github.com/${c.github}`;
  }

  $$('[data-price]').forEach((el) => {
    const v = getPath(el.dataset.price);
    if (typeof v === 'number') el.textContent = money(v);
  });
  $$('[data-tpl]').forEach((el) => {
    const v = getPath(el.dataset.tpl);
    if (typeof v === 'string') el.textContent = fill(v);
  });

  // Ejemplo calculado con los precios actuales (nunca escrito a mano)
  $$('[data-price-example]').forEach((el) => {
    const P = CONFIG.pricing;
    const n = P.exampleMachines;
    const c3 = costFor(n, true);
    el.innerHTML = `<b>${n} equipos:</b> ${n} × ${money(P.install)} = <b>${money(c3.setup)}</b> de instalación. Con actualizaciones, ${n} × ${money(P.updates)} = <b>${money(c3.monthly)}</b> al mes.`;
  });

  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
}

/* ==========================================================
   Calculadora
   ========================================================== */
const state = {};

function computeSavings(s) {
  const C = CONFIG.calculator;
  const cost = costFor(s.machines, s.updates);
  const horasPerdidas = s.machines * s.hours * C.weeksPerYear;
  const horasRecuperadas = horasPerdidas * (s.recover / 100);
  const jornadas = horasRecuperadas / C.hoursPerDay;
  const ahorroAnual = horasRecuperadas * s.cost;
  const ahorroMensual = ahorroAnual / 12;
  const costoAnio1 = cost.setup + cost.monthly * 12;
  const costoAnio2 = cost.monthly * 12;
  const netoAnio1 = ahorroAnual - costoAnio1;
  const netoAnio2 = ahorroAnual - costoAnio2;
  const divisor = ahorroMensual - cost.monthly;
  const meses = divisor > 0 ? cost.setup / divisor : Infinity;
  const conviene = divisor > 0 && meses <= C.paybackLimitMonths;
  return { horasPerdidas, horasRecuperadas, jornadas, ahorroAnual, ahorroMensual,
    instalacion: cost.setup, mensualidad: cost.monthly,
    costoAnio1, costoAnio2, netoAnio1, netoAnio2, divisor, meses, conviene };
}

function animateValue(el, to, format) {
  if (!el) return;
  const from = typeof el._v === 'number' ? el._v : to;
  el._v = to;
  el.dataset.value = to;
  if (reducedMotion || from === to || !isFinite(from) || !isFinite(to)) {
    el.textContent = format(to);
    return;
  }
  cancelAnimationFrame(el._raf);
  const start = performance.now();
  const dur = 650;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / dur);
    const e = 1 - Math.pow(1 - t, 3);
    el.textContent = format(from + (to - from) * e);
    if (t < 1) el._raf = requestAnimationFrame(tick);
    else el.textContent = format(to);
  };
  el._raf = requestAnimationFrame(tick);
}

function setupCalculator() {
  const C = CONFIG.calculator;
  Object.entries(C.inputs).forEach(([key, cfg]) => {
    state[key] = cfg.value;
    $$(`[data-key="${key}"]`).forEach((input) => {
      input.min = cfg.min;
      input.max = cfg.max;
      input.step = cfg.step;
      input.value = cfg.value;
      const commit = (raw, final) => {
        let v = parseFloat(String(raw).replace(',', '.'));
        if (!isFinite(v)) { if (!final) return; v = state[key]; }
        if (final || input.type === 'range') v = Math.min(cfg.max, Math.max(cfg.min, v));
        else if (v < cfg.min || v > cfg.max) return; // espera a que termine de escribir
        state[key] = v;
        $$(`[data-key="${key}"]`).forEach((other) => {
          if (other !== input || final) other.value = v;
        });
        update();
      };
      input.addEventListener('input', () => commit(input.value, false));
      input.addEventListener('change', () => commit(input.value, true));
    });
  });

  const upd = $('#updates');
  upd.checked = C.updatesDefault;
  state.updates = upd.checked;
  upd.addEventListener('change', () => { state.updates = upd.checked; update(); });

  $('#calc-form').addEventListener('submit', (e) => e.preventDefault());
  update();
}

function update() {
  const r = computeSavings(state);
  window.__smenosLast = r; // útil para pruebas

  $$('input[type="range"]').forEach((el) => {
    const pct = ((el.value - el.min) / (el.max - el.min)) * 100;
    el.style.setProperty('--fill', `${pct}%`);
  });

  animateValue($('#r-saving'), r.ahorroAnual, money);
  animateValue($('#r-saving-month'), r.ahorroMensual, (v) => `${money(v)} al mes`);
  animateValue($('#r-lost'), r.horasPerdidas, hours);
  animateValue($('#r-recovered'), r.horasRecuperadas, hours);
  animateValue($('#r-days'), r.jornadas, (v) => `${fmtInt.format(Math.round(v))} jornadas de ${CONFIG.calculator.hoursPerDay} h`);
  animateValue($('#r-cost1'), r.costoAnio1, money);
  animateValue($('#r-net1'), r.netoAnio1, money);
  animateValue($('#r-net2'), r.netoAnio2, money);
  $('#r-net1').classList.toggle('is-negative', r.netoAnio1 < 0);
  $('#r-net2').classList.toggle('is-negative', r.netoAnio2 < 0);

  const pb = $('#r-payback');
  const verdict = $('#r-verdict');
  if (r.conviene) {
    animateValue(pb, r.meses, (v) => `${fmtDec1.format(v)} meses`);
    verdict.hidden = true;
  } else {
    cancelAnimationFrame(pb._raf);
    pb._v = undefined;
    pb.textContent = r.divisor > 0 ? `${fmtDec1.format(r.meses)} meses` : 'No se recupera';
    verdict.hidden = false;
    verdict.textContent = 'Con estos números todavía no conviene; platiquemos antes de instalar.';
  }

  animateValue($('#peek-saving'), r.ahorroAnual, money);
  $('#peek-payback').textContent = r.conviene
    ? `Se recupera en ${fmtDec1.format(r.meses)} meses`
    : 'Todavía no conviene';

  renderFormulas(r);
  const mailCalc = $('[data-mail="calc"]');
  if (mailCalc && CONFIG.contact.email) {
    mailCalc.href = mailLink(CONFIG.mail.calc.subject, calcMessage(r));
  }
}

function calcMessage(r) {
  const s = state;
  return [
    'Hola, Smenos. Hice mi cálculo en su sitio:',
    `• ${fmtNum.format(s.machines)} computadoras, ${fmtNum.format(s.hours)} h/semana en tareas repetitivas, ${money(s.cost)}/h, ${fmtNum.format(s.recover)}% recuperado`,
    `• Actualizaciones: ${s.updates ? 'sí' : 'no'}`,
    `• Instalación: ${money(r.instalacion)} · Al mes: ${money(r.mensualidad)}`,
    `• Ahorro estimado: ${money(r.ahorroAnual)} al año (${money(r.ahorroMensual)}/mes)`,
    `• Costo año 1: ${money(r.costoAnio1)} · Neto año 1: ${money(r.netoAnio1)}`,
    '',
    'Estas son las tareas que repetimos en la oficina:',
    'Empresa:',
  ].join('\n');
}

function renderFormulas(r) {
  const s = state;
  const C = CONFIG.calculator;
  const P = CONFIG.pricing;
  const n = fmtNum.format(s.machines);
  const items = [
    `<b>Horas al año en tareas repetitivas</b> = ${n} personas × ${fmtNum.format(s.hours)} h a la semana × ${C.weeksPerYear} semanas = ${hours(r.horasPerdidas)}.`,
    `<b>Horas recuperadas</b> = ${hours(r.horasPerdidas)} × ${fmtNum.format(s.recover)}% = ${hours(r.horasRecuperadas)}. Entre ${C.hoursPerDay} h, son ${fmtInt.format(Math.round(r.jornadas))} jornadas de trabajo.`,
    `<b>Ahorro al año</b> = ${hours(r.horasRecuperadas)} × ${money(s.cost)} por hora = ${money(r.ahorroAnual)}. Entre 12, son ${money(r.ahorroMensual)} al mes.`,
    s.updates
      ? `<b>Costo del año 1</b> = ${n} × ${money(P.install)} de instalación + ${n} × ${money(P.updates)} de actualizaciones × 12 meses = ${money(r.costoAnio1)}. Desde el año 2 solo pagas las actualizaciones: ${money(r.costoAnio2)}.`
      : `<b>Costo del año 1</b> = ${n} × ${money(P.install)} de instalación = ${money(r.costoAnio1)}. Sin actualizaciones, no hay pagos después.`,
    `<b>Neto</b> = ahorro − costo: ${money(r.netoAnio1)} el año 1 y ${money(r.netoAnio2)} cada año desde el año 2.`,
    r.divisor > 0
      ? `<b>Meses para recuperar</b> = ${money(r.instalacion)} ÷ (${money(r.ahorroMensual)} de ahorro − ${money(r.mensualidad)} al mes) = ${fmtDec1.format(r.meses)} meses.`
      : `<b>Meses para recuperar</b>: el ahorro mensual (${money(r.ahorroMensual)}) no cubre las actualizaciones (${money(r.mensualidad)}), así que la instalación no se recupera.`,
    fill('No incluye integraciones con tus sistemas: {$pricing.integration} cada una, en un solo pago.'),
  ];
  $('#formulas').innerHTML = items.map((t) => `<li><span>${t}</span></li>`).join('');
}

/* ==========================================================
   Demo de chat del hero
   ========================================================== */
function setupDemo() {
  const log = $('#chat-log');
  if (!log || !CONFIG.demo.length) return;
  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const bubble = (cls, html) => {
    const d = document.createElement('div');
    d.className = `msg ${cls}`;
    d.innerHTML = html;
    log.appendChild(d);
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-in')));
    return d;
  };

  if (reducedMotion) return; // se queda la conversación estática del HTML

  let i = 0;
  const run = async () => {
    await sleep(2600); // deja ver primero el ejemplo inicial
    for (;;) {
      log.classList.add('is-fading');
      await sleep(500);
      log.innerHTML = '';
      log.classList.remove('is-fading');
      i = (i + 1) % CONFIG.demo.length;
      const item = CONFIG.demo[i];
      await sleep(250);
      bubble('msg-user', item.q);
      await sleep(800);
      const typing = bubble('msg-bot typing', '<i></i><i></i><i></i>');
      await sleep(1300);
      typing.remove();
      const ans = bubble('msg-bot', item.a);
      const chips = document.createElement('div');
      chips.className = 'chips';
      ans.appendChild(chips);
      for (const src of item.sources) {
        await sleep(380);
        const c = document.createElement('span');
        c.className = 'chip';
        c.textContent = src;
        chips.appendChild(c);
        requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('is-in')));
      }
      await sleep(4200);
    }
  };
  run();
}

/* ==========================================================
   Scroll: revelado, header y botón flotante
   ========================================================== */
function setupScroll() {
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const reveals = $$('.reveal');
  if (!('IntersectionObserver' in window) || reducedMotion) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  }

}

/* ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  setupContact();
  setupCalculator();
  setupScroll();
  setupDemo();
});
