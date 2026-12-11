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

  // Correos prellenados de los botones «Diagnóstico gratis»
  mail: {
    default:  { subject: 'Diagnóstico gratis de 15 min',
                body: 'Hola, Smenos. Me interesa el diagnóstico gratis de 15 minutos.\n\nEmpresa:\nNúmero de empleados:\nTeléfono (opcional):\n' },
    plan:     { subject: 'Diagnóstico gratis · {plan}',
                body: 'Hola, Smenos. Me interesa {plan}. ¿Podemos agendar el diagnóstico gratis de 15 minutos?\n\nEmpresa:\nNúmero de empleados:\n' },
    founders: { subject: 'Quiero ser cliente fundador',
                body: 'Hola, Smenos. Me interesa ser cliente fundador (uno de los primeros 3 clientes).\n\nEmpresa:\nÁrea donde empezaríamos:\n' },
    calc:     { subject: 'Mi cálculo de ahorro · {plan}' },
  },

  // Tres productos escalonados, todos 100% locales. Precios "desde", MXN + IVA.
  // En los textos, {$ruta} muestra un precio de CONFIG y {ruta} muestra el valor tal cual.
  plans: {
    // 1) Producto base: agente local multiuso (trabaja por tareas, en segundo plano).
    agente:    { name: 'Agente local',   setup: 9900,  monthly: 400, // mantenimiento por equipo
                 suggestedEmployees: 3, // al elegirlo, si empleados sigue en el valor por defecto
                 tag: 'Producto base',
                 tagline: 'Un agente que trabaja en segundo plano con tus documentos y te entrega resultados verificados.',
                 features: [
                   'Corre en una laptop de tu empresa, sin nube',
                   'Ante una tarea, propone su propio flujo, lo prueba y lo valida',
                   'Solo guarda un flujo cuando una persona lo aprueba',
                   'Cada flujo queda versionado y se puede revertir',
                   'Tus documentos originales nunca se modifican',
                 ],
                 note: 'Agente local: trabaja por tareas y entrega después. Cuenta solo a quienes usan sus resultados.',
                 employeesHint: 'Con el agente local, cuenta solo a quienes usan sus resultados.',
                 equipmentNote: 'El agente local corre en una laptop que ya tienes: no hay costo de equipo.',
                 // Equipos adicionales (después de la instalación base), por equipo
                 extraDevice: { setup: 2500, monthly: 400 },
                 maxDevices: 5,      // equipos por contrato, contando el primero
                 exampleDevices: 3 }, // ejemplo calculado en la tarjeta «Más equipos»
    // 2) RAG: consultas sobre los documentos de la empresa (antes, plan Empresa).
    rag:       { name: 'RAG',            setup: 25000, monthly: 3500,
                 tagline: 'Consultas en español sobre los documentos de tu empresa, con la fuente de cada dato.',
                 features: [
                   'Todo lo del agente local',
                   'Pregunta en español y recibe la respuesta con su archivo, hoja o página',
                   'Permisos por rol: cada quien ve solo lo que le corresponde',
                   'Sincronización automática con tus carpetas, Drive o SharePoint',
                   'Corre en una laptop de tu empresa',
                 ],
                 note: 'RAG: consultas en español sobre tus documentos, con la fuente y permisos por rol. Corre en una laptop de tu empresa.',
                 equipmentNote: 'RAG corre en una laptop que ya tienes: no hay costo de equipo.' },
    // 3) Alta velocidad: equipo dedicado (se cobra a costo) y ajuste para varios usuarios.
    velocidad: { name: 'Alta velocidad', setup: 50000, monthly: 6000,
                 note: 'Alta velocidad: respuestas rápidas con varias personas a la vez. El cálculo no incluye el equipo, que se cobra a costo.',
                 equipmentNote: 'Alta velocidad no incluye el equipo dedicado: se cobra a costo.' },
  },

  // Integraciones a la medida (precio por cada una, MXN + IVA), para cualquier producto
  integrations: {
    price: 20000,
    items: [
      { title: 'Portales del gobierno: SAT y VUCEM',
        text: 'Conectamos el agente con el portal para que trabaje con tus documentos de ahí, como facturas (CFDI) o trámites de comercio exterior. {$integrations.price} por cada portal.' },
      { title: 'Servidores y clientes MCP a la medida',
        text: 'Para que el agente trabaje con tu software propio o con el CRM o ERP que ya usas, como Odoo. MCP (Model Context Protocol) es el estándar abierto para conectar la IA con otras aplicaciones. {$integrations.price} por cada integración.' },
    ],
  },

  // Textos editables de la página
  copy: {
    integrationsLead: 'Para cualquiera de los tres productos: {$integrations.price} por integración, aparte de la instalación. La IA sigue corriendo dentro de tu empresa.',
    heroLine: 'Empieza con el agente local desde {$agente.setup} + {$agente.monthly}/mes',
    maintenance: 'Actualizaciones, soporte remoto y una revisión mensual de los flujos que el agente aprendió.',
    // Tarjeta «Más equipos» (debajo del agente local) y su pregunta frecuente
    devicesLead: 'Después de la instalación base, cada equipo adicional cuesta {$agente.extraDevice.setup} de instalación + {$agente.extraDevice.monthly} al mes de mantenimiento.',
    devicesIncludes: [
      'Instalación',
      'Prueba de rendimiento de esa laptop',
      'Copia de los flujos que ya aprobaste',
      'Mantenimiento: actualizaciones y soporte remoto',
    ],
    devicesFine: 'La laptop debe cumplir los requisitos mínimos; si no los cumple, te proponemos un equipo dedicado a costo. Los flujos se aprueban una vez y se copian a los demás equipos. Hasta {agente.maxDevices} equipos por contrato; para más equipos o memoria compartida entre usuarios, te recomendamos RAG.',
    devicesFaq: 'Después de la instalación base, cada equipo adicional cuesta {$agente.extraDevice.setup} de instalación + {$agente.extraDevice.monthly} al mes de mantenimiento. Incluye la instalación, una prueba de rendimiento de esa laptop, la copia de los flujos que ya aprobaste y el mantenimiento (actualizaciones y soporte remoto). Los flujos se aprueban una vez y se copian a los demás equipos. La laptop debe cumplir los requisitos mínimos; si no los cumple, te proponemos un equipo dedicado a costo. Hasta {agente.maxDevices} equipos por contrato; para más equipos o memoria compartida entre usuarios, te recomendamos RAG.',
    devicesOn: 'El primero va en la instalación base; cada equipo adicional suma {$agente.extraDevice.setup} de instalación + {$agente.extraDevice.monthly}/mes.',
    devicesOff: 'Los equipos adicionales aplican al agente local. Con {rag.name} y {velocidad.name}, varias personas usan la misma instalación.',
  },

  calculator: {
    defaultPlan: 'rag',
    weeksPerYear: 48,
    hoursPerDay: 8,
    paybackLimitMonths: 24,
    inputs: {
      employees: { value: 15,  min: 3,  max: 200, step: 1 },
      hours:     { value: 4,   min: 1,  max: 15,  step: 0.5 },
      cost:      { value: 100, min: 50, max: 400, step: 10 },
      recover:   { value: 50,  min: 20, max: 80,  step: 5 },
      devices:   { value: 1,   min: 1,  max: null, step: 1 }, // max = agente.maxDevices
    },
  },

  // Demo del hero (datos de ejemplo, ficticios): una tarea y su resultado verificado
  demo: [
    {
      q: 'Pasa a Excel las facturas de proveedores de noviembre.',
      a: 'Listo: <b>48 facturas</b> en una hoja nueva. Check: subtotal + IVA = total en las 48.',
      sources: ['facturas_nov.xlsx', 'check 48/48 ✓'],
    },
    {
      q: 'Arma la tabla de vencimientos de los contratos de arrendamiento.',
      a: '<b>12 fechas</b> en 7 contratos. Check: cada fecha aparece tal cual en su contrato.',
      sources: ['vencimientos.xlsx', 'contrato_bodega_2.pdf · pág. 3'],
    },
    {
      q: 'Concilia el estado de cuenta de octubre.',
      a: '<b>214 movimientos</b> en una tabla. Check: la suma cuadra con el saldo final.',
      sources: ['movimientos_oct.xlsx', 'check saldo ✓'],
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

// Lee una ruta de CONFIG ('agente.setup', 'copy.heroLine'); prueba primero dentro de CONFIG.plans.
function getPath(path) {
  const walk = (root) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), root);
  const fromPlans = walk(CONFIG.plans);
  return fromPlans !== undefined ? fromPlans : walk(CONFIG);
}

// Sustituye {$ruta} por un precio y {ruta} por el valor tal cual.
function fill(text) {
  return String(text).replace(/\{(\$?)([a-zA-Z0-9_.]+)\}/g, (m, isMoney, path) => {
    const v = getPath(path);
    if (v === undefined) return m;
    return isMoney ? money(v) : String(v);
  });
}

function mailLink(subject, body) {
  const q = [`subject=${encodeURIComponent(subject)}`];
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONFIG.contact.email}?${q.join('&')}`;
}

function mailFor(kind) {
  const M = CONFIG.mail;
  if (kind.startsWith('plan:')) {
    const plan = CONFIG.plans[kind.slice(5)];
    const name = plan ? plan.name : '';
    return mailLink(M.plan.subject.replace('{plan}', name), M.plan.body.replace('{plan}', name));
  }
  const m = M[kind] || M.default;
  return mailLink(fill(m.subject), m.body ? fill(m.body) : '');
}

/* ==========================================================
   Contacto y precios
   ========================================================== */
function setupContact() {
  const c = CONFIG.contact;
  const hasMail = Boolean(c.email);
  $$('[data-mail]').forEach((a) => {
    a.hidden = !hasMail;
    if (hasMail && a.dataset.mail !== 'calc') a.href = mailFor(a.dataset.mail);
  });
  $$('[data-no-mail]').forEach((a) => { a.hidden = hasMail; });
  if (c.email) {
    const li = $('[data-if="email"]');
    li.hidden = false;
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
  // Listas: textos de CONFIG (pueden llevar <b> en las aclaraciones).
  $$('[data-list]').forEach((ul) => {
    const items = getPath(ul.dataset.list) || [];
    ul.innerHTML = items.map((t) => `<li>${fill(t)}</li>`).join('');
  });
  $$('[data-extras]').forEach((ul) => {
    const items = getPath(ul.dataset.extras) || [];
    ul.innerHTML = items.map((x) => `<li><b>${fill(x.title)}</b><span>${fill(x.text)}</span></li>`).join('');
  });
  $$('[data-plan-name]').forEach((el) => {
    const p = CONFIG.plans[el.dataset.planName];
    if (p) el.textContent = p.name;
  });
  // Ejemplo calculado con los precios actuales (nunca escrito a mano)
  $$('[data-devices-example]').forEach((el) => {
    const p = CONFIG.plans[el.dataset.devicesExample];
    if (!p || !p.extraDevice) return;
    const n = p.exampleDevices;
    const c = planCost(p, n);
    el.innerHTML = `<b>Ejemplo con ${n} equipos:</b> ${money(p.setup)} + ${c.extra} × ${money(p.extraDevice.setup)} = <b>${money(c.setup)}</b> de instalación, y ${money(p.monthly)} + ${c.extra} × ${money(p.extraDevice.monthly)} = <b>${money(c.monthly)}</b> al mes.`;
  });

  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
}

/* ==========================================================
   Calculadora de ahorro
   ========================================================== */
const state = {};

// Costo de un plan con n equipos: base + (n − 1) equipos adicionales (solo planes con extraDevice).
function planCost(plan, devices) {
  const extra = plan.extraDevice ? Math.max(0, Math.min(devices, plan.maxDevices) - 1) : 0;
  return {
    extra,
    setup: plan.setup + extra * (plan.extraDevice ? plan.extraDevice.setup : 0),
    monthly: plan.monthly + extra * (plan.extraDevice ? plan.extraDevice.monthly : 0),
  };
}

function computeSavings(s, basePlan) {
  const C = CONFIG.calculator;
  const plan = planCost(basePlan, s.devices || 1);
  const horasPerdidas = s.employees * s.hours * C.weeksPerYear;
  const horasRecuperadas = horasPerdidas * (s.recover / 100);
  const jornadas = horasRecuperadas / C.hoursPerDay;
  const ahorroAnual = horasRecuperadas * s.cost;
  const ahorroMensual = ahorroAnual / 12;
  const costoAnio1 = plan.setup + plan.monthly * 12;
  const costoAnio2 = plan.monthly * 12;
  const netoAnio1 = ahorroAnual - costoAnio1;
  const netoAnio2 = ahorroAnual - costoAnio2;
  const divisor = ahorroMensual - plan.monthly;
  const meses = divisor > 0 ? plan.setup / divisor : Infinity;
  const conviene = divisor > 0 && meses <= C.paybackLimitMonths;
  return { horasPerdidas, horasRecuperadas, jornadas, ahorroAnual, ahorroMensual,
    costoAnio1, costoAnio2, netoAnio1, netoAnio2, divisor, meses, conviene,
    equiposExtra: plan.extra, instalacion: plan.setup, mensualidad: plan.monthly };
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
  C.inputs.devices.max = CONFIG.plans.agente.maxDevices;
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

  // Plan (radios)
  const wrap = $('#plan-options');
  Object.entries(CONFIG.plans).forEach(([id, p]) => {
    const input = document.createElement('input');
    input.type = 'radio'; input.name = 'plan'; input.id = `plan-${id}`; input.value = id;
    if (id === C.defaultPlan) input.checked = true;
    const label = document.createElement('label');
    label.htmlFor = input.id;
    label.innerHTML = `${p.name}<small>${money(p.setup)} + ${money(p.monthly)}/mes</small>`;
    input.addEventListener('change', () => {
      const def = CONFIG.calculator.inputs.employees.value;
      if (p.suggestedEmployees && state.employees === def) {
        state.employees = p.suggestedEmployees;
        $$('[data-key="employees"]').forEach((el) => { el.value = p.suggestedEmployees; });
      }
      update();
    });
    wrap.append(input, label);
  });
  state.plan = C.defaultPlan;

  $('#calc-form').addEventListener('submit', (e) => e.preventDefault());
  update();
}

function update() {
  const checked = $('input[name="plan"]:checked');
  state.plan = checked ? checked.value : CONFIG.calculator.defaultPlan;
  const plan = CONFIG.plans[state.plan];
  const r = computeSavings(state, plan);
  window.__smenosLast = r; // útil para pruebas

  $('#plan-hint').textContent = fill(plan.note);
  $('#employees-hint').textContent = plan.employeesHint
    || 'Personas que consultan archivos de la empresa en su día a día.';
  $('#r-plan').textContent = plan.name;

  // Número de equipos: solo cuenta en planes con equipos adicionales (agente local)
  const devicesOn = Boolean(plan.extraDevice);
  $('[data-field="devices"]').classList.toggle('is-off', !devicesOn);
  $$('[data-key="devices"]').forEach((el) => {
    el.disabled = !devicesOn;
    // Sin equipos adicionales se muestra 1; al volver al agente local regresa lo elegido.
    el.value = devicesOn ? state.devices : 1;
  });
  $('#devices-hint').textContent = devicesOn
    ? fill(CONFIG.copy.devicesOn)
    : fill(CONFIG.copy.devicesOff);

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
    verdict.textContent = 'Con estos números este plan todavía no conviene; prueba otro plan o platiquemos.';
  }

  animateValue($('#peek-saving'), r.ahorroAnual, money);
  $('#peek-payback').textContent = r.conviene
    ? `Se recupera en ${fmtDec1.format(r.meses)} meses`
    : 'Todavía no conviene';

  renderFormulas(r, plan);
  const mailCalc = $('[data-mail="calc"]');
  if (mailCalc && CONFIG.contact.email) {
    mailCalc.href = mailLink(CONFIG.mail.calc.subject.replace('{plan}', plan.name), calcMessage(r, plan));
  }
}

function calcMessage(r, plan) {
  const s = state;
  return [
    'Hola, Smenos. Hice mi cálculo en su sitio:',
    `• Plan: ${plan.name}${plan.extraDevice ? ` en ${1 + r.equiposExtra} equipo${r.equiposExtra ? 's' : ''}` : ''}`,
    `• ${fmtNum.format(s.employees)} empleados, ${fmtNum.format(s.hours)} h/semana buscando, ${money(s.cost)}/h, ${fmtNum.format(s.recover)}% recuperado`,
    `• Horas recuperadas: ${hours(r.horasRecuperadas)} al año (${fmtInt.format(Math.round(r.jornadas))} jornadas)`,
    `• Ahorro estimado: ${money(r.ahorroAnual)} al año (${money(r.ahorroMensual)}/mes)`,
    `• Instalación: ${money(r.instalacion)} · Mensualidad: ${money(r.mensualidad)}`,
    `• Costo año 1: ${money(r.costoAnio1)} · Neto año 1: ${money(r.netoAnio1)}`,
    r.conviene
      ? `• Se recupera en ${fmtDec1.format(r.meses)} meses · Desde el año 2: ${money(r.netoAnio2)} netos al año`
      : '• Con estos números el plan todavía no conviene',
    '',
    '¿Podemos agendar el diagnóstico gratis de 15 minutos?',
    'Empresa:',
  ].join('\n');
}

function renderFormulas(r, plan) {
  const s = state;
  const C = CONFIG.calculator;
  const items = [
    `<b>Horas perdidas al año</b> = ${fmtNum.format(s.employees)} personas × ${fmtNum.format(s.hours)} h a la semana × ${C.weeksPerYear} semanas = ${hours(r.horasPerdidas)}.`,
    `<b>Horas recuperadas</b> = ${hours(r.horasPerdidas)} × ${fmtNum.format(s.recover)}% = ${hours(r.horasRecuperadas)}. Entre ${C.hoursPerDay} h, son ${fmtInt.format(Math.round(r.jornadas))} jornadas de trabajo.`,
    `<b>Ahorro al año</b> = ${hours(r.horasRecuperadas)} × ${money(s.cost)} por hora = ${money(r.ahorroAnual)}. Entre 12, son ${money(r.ahorroMensual)} al mes.`,
    r.equiposExtra > 0
      ? `<b>Costo del año 1</b> = (${money(plan.setup)} + ${r.equiposExtra} × ${money(plan.extraDevice.setup)}) de implementación + (${money(plan.monthly)} + ${r.equiposExtra} × ${money(plan.extraDevice.monthly)}) × 12 meses = ${money(r.instalacion)} + ${money(r.mensualidad)} × 12 = ${money(r.costoAnio1)}. Desde el año 2 solo pagas la mensualidad: ${money(r.costoAnio2)}.`
      : `<b>Costo del año 1</b> = ${money(plan.setup)} de implementación + ${money(plan.monthly)} × 12 meses = ${money(r.costoAnio1)}. Desde el año 2 solo pagas la mensualidad: ${money(r.costoAnio2)}.`,
    `<b>Neto</b> = ahorro − costo: ${money(r.netoAnio1)} el año 1 y ${money(r.netoAnio2)} cada año desde el año 2.`,
    r.divisor > 0
      ? `<b>Meses para recuperar</b> = ${money(r.instalacion)} ÷ (${money(r.ahorroMensual)} de ahorro − ${money(r.mensualidad)} de mensualidad) = ${fmtDec1.format(r.meses)} meses.`
      : `<b>Meses para recuperar</b>: el ahorro mensual (${money(r.ahorroMensual)}) no cubre la mensualidad (${money(r.mensualidad)}), así que la implementación no se recupera.`,
  ];
  if (plan.equipmentNote) items.push(plan.equipmentNote);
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
