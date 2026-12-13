'use strict';

/**
 * Escala estatal del IRPF y escalas autonómicas (régimen común, referencia 2025/2026),
 * más cotización orientativa a la Seguridad Social 2026 (Régimen General, indefinido)
 * y mínimos personales y familiares según LIRPF (Arts. 57, 58, 60 y 84).
 */
const ESCALA_ESTATAL = [
  { max: 12450, rate: 0.095 },
  { max: 20200, rate: 0.12 },
  { max: 35200, rate: 0.15 },
  { max: 60000, rate: 0.185 },
  { max: 300000, rate: 0.225 },
  { max: Infinity, rate: 0.245 }
];

const ESCALAS_AUTONOMICAS = {
  general: {
    nombre: 'Escala general de referencia',
    tramos: [
      { max: 12450, rate: 0.095 },
      { max: 20200, rate: 0.12 },
      { max: 35200, rate: 0.15 },
      { max: 60000, rate: 0.185 },
      { max: Infinity, rate: 0.225 }
    ]
  },
  andalucia: {
    nombre: 'Andalucía',
    tramos: [
      { max: 13000, rate: 0.095 },
      { max: 21100, rate: 0.12 },
      { max: 35200, rate: 0.15 },
      { max: 60000, rate: 0.185 },
      { max: Infinity, rate: 0.225 }
    ]
  },
  aragon: {
    nombre: 'Aragón',
    tramos: [
      { max: 13072.5, rate: 0.095 },
      { max: 21210, rate: 0.12 },
      { max: 36960, rate: 0.15 },
      { max: 52500, rate: 0.185 },
      { max: 60000, rate: 0.205 },
      { max: 80000, rate: 0.23 },
      { max: 90000, rate: 0.24 },
      { max: 130000, rate: 0.25 },
      { max: Infinity, rate: 0.255 }
    ]
  },
  asturias: {
    nombre: 'Principado de Asturias',
    tramos: [
      { max: 12450, rate: 0.09 },
      { max: 17707.2, rate: 0.12 },
      { max: 33007.2, rate: 0.15 },
      { max: 53407.2, rate: 0.195 },
      { max: 70000, rate: 0.235 },
      { max: 90000, rate: 0.245 },
      { max: 175000, rate: 0.255 },
      { max: Infinity, rate: 0.26 }
    ]
  },
  baleares: {
    nombre: 'Illes Balears',
    tramos: [
      { max: 12450, rate: 0.09 },
      { max: 13000, rate: 0.10 },
      { max: 20200, rate: 0.12 },
      { max: 21100, rate: 0.1375 },
      { max: 35200, rate: 0.15 },
      { max: 50000, rate: 0.185 },
      { max: 60000, rate: 0.195 },
      { max: 90000, rate: 0.2375 },
      { max: Infinity, rate: 0.2475 }
    ]
  },
  canarias: {
    nombre: 'Canarias',
    tramos: [
      { max: 12450, rate: 0.09 },
      { max: 17707.2, rate: 0.115 },
      { max: 33007.2, rate: 0.15 },
      { max: 53407.2, rate: 0.185 },
      { max: 90000, rate: 0.22 },
      { max: 120000, rate: 0.24 },
      { max: Infinity, rate: 0.26 }
    ]
  },
  cantabria: {
    nombre: 'Cantabria',
    tramos: [
      { max: 12450, rate: 0.085 },
      { max: 20200, rate: 0.118 },
      { max: 35200, rate: 0.148 },
      { max: 60000, rate: 0.185 },
      { max: 90000, rate: 0.235 },
      { max: Infinity, rate: 0.245 }
    ]
  },
  'castilla-mancha': {
    nombre: 'Castilla-La Mancha',
    tramos: [
      { max: 12450, rate: 0.095 },
      { max: 20200, rate: 0.12 },
      { max: 35200, rate: 0.15 },
      { max: 60000, rate: 0.185 },
      { max: Infinity, rate: 0.225 }
    ]
  },
  'castilla-leon': {
    nombre: 'Castilla y León',
    tramos: [
      { max: 12450, rate: 0.09 },
      { max: 20200, rate: 0.115 },
      { max: 35200, rate: 0.143 },
      { max: 60000, rate: 0.179 },
      { max: Infinity, rate: 0.215 }
    ]
  },
  cataluna: {
    nombre: 'Cataluña',
    tramos: [
      { max: 12500, rate: 0.095 },
      { max: 22000, rate: 0.125 },
      { max: 33000, rate: 0.16 },
      { max: 53000, rate: 0.19 },
      { max: 90000, rate: 0.215 },
      { max: 120000, rate: 0.235 },
      { max: 175000, rate: 0.245 },
      { max: Infinity, rate: 0.255 }
    ]
  },
  valencia: {
    nombre: 'Comunitat Valenciana',
    tramos: [
      { max: 12000, rate: 0.09 },
      { max: 22000, rate: 0.12 },
      { max: 32000, rate: 0.15 },
      { max: 42000, rate: 0.175 },
      { max: 52000, rate: 0.20 },
      { max: 62000, rate: 0.225 },
      { max: 72000, rate: 0.25 },
      { max: 100000, rate: 0.265 },
      { max: 150000, rate: 0.275 },
      { max: 200000, rate: 0.285 },
      { max: Infinity, rate: 0.295 }
    ]
  },
  extremadura: {
    nombre: 'Extremadura',
    tramos: [
      { max: 12450, rate: 0.08 },
      { max: 20200, rate: 0.11 },
      { max: 25000, rate: 0.132 },
      { max: 35200, rate: 0.15 },
      { max: 45000, rate: 0.185 },
      { max: 60000, rate: 0.21 },
      { max: 90000, rate: 0.235 },
      { max: Infinity, rate: 0.25 }
    ]
  },
  galicia: {
    nombre: 'Galicia',
    tramos: [
      { max: 12450, rate: 0.09 },
      { max: 20200, rate: 0.115 },
      { max: 35200, rate: 0.15 },
      { max: 60000, rate: 0.185 },
      { max: Infinity, rate: 0.225 }
    ]
  },
  madrid: {
    nombre: 'Comunidad de Madrid',
    tramos: [
      { max: 12450, rate: 0.085 },
      { max: 20200, rate: 0.107 },
      { max: 35200, rate: 0.14 },
      { max: 60000, rate: 0.175 },
      { max: Infinity, rate: 0.205 }
    ]
  },
  murcia: {
    nombre: 'Región de Murcia',
    tramos: [
      { max: 12450, rate: 0.095 },
      { max: 20200, rate: 0.12 },
      { max: 35200, rate: 0.15 },
      { max: 60000, rate: 0.185 },
      { max: Infinity, rate: 0.225 }
    ]
  },
  'la-rioja': {
    nombre: 'La Rioja',
    tramos: [
      { max: 12450, rate: 0.08 },
      { max: 18000, rate: 0.11 },
      { max: 31200, rate: 0.14 },
      { max: 35200, rate: 0.15 },
      { max: 54000, rate: 0.19 },
      { max: 60000, rate: 0.205 },
      { max: 120000, rate: 0.25 },
      { max: Infinity, rate: 0.27 }
    ]
  }
};

// Seguridad Social trabajador 2026:
// Contingencias comunes (4,70 %) + Desempleo (1,55 %) + FP (0,10 %) + MEI 2026 (0,15 %) = 6,50 %
const SS_TIPO_TRABAJADOR = 0.065;
// Base máxima de cotización 2026: 5.101,20 €/mes * 12 = 61.214,40 €/año
const SS_BASE_MAXIMA_ANUAL = 61214.40;
// Cuota adicional de solidaridad 2026 (parte del trabajador sobre exceso de base máxima)
const SS_SOLIDARIDAD_TRAMOS = [
  { minFactor: 1.0, maxFactor: 1.10, rate: 0.0019 },
  { minFactor: 1.10, maxFactor: 1.50, rate: 0.0021 },
  { minFactor: 1.50, maxFactor: Infinity, rate: 0.0024 }
];
// Otros gastos deducibles generales de rendimientos del trabajo
const OTROS_GASTOS_DEDUCIBLES = 2000;

// Mínimos personales y familiares (normativa general LIRPF)
const MINIMO_CONTRIBUYENTE_BASE = 5550;
const INCREMENTO_MAYOR_65 = 1150;
const INCREMENTO_MAYOR_75 = 2550; // 1.150 + 1.400
const MINIMO_HIJOS_ORDEN = [2400, 2700, 4000, 4500];
const MINIMO_MENOR_3 = 2800;
const REDUCCION_MONOPARENTAL = 2150;
const REDUCCION_CONJUNTA = 3400;
const MINIMO_DISCAPACIDAD = {
  ninguna: 0,
  '33': 3000,
  '33_asistencia': 6000, // 3.000 + 3.000 asistencia/movilidad reducida
  '65': 12000 // 9.000 + 3.000 gastos de asistencia obligatorios (Art. 60.1 LIRPF)
};

const DEFAULT_OPCIONES = {
  comunidad: 'general',
  situacion: 'individual',
  hijos: 0,
  menores3: 0,
  discapacidad: 'ninguna'
};

const MAX_INPUT = 10000000;

function formatShortThreshold(val) {
  if (val === 0) return '0';
  if (val >= 1000) {
    const k = val / 1000;
    const rounded = Math.round(k * 100) / 100;
    return `${String(rounded).replace('.', ',')}k`;
  }
  return String(val);
}

function formatStaticEuroLabel(val) {
  const rounded = Math.round(val * 100) / 100;
  const parts = rounded.toFixed(Math.abs(rounded - Math.round(rounded)) < 0.005 ? 0 : 2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return parts.length > 1 ? `${parts[0]},${parts[1]}\u00A0€` : `${parts[0]}\u00A0€`;
}

function rateAt(escala, value) {
  for (const tramo of escala) {
    if (value <= tramo.max) return tramo.rate;
  }
  return escala[escala.length - 1].rate;
}

function combinarEscalas(estatal, autonomica) {
  const cutSet = new Set([0]);
  estatal.forEach((t) => { if (Number.isFinite(t.max)) cutSet.add(t.max); });
  autonomica.forEach((t) => { if (Number.isFinite(t.max)) cutSet.add(t.max); });

  const cuts = Array.from(cutSet).sort((a, b) => a - b);
  cuts.push(Infinity);

  const merged = [];
  for (let i = 0; i < cuts.length - 1; i += 1) {
    const min = cuts[i];
    const max = cuts[i + 1];
    const probe = Number.isFinite(max) ? (min + max) / 2 : min + 1;
    const rate = Math.round((rateAt(estatal, probe) + rateAt(autonomica, probe)) * 100000) / 100000;

    if (merged.length > 0 && Math.abs(merged[merged.length - 1].rate - rate) < 1e-6) {
      merged[merged.length - 1].max = max;
    } else {
      merged.push({ min, max, rate });
    }
  }

  return merged.map((t, idx) => ({
    id: idx + 1,
    min: t.min,
    max: t.max,
    rate: t.rate,
    ratePct: Math.round(t.rate * 10000) / 100,
    label: Number.isFinite(t.max)
      ? `${formatStaticEuroLabel(t.min)} – ${formatStaticEuroLabel(t.max)}`
      : `Más de ${formatStaticEuroLabel(t.min)}`,
    shortRange: Number.isFinite(t.max)
      ? `${formatShortThreshold(t.min)}–${formatShortThreshold(t.max)}`
      : `> ${formatShortThreshold(t.min)}`
  }));
}

function obtenerEscalaComunidad(comunidadKey) {
  const key = ESCALAS_AUTONOMICAS[comunidadKey] ? comunidadKey : 'general';
  const entry = ESCALAS_AUTONOMICAS[key];
  return {
    key,
    nombre: entry.nombre,
    tramos: combinarEscalas(ESCALA_ESTATAL, entry.tramos)
  };
}

const TRAMOS_IRPF = obtenerEscalaComunidad('general').tramos;

function parseSpanishNumber(value) {
  if (typeof value === 'number') return value;
  const str = String(value ?? '').trim();
  if (!str) return 0;

  let cleaned = str.replace(/[^\d.,-]/g, '');
  if (!cleaned) return 0;

  if (cleaned.includes(',')) {
    cleaned = cleaned.replace(/\./g, '').replace(',', '.');
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(cleaned)) {
    cleaned = cleaned.replace(/\./g, '');
  } else {
    const dotParts = cleaned.split('.');
    if (dotParts.length > 2) {
      cleaned = cleaned.replace(/\./g, '');
    }
  }

  return Number(cleaned);
}

function sanitizeAmount(value) {
  const num = parseSpanishNumber(value);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.min(num, MAX_INPUT);
}

function amountInBracket(amount, min, max) {
  if (amount <= min) return 0;
  return Math.min(amount, max) - min;
}

function getMarginalRate(baseLiquidable, tramos) {
  if (baseLiquidable <= 0) return 0;
  for (let i = tramos.length - 1; i >= 0; i -= 1) {
    if (baseLiquidable > tramos[i].min) {
      return tramos[i].ratePct;
    }
  }
  return tramos[0].ratePct;
}

function aplicarEscala(importe, tramos) {
  if (importe <= 0) return 0;
  let cuota = 0;
  for (const tramo of tramos) {
    cuota += amountInBracket(importe, tramo.min, tramo.max) * tramo.rate;
  }
  return cuota;
}

/**
 * Calcula la cotización anual del trabajador a la Seguridad Social,
 * respetando el tope de base máxima e incluyendo la cuota adicional de solidaridad.
 */
function calcularSeguridadSocial(sueldoBruto) {
  if (sueldoBruto <= 0) return 0;
  const baseCotizacion = Math.min(sueldoBruto, SS_BASE_MAXIMA_ANUAL);
  let cuota = baseCotizacion * SS_TIPO_TRABAJADOR;

  if (sueldoBruto > SS_BASE_MAXIMA_ANUAL) {
    for (const tramo of SS_SOLIDARIDAD_TRAMOS) {
      const min = SS_BASE_MAXIMA_ANUAL * tramo.minFactor;
      const max = tramo.maxFactor === Infinity ? Infinity : SS_BASE_MAXIMA_ANUAL * tramo.maxFactor;
      const exceso = amountInBracket(sueldoBruto, min, max);
      cuota += exceso * tramo.rate;
    }
  }

  return cuota;
}

function calcularMinimoPersonalFamiliar(opcionesInput = {}) {
  const opts = { ...DEFAULT_OPCIONES, ...opcionesInput };
  const hijos = Math.max(0, Math.min(5, Math.floor(Number(opts.hijos) || 0)));
  const menores3 = Math.max(0, Math.min(hijos, Math.floor(Number(opts.menores3) || 0)));
  const situacion = opts.situacion || 'individual';
  const discapacidad = Object.prototype.hasOwnProperty.call(MINIMO_DISCAPACIDAD, opts.discapacidad)
    ? opts.discapacidad
    : 'ninguna';

  const baseContribuyente = MINIMO_CONTRIBUYENTE_BASE;
  let incrementoEdad = 0;
  if (situacion === 'mayor65') incrementoEdad = INCREMENTO_MAYOR_65;
  else if (situacion === 'mayor75') incrementoEdad = INCREMENTO_MAYOR_75;

  let reduccionBaseFamiliar = 0;
  if (situacion === 'monoparental') reduccionBaseFamiliar = REDUCCION_MONOPARENTAL;
  else if (situacion === 'conjunta') reduccionBaseFamiliar = REDUCCION_CONJUNTA;

  let minimoHijos = 0;
  for (let i = 0; i < hijos; i += 1) {
    minimoHijos += MINIMO_HIJOS_ORDEN[Math.min(i, MINIMO_HIJOS_ORDEN.length - 1)];
  }
  const minimoMenores3 = menores3 * MINIMO_MENOR_3;
  const minimoDiscapacidad = MINIMO_DISCAPACIDAD[discapacidad];

  const total = baseContribuyente + incrementoEdad + minimoHijos + minimoMenores3 + minimoDiscapacidad;

  return {
    baseContribuyente,
    incrementoEdad,
    minimoHijos,
    minimoMenores3,
    minimoDiscapacidad,
    reduccionBaseFamiliar,
    total,
    hijos,
    menores3,
    situacion,
    discapacidad
  };
}

function calcularBaseLiquidable(sueldoBruto, seguridadSocial, reduccionBaseFamiliar = 0) {
  if (sueldoBruto <= 0) return 0;
  return Math.max(0, sueldoBruto - seguridadSocial - OTROS_GASTOS_DEDUCIBLES - reduccionBaseFamiliar);
}

/**
 * Calcula SS, base liquidable, mínimo personal y familiar, IRPF por tramos y neto
 * antes y después de una subida salarial.
 */
function calcularIRPF(sueldoBrutoInput, subidaInput, opcionesInput = {}) {
  const opciones = { ...DEFAULT_OPCIONES, ...opcionesInput };
  const escalaInfo = obtenerEscalaComunidad(opciones.comunidad);
  const escalaActiva = escalaInfo.tramos;
  const mpf = calcularMinimoPersonalFamiliar(opciones);

  const esPersonalizado =
    escalaInfo.key !== 'general' ||
    mpf.situacion !== 'individual' ||
    mpf.hijos > 0 ||
    mpf.menores3 > 0 ||
    mpf.discapacidad !== 'ninguna';

  const sueldoAntes = sanitizeAmount(sueldoBrutoInput);
  const subida = sanitizeAmount(subidaInput);
  const sueldoDespues = sueldoAntes + subida;

  const ssAntes = calcularSeguridadSocial(sueldoAntes);
  const ssDespues = calcularSeguridadSocial(sueldoDespues);
  const ssExtra = ssDespues - ssAntes;

  const baseLiquidableAntes = calcularBaseLiquidable(sueldoAntes, ssAntes, mpf.reduccionBaseFamiliar);
  const baseLiquidableDespues = calcularBaseLiquidable(sueldoDespues, ssDespues, mpf.reduccionBaseFamiliar);
  const deltaBaseLiquidable = baseLiquidableDespues - baseLiquidableAntes;

  let cuotaBrutaAntes = 0;
  let cuotaBrutaDespues = 0;

  const tramos = escalaActiva.map((tramo) => {
    const baseEnTramo = amountInBracket(baseLiquidableAntes, tramo.min, tramo.max);
    const totalEnTramo = amountInBracket(baseLiquidableDespues, tramo.min, tramo.max);
    const subidaEnTramo = Math.max(0, totalEnTramo - baseEnTramo);

    const irpfBaseTramo = baseEnTramo * tramo.rate;
    const irpfTotalTramo = totalEnTramo * tramo.rate;
    const irpfSubidaTramo = subidaEnTramo * tramo.rate;
    const netoSubidaTramo = subidaEnTramo - irpfSubidaTramo;

    cuotaBrutaAntes += irpfBaseTramo;
    cuotaBrutaDespues += irpfTotalTramo;

    return {
      ...tramo,
      baseEnTramo,
      subidaEnTramo,
      totalEnTramo,
      irpfBaseTramo,
      irpfTotalTramo,
      irpfSubidaTramo,
      netoSubidaTramo
    };
  });

  // Aplicación del mínimo personal y familiar según LIRPF:
  // Cuota = Tarifa(Base liquidable) - Tarifa(min(Base liquidable, MPF))
  const cuotaMinimoAntes = aplicarEscala(Math.min(baseLiquidableAntes, mpf.total), escalaActiva);
  const cuotaMinimoDespues = aplicarEscala(Math.min(baseLiquidableDespues, mpf.total), escalaActiva);

  const irpfAntes = Math.max(0, cuotaBrutaAntes - cuotaMinimoAntes);
  const irpfDespues = Math.max(0, cuotaBrutaDespues - cuotaMinimoDespues);

  const netoAntes = sueldoAntes - ssAntes - irpfAntes;
  const netoDespues = sueldoDespues - ssDespues - irpfDespues;
  const irpfExtra = irpfDespues - irpfAntes;
  const netoExtra = netoDespues - netoAntes;

  const tipoMedioAntes = sueldoAntes > 0 ? (irpfAntes / sueldoAntes) * 100 : 0;
  const tipoMedioDespues = sueldoDespues > 0 ? (irpfDespues / sueldoDespues) * 100 : 0;
  const tipoMarginalAntes = getMarginalRate(baseLiquidableAntes, escalaActiva);
  const tipoMarginalDespues = getMarginalRate(baseLiquidableDespues, escalaActiva);
  const tipoEfectivoSubida = subida > 0 ? ((irpfExtra + ssExtra) / subida) * 100 : 0;
  const pctConservadoSubida = subida > 0 ? (netoExtra / subida) * 100 : 0;

  return {
    sueldoAntes,
    subida,
    sueldoDespues,
    ssAntes,
    ssDespues,
    ssExtra,
    baseLiquidableAntes,
    baseLiquidableDespues,
    deltaBaseLiquidable,
    cuotaBrutaAntes,
    cuotaBrutaDespues,
    cuotaMinimoAntes,
    cuotaMinimoDespues,
    irpfAntes,
    irpfDespues,
    irpfExtra,
    netoAntes,
    netoDespues,
    netoExtra,
    tipoMedioAntes,
    tipoMedioDespues,
    tipoMarginalAntes,
    tipoMarginalDespues,
    tipoEfectivoSubida,
    pctConservadoSubida,
    saltoDeTramo: subida > 0 && baseLiquidableAntes > 0 && tipoMarginalDespues > tipoMarginalAntes,
    comunidadKey: escalaInfo.key,
    comunidadNombre: escalaInfo.nombre,
    mpf,
    esPersonalizado,
    tramos
  };
}

/**
 * Calcula el salario neto anual y por paga (12 o 14 pagas) reutilizando
 * directamente calcularIRPF(sueldoBruto, 0, opciones) sin duplicar ninguna fórmula.
 */
function calcularSalarioNeto(sueldoBrutoInput, numPagasInput = 12, opcionesInput = {}) {
  const numPagas = Number(numPagasInput) === 14 ? 14 : 12;
  const base = calcularIRPF(sueldoBrutoInput, 0, opcionesInput);
  const sueldoBruto = base.sueldoAntes;
  const ssAnual = base.ssAntes;
  const irpfAnual = base.irpfAntes;
  const netoAnual = base.netoAntes;
  const netoPorPaga = netoAnual / numPagas;
  const neto12Pagas = netoAnual / 12;
  const neto14Pagas = netoAnual / 14;

  const pctNeto = sueldoBruto > 0 ? (netoAnual / sueldoBruto) * 100 : 0;
  const pctSS = sueldoBruto > 0 ? (ssAnual / sueldoBruto) * 100 : 0;
  const pctIRPF = sueldoBruto > 0 ? (irpfAnual / sueldoBruto) * 100 : 0;

  return {
    sueldoBruto,
    numPagas,
    ssAnual,
    baseLiquidable: base.baseLiquidableAntes,
    cuotaMinimo: base.cuotaMinimoAntes,
    irpfAnual,
    netoAnual,
    netoPorPaga,
    neto12Pagas,
    neto14Pagas,
    retencionEfectiva: base.tipoMedioAntes,
    tipoMarginal: base.baseLiquidableAntes > 0 ? base.tipoMarginalAntes : 0,
    pctNeto,
    pctSS,
    pctIRPF,
    comunidadKey: base.comunidadKey,
    comunidadNombre: base.comunidadNombre,
    mpf: base.mpf,
    esPersonalizado: base.esPersonalizado,
    tramos: base.tramos
  };
}

function computeNiceMax(maxVal) {
  if (maxVal <= 0) return 20000;
  const roughStep = maxVal / 4;
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const residual = roughStep / magnitude;
  let niceStep;
  if (residual <= 1) niceStep = 1 * magnitude;
  else if (residual <= 2) niceStep = 2 * magnitude;
  else if (residual <= 2.5) niceStep = 2.5 * magnitude;
  else if (residual <= 5) niceStep = 5 * magnitude;
  else niceStep = 10 * magnitude;
  return niceStep * 4;
}

/* ==========================================================================
   Interfaz de usuario (solo en navegador)
   ========================================================================== */
if (typeof document !== 'undefined') {
  function createEuroFormatter(maxFractionDigits) {
    try {
      return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: maxFractionDigits,
        useGrouping: 'always'
      });
    } catch {
      return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: maxFractionDigits
      });
    }
  }

  function createNumberFormatter(maxFractionDigits) {
    try {
      return new Intl.NumberFormat('es-ES', {
        minimumFractionDigits: maxFractionDigits,
        maximumFractionDigits: maxFractionDigits,
        useGrouping: 'always'
      });
    } catch {
      return new Intl.NumberFormat('es-ES', {
        minimumFractionDigits: maxFractionDigits,
        maximumFractionDigits: maxFractionDigits
      });
    }
  }

  const fmtCurrency = createEuroFormatter(2);
  const fmtCurrencyInt = createEuroFormatter(0);
  const fmtNumberDec = createNumberFormatter(2);
  const fmtNumberInt = createNumberFormatter(0);

  const fmtPct = new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  function formatEuro(amount) {
    const rounded = Math.round(amount * 100) / 100;
    const isWhole = Math.abs(rounded - Math.round(rounded)) < 0.005;
    return isWhole ? fmtCurrencyInt.format(Math.round(rounded)) : fmtCurrency.format(rounded);
  }

  function formatAmountPlain(amount) {
    const rounded = Math.round(amount * 100) / 100;
    const isWhole = Math.abs(rounded - Math.round(rounded)) < 0.005;
    return isWhole ? fmtNumberInt.format(Math.round(rounded)) : fmtNumberDec.format(rounded);
  }

  function formatRateNum(value) {
    const rounded = Math.round(value * 100) / 100;
    if (Math.abs(rounded - Math.round(rounded)) < 0.005) {
      return String(Math.round(rounded));
    }
    return String(rounded).replace('.', ',');
  }

  function formatRatePct(value) {
    return `${formatRateNum(value)} %`;
  }

  const SHARE_TITLE = '¿Te compensa aceptar la subida?';
  const SHARE_TEXT = '¿Te compensa aceptar la subida? Descubre cuánto te llevas en neto:';
  const NETO_SHARE_TITLE = 'Calculadora de salario neto en España';
  const NETO_SHARE_TEXT = 'Calcula cuánto te queda en salario neto al año y al mes (12 o 14 pagas):';
  const TOOL_META = {
    subida: {
      docTitle: '¿Te compensa aceptar la subida? — Calculadora de salto de tramo del IRPF',
      h1: '¿Te compensa aceptar la subida?',
      leadShort: 'Descubre cuánto te llevas en neto en 10 segundos.',
      leadExtra: ' El IRPF es <strong>progresivo por tramos</strong>: el porcentaje más alto solo se aplica a la parte que supera el límite, nunca a todo tu salario.'
    },
    neto: {
      docTitle: 'Calculadora de salario neto en España — 12 o 14 pagas e IRPF',
      h1: '¿Cuánto te queda en salario neto?',
      leadShort: 'Calcula tu neto anual y por paga en 10 segundos.',
      leadExtra: ' Estimación orientativa con Seguridad Social 2026, tramos progresivos del IRPF y tus ajustes autonómicos o familiares.'
    }
  };

  function getCanonicalShareUrl(tool = 'subida') {
    const hash = tool === 'neto' ? '#salario-neto' : '';
    if (
      typeof window !== 'undefined' &&
      window.location &&
      (window.location.protocol === 'http:' || window.location.protocol === 'https:')
    ) {
      return `${window.location.origin}${window.location.pathname}${hash}`;
    }
    return `https://calculador-tramos-psi.vercel.app/${hash}`;
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback manual abajo
      }
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function getDisplaySiteUrl() {
    if (
      typeof window !== 'undefined' &&
      window.location &&
      (window.location.protocol === 'http:' || window.location.protocol === 'https:') &&
      window.location.hostname !== 'localhost' &&
      window.location.hostname !== '127.0.0.1'
    ) {
      return window.location.host;
    }
    return 'calculador-tramos-psi.vercel.app';
  }

  function createShareCardCanvas(r) {
    const W = 1200;
    const H = 675;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const serifStack = 'Georgia, "Palatino Linotype", "Book Antiqua", Cambria, "Times New Roman", serif';
    const sansStack = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

    ctx.fillStyle = '#f7f4ee';
    ctx.fillRect(0, 0, W, H);

    const padX = 60;
    const contentW = W - padX * 2;
    ctx.textBaseline = 'top';

    // 1. Filete superior editorial + cabecera: "¿Te compensa aceptar la subida?" y estado de tramo
    ctx.fillStyle = '#141413';
    ctx.fillRect(padX, 32, contentW, 4);

    ctx.font = `700 28px ${serifStack}`;
    ctx.fillStyle = '#141413';
    ctx.fillText('¿Te compensa aceptar la subida?', padX, 49);

    const isJump = r.saltoDeTramo;
    const badgeText = isJump
      ? 'HAS CAMBIADO DE TRAMO'
      : (r.subida > 0 ? 'MISMO TRAMO MARGINAL' : 'IRPF POR TRAMOS');
    ctx.font = `700 20px ${sansStack}`;
    ctx.fillStyle = isJump ? '#9f1b1b' : '#66625b';
    ctx.textAlign = 'right';
    ctx.fillText(badgeText, padX + contentW, 55);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#d3cdc1';
    ctx.fillRect(padX, 94, contentW, 1);

    // 2. Contexto en grande y claro: sueldo actual -> nuevo salario y subida
    const ctxBoxY = 112;
    const ctxBoxH = 62;
    ctx.fillStyle = '#efebe2';
    ctx.fillRect(padX, ctxBoxY, contentW, ctxBoxH);
    ctx.strokeStyle = '#d3cdc1';
    ctx.lineWidth = 1;
    ctx.strokeRect(padX + 0.5, ctxBoxY + 0.5, contentW - 1, ctxBoxH - 1);

    const sueldoAntesTxt = formatEuro(r.sueldoAntes);
    const sueldoDespuesTxt = formatEuro(r.sueldoDespues);
    const subidaTxt = formatEuro(r.subida);

    if (r.subida > 0) {
      const partSalary = `${sueldoAntesTxt}  →  ${sueldoDespuesTxt}`;
      const partSep = '   ·   ';
      const partRaise = `Subida +${subidaTxt}`;

      ctx.font = `700 28px ${sansStack}`;
      const wSalary = ctx.measureText(partSalary).width;
      const wSep = ctx.measureText(partSep).width;
      const wRaise = ctx.measureText(partRaise).width;
      const totalContextW = wSalary + wSep + wRaise;
      const startX = padX + Math.max(24, (contentW - totalContextW) / 2);

      ctx.fillStyle = '#141413';
      ctx.fillText(partSalary, startX, ctxBoxY + 17);
      ctx.fillStyle = '#66625b';
      ctx.fillText(partSep, startX + wSalary, ctxBoxY + 17);
      ctx.fillStyle = '#14532d';
      ctx.fillText(partRaise, startX + wSalary + wSep, ctxBoxY + 17);
    } else {
      ctx.font = `700 26px ${sansStack}`;
      ctx.fillStyle = '#383632';
      ctx.textAlign = 'center';
      ctx.fillText(`Sueldo bruto actual: ${sueldoAntesTxt} · Sin subida introducida`, padX + contentW / 2, ctxBoxY + 18);
      ctx.textAlign = 'left';
    }

    // 3. Ganancia neta al año en grande en verde + mensual y porcentaje neto de la subida
    const netoExtraTexto = formatAmountPlain(r.netoExtra);
    const gainAmountText = `+${netoExtraTexto} €`;
    const gainSuffixText = ' netos al año';

    ctx.font = `700 72px ${serifStack}`;
    let gainFontSize = 72;
    let suffixFontSize = 44;
    let wGain = ctx.measureText(gainAmountText).width;
    ctx.font = `700 ${suffixFontSize}px ${serifStack}`;
    let wSuffix = ctx.measureText(gainSuffixText).width;

    if (wGain + wSuffix > contentW) {
      gainFontSize = 58;
      suffixFontSize = 36;
      ctx.font = `700 ${gainFontSize}px ${serifStack}`;
      wGain = ctx.measureText(gainAmountText).width;
      ctx.font = `700 ${suffixFontSize}px ${serifStack}`;
      wSuffix = ctx.measureText(gainSuffixText).width;
    }

    const gainY = 198;
    ctx.font = `700 ${gainFontSize}px ${serifStack}`;
    ctx.fillStyle = '#14532d';
    ctx.fillText(gainAmountText, padX, gainY);

    ctx.font = `700 ${suffixFontSize}px ${serifStack}`;
    ctx.fillStyle = '#141413';
    ctx.fillText(gainSuffixText, padX + wGain, gainY + (gainFontSize - suffixFontSize) - 4);

    ctx.font = `600 25px ${sansStack}`;
    ctx.fillStyle = '#383632';
    const extraMesTexto = formatAmountPlain(r.netoExtra / 12);
    const subNeto = r.subida > 0
      ? `+${extraMesTexto} €/mes en 12 pagas  ·  Te quedas el ${formatPct(r.pctConservadoSubida)} neto de la subida`
      : 'Introduce una subida o un nuevo salario mayor para ver la ganancia neta.';
    ctx.fillText(subNeto, padX, 286, contentW);

    // 4. Bloque de dos columnas: tipo medio real y tipo marginal (antes -> después)
    const metricsTop = 342;
    ctx.fillStyle = '#141413';
    ctx.fillRect(padX, metricsTop, contentW, 2);

    const colW = contentW / 2;
    const midX = padX + colW;
    ctx.fillStyle = '#d3cdc1';
    ctx.fillRect(midX, metricsTop + 18, 1, 126);

    const tipoAntes = formatRateNum(r.tipoMarginalAntes);
    const tipoDespues = formatRateNum(r.tipoMarginalDespues);

    // Columna izquierda: Tipo medio real antes y después
    ctx.font = `700 19px ${sansStack}`;
    ctx.fillStyle = '#66625b';
    ctx.fillText('TIPO MEDIO REAL (ANTES → DESPUÉS)', padX, metricsTop + 20, colW - 28);

    ctx.font = `700 44px ${sansStack}`;
    ctx.fillStyle = '#141413';
    ctx.fillText(
      `${formatPct(r.tipoMedioAntes)}  →  ${formatPct(r.tipoMedioDespues)}`,
      padX,
      metricsTop + 56,
      colW - 28
    );

    ctx.font = `400 20px ${sansStack}`;
    ctx.fillStyle = '#66625b';
    ctx.fillText('IRPF efectivo sobre tu sueldo bruto total', padX, metricsTop + 112, colW - 28);

    // Columna derecha: Tipo marginal antes y después
    const col2X = midX + 36;
    ctx.font = `700 19px ${sansStack}`;
    ctx.fillStyle = '#66625b';
    ctx.fillText('TIPO MARGINAL (ÚLTIMO TRAMO)', col2X, metricsTop + 20, colW - 36);

    ctx.font = `700 44px ${sansStack}`;
    ctx.fillStyle = '#141413';
    ctx.fillText(
      `${tipoAntes} %  →  ${tipoDespues} %`,
      col2X,
      metricsTop + 56,
      colW - 36
    );

    ctx.font = `400 20px ${sansStack}`;
    ctx.fillStyle = '#66625b';
    ctx.fillText('Solo se aplica a la parte en ese tramo', col2X, metricsTop + 112, colW - 36);

    // 5. Frase corta explicativa
    const phraseLineY = 502;
    ctx.fillStyle = '#d3cdc1';
    ctx.fillRect(padX, phraseLineY, contentW, 1);

    ctx.font = `600 24px ${sansStack}`;
    ctx.fillStyle = '#141413';
    ctx.fillText(
      'Solo la parte que supera el límite tributa al tipo nuevo, nunca todo tu sueldo.',
      padX,
      phraseLineY + 24,
      contentW
    );

    // 6. Pie con nombre de la herramienta y URL visible
    const footerLineY = 582;
    ctx.fillStyle = '#141413';
    ctx.fillRect(padX, footerLineY, contentW, 2);

    ctx.font = `700 21px ${serifStack}`;
    ctx.fillStyle = '#141413';
    const footTitle = 'Calculadora de subida salarial e IRPF';
    const footLeft = r.comunidadKey === 'general'
      ? `${footTitle} · Orientativa`
      : `${footTitle} · ${r.comunidadNombre}`;
    ctx.fillText(footLeft, padX, footerLineY + 24, contentW * 0.64);

    ctx.font = `700 22px ${sansStack}`;
    ctx.fillStyle = '#14532d';
    ctx.textAlign = 'right';
    ctx.fillText(getDisplaySiteUrl(), padX + contentW, footerLineY + 23);
    ctx.textAlign = 'left';

    return canvas;
  }

  function triggerImageDownload(r) {
    const canvas = createShareCardCanvas(r);
    const filename = 'resumen-subida-irpf.png';

    const finishWithHref = (href, revokeAfter) => {
      const link = document.createElement('a');
      link.href = href;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (revokeAfter) {
        setTimeout(() => URL.revokeObjectURL(href), 1500);
      }
    };

    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => {
        if (blob) {
          finishWithHref(URL.createObjectURL(blob), true);
        } else {
          finishWithHref(canvas.toDataURL('image/png'), false);
        }
      }, 'image/png');
    } else {
      finishWithHref(canvas.toDataURL('image/png'), false);
    }
  }

  function formatAxisEuro(amount) {
    if (amount === 0) return '0 €';
    if (amount >= 1000000) {
      const m = amount / 1000000;
      return `${Number.isInteger(m) ? m : m.toFixed(1).replace('.', ',')} M€`;
    }
    return `${fmtNumberInt.format(Math.round(amount))} €`;
  }

  function formatBarLabel(amount, compact) {
    if (amount >= 1000000) {
      return formatAxisEuro(amount);
    }
    if (compact && amount >= 1000) {
      const k = Math.round((amount / 1000) * 10) / 10;
      return `${String(k).replace('.', ',')}k €`;
    }
    if (amount >= 1000) {
      return `${fmtNumberInt.format(Math.round(amount))} €`;
    }
    return formatEuro(amount);
  }

  function formatInputFieldValue(rawText) {
    const str = String(rawText ?? '');
    const stripped = str.replace(/[^\d,]/g, '');
    if (!stripped) return '';

    const hasComma = stripped.includes(',');
    const parts = stripped.split(',');
    const intDigits = parts[0].replace(/^0+(?=\d)/, '') || '0';
    const intNum = Math.min(Number(intDigits), MAX_INPUT);
    const formattedInt = fmtNumberInt.format(intNum);

    if (hasComma) {
      const decDigits = parts.slice(1).join('').slice(0, 2);
      return `${formattedInt},${decDigits} €`;
    }
    return `${formattedInt} €`;
  }

  function formatInputFromNumber(num) {
    const safe = sanitizeAmount(num);
    return `${formatAmountPlain(safe)} €`;
  }

  function countNumericCharsBefore(text, pos) {
    let count = 0;
    for (let i = 0; i < Math.min(pos, text.length); i += 1) {
      if (/[\d,]/.test(text[i])) count += 1;
    }
    return count;
  }

  function findCursorPosAfterNumericCount(text, targetCount) {
    if (targetCount <= 0) return 0;
    let seen = 0;
    for (let i = 0; i < text.length; i += 1) {
      if (/[\d,]/.test(text[i])) {
        seen += 1;
        if (seen === targetCount) return i + 1;
      }
    }
    const euroIdx = text.indexOf(' €');
    return euroIdx >= 0 ? euroIdx : text.length;
  }

  function applyLiveCurrencyMask(inputEl) {
    const raw = inputEl.value;
    const prevPos = inputEl.selectionStart ?? raw.length;
    const numericCountBefore = countNumericCharsBefore(raw, prevPos);

    const formatted = formatInputFieldValue(raw);
    inputEl.value = formatted;

    if (document.activeElement === inputEl && formatted) {
      const nextPos = findCursorPosAfterNumericCount(formatted, numericCountBefore);
      inputEl.setSelectionRange(nextPos, nextPos);
    }
  }

  function formatPct(value) {
    return `${fmtPct.format(value)} %`;
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  const els = {
    toolTabs: Array.from(document.querySelectorAll('.tool-tab')),
    panelSubida: document.getElementById('panel-subida'),
    panelNeto: document.getElementById('panel-salario-neto'),
    siteH1: document.getElementById('site-h1'),
    siteLeadShort: document.getElementById('site-lead-short'),
    siteLeadExtra: document.getElementById('site-lead-extra'),
    ajustesSlotSubida: document.getElementById('ajustes-slot-subida'),
    ajustesSlotNeto: document.getElementById('ajustes-slot-neto'),
    modeBtns: Array.from(document.querySelectorAll('.mode-btn')),
    labelSueldo: document.getElementById('label-sueldo-bruto'),
    labelSubida: document.getElementById('label-subida-salarial'),
    ayudaSubida: document.getElementById('ayuda-subida'),
    modoNuevoNota: document.getElementById('modo-nuevo-nota'),
    sueldoInput: document.getElementById('sueldo-bruto'),
    subidaInput: document.getElementById('subida-salarial'),
    subidaSlider: document.getElementById('subida-slider'),
    subidaSliderValor: document.getElementById('subida-slider-valor'),
    presetBtns: Array.from(document.querySelectorAll('.preset-btn[data-sueldo]')),
    netoSueldoInput: document.getElementById('neto-sueldo-bruto'),
    netoPagasInputs: Array.from(document.querySelectorAll('input[name="netoPagas"]')),
    netoPresetBtns: Array.from(document.querySelectorAll('.neto-preset-btn')),
    netoResAnual: document.getElementById('neto-res-anual'),
    netoResPorPaga: document.getElementById('neto-res-por-paga'),
    netoHeroTrustNote: document.getElementById('neto-hero-trust-note'),
    btnNetoCompartir: document.getElementById('btn-neto-compartir'),
    btnNetoCopiar: document.getElementById('btn-neto-copiar'),
    netoAccionEstado: document.getElementById('neto-accion-estado'),
    netoLabelPaga: document.getElementById('neto-label-paga'),
    netoMetricPaga: document.getElementById('neto-metric-paga'),
    netoMetricPagaAlt: document.getElementById('neto-metric-paga-alt'),
    netoMetricSS: document.getElementById('neto-metric-ss'),
    netoMetricSSPct: document.getElementById('neto-metric-ss-pct'),
    netoMetricIRPF: document.getElementById('neto-metric-irpf'),
    netoMetricRetencion: document.getElementById('neto-metric-retencion'),
    netoMetricMarginal: document.getElementById('neto-metric-marginal'),
    netoMetricMarginalSub: document.getElementById('neto-metric-marginal-sub'),
    netoBarraBruto: document.getElementById('neto-barra-bruto'),
    netoBarra: document.getElementById('neto-barra-proporcional'),
    netoSegNeto: document.getElementById('neto-seg-neto'),
    netoSegNetoTxt: document.getElementById('neto-seg-neto-txt'),
    netoSegIrpf: document.getElementById('neto-seg-irpf'),
    netoSegIrpfTxt: document.getElementById('neto-seg-irpf-txt'),
    netoSegSS: document.getElementById('neto-seg-ss'),
    netoSegSSTxt: document.getElementById('neto-seg-ss-txt'),
    netoLegNetoPct: document.getElementById('neto-leg-neto-pct'),
    netoLegNetoEur: document.getElementById('neto-leg-neto-eur'),
    netoLegIrpfPct: document.getElementById('neto-leg-irpf-pct'),
    netoLegIrpfEur: document.getElementById('neto-leg-irpf-eur'),
    netoLegSSPct: document.getElementById('neto-leg-ss-pct'),
    netoLegSSEur: document.getElementById('neto-leg-ss-eur'),
    netoExplicacionBreve: document.getElementById('neto-explicacion-breve'),
    advancedPanel: document.getElementById('ajustes-avanzados'),
    btnToggleAvanzados: document.getElementById('btn-toggle-avanzados'),
    advancedCollapse: document.getElementById('ajustes-avanzados-contenido'),
    comunidadSelect: document.getElementById('ajuste-comunidad'),
    situacionSelect: document.getElementById('ajuste-situacion'),
    hijosSelect: document.getElementById('ajuste-hijos'),
    menores3Select: document.getElementById('ajuste-menores3'),
    discapacidadSelect: document.getElementById('ajuste-discapacidad'),
    ajustesTag: document.getElementById('ajustes-resumen-tag'),
    mpfDesglose: document.getElementById('mpf-desglose'),
    btnResetAvanzados: document.getElementById('btn-reset-avanzados'),
    veredictoCabecera: document.getElementById('veredicto-cabecera'),
    veredicto: document.getElementById('veredicto-contenido'),
    stepPanel: document.getElementById('explicacion-paso-panel'),
    btnToggleExplicacion: document.getElementById('btn-toggle-explicacion'),
    stepCollapse: document.getElementById('veredicto-detalle-wrap'),
    tablePanel: document.getElementById('tabla-tramos-panel'),
    btnToggleTabla: document.getElementById('btn-toggle-tabla'),
    tableCollapse: document.getElementById('tabla-tramos-wrap'),
    disclaimerPanel: document.getElementById('bloque-supuestos'),
    btnToggleSupuestos: document.getElementById('btn-toggle-supuestos'),
    disclaimerCollapse: document.getElementById('supuestos-contenido'),
    heroGainHeading: document.getElementById('hero-gain-heading'),
    heroTrustNote: document.getElementById('hero-trust-note'),
    btnEnviarDuda: document.getElementById('btn-enviar-duda'),
    btnCopiarEnlace: document.getElementById('btn-copiar-enlace'),
    btnDescargarImg: document.getElementById('btn-descargar-img'),
    accionEstado: document.getElementById('accion-estado'),
    netoExtra: document.getElementById('res-neto-extra'),
    netoExtraDetalle: document.getElementById('res-neto-extra-detalle'),
    medioAntes: document.getElementById('res-medio-antes'),
    medioDespues: document.getElementById('res-medio-despues'),
    medioDiff: document.getElementById('res-medio-diff'),
    marginalAntes: document.getElementById('res-marginal-antes'),
    marginalDespues: document.getElementById('res-marginal-despues'),
    marginalDiff: document.getElementById('res-marginal-diff'),
    netoAntes: document.getElementById('res-neto-antes'),
    netoDespues: document.getElementById('res-neto-despues'),
    irpfResumen: document.getElementById('res-irpf-resumen'),
    chartSvg: document.getElementById('tramos-chart'),
    chartContainer: document.getElementById('chart-container'),
    tooltip: document.getElementById('chart-tooltip'),
    tbody: document.getElementById('tramos-tbody'),
    tfoot: document.getElementById('tramos-tfoot')
  };

  function appendTextParts(parent, parts) {
    parts.forEach((part) => {
      if (typeof part === 'string') {
        parent.appendChild(document.createTextNode(part));
      } else {
        const strong = document.createElement('strong');
        if (part.cls) strong.className = part.cls;
        strong.textContent = part.strong;
        parent.appendChild(strong);
      }
    });
  }

  function createPointItem(parts) {
    const li = document.createElement('li');
    appendTextParts(li, parts);
    return li;
  }

  function renderAdvancedSummary(r) {
    if (els.ajustesTag) {
      if (r.esPersonalizado) {
        const activeParts = [];
        if (r.comunidadKey !== 'general') activeParts.push(r.comunidadNombre);
        if (r.mpf.hijos > 0) activeParts.push(`${r.mpf.hijos} ${r.mpf.hijos === 1 ? 'hijo' : 'hijos'}`);
        if (r.mpf.discapacidad !== 'ninguna') activeParts.push('discapacidad');
        if (r.mpf.situacion !== 'individual') activeParts.push(r.mpf.situacion);
        els.ajustesTag.textContent = activeParts.length === 1 && activeParts[0].length <= 16
          ? activeParts[0]
          : `${activeParts.length} ${activeParts.length === 1 ? 'ajuste' : 'ajustes'}`;
        els.ajustesTag.classList.add('is-custom');
      } else {
        els.ajustesTag.textContent = 'Por defecto';
        els.ajustesTag.classList.remove('is-custom');
      }
    }

    if (els.btnResetAvanzados) {
      els.btnResetAvanzados.hidden = !r.esPersonalizado;
    }

    if (!els.mpfDesglose) return;
    els.mpfDesglose.replaceChildren();

    const m = r.mpf;
    const sumandos = [`${formatEuro(m.baseContribuyente)} contribuyente`];
    if (m.incrementoEdad > 0) sumandos.push(`+${formatEuro(m.incrementoEdad)} edad`);
    if (m.minimoHijos > 0) sumandos.push(`+${formatEuro(m.minimoHijos)} (${m.hijos} ${m.hijos === 1 ? 'hijo' : 'hijos'})`);
    if (m.minimoMenores3 > 0) sumandos.push(`+${formatEuro(m.minimoMenores3)} (<3 años)`);
    if (m.minimoDiscapacidad > 0) sumandos.push(`+${formatEuro(m.minimoDiscapacidad)} discapacidad`);

    const parts = [
      'Escala aplicada: ', { strong: r.comunidadNombre }, '. ',
      'Mínimo personal y familiar: ', { strong: formatEuro(m.total) },
      ` (${sumandos.join(' ')}) → reduce tu cuota de IRPF en `,
      { strong: formatEuro(r.cuotaMinimoDespues) }, '.'
    ];
    if (m.reduccionBaseFamiliar > 0) {
      parts.push(
        ' Reducción adicional en base liquidable: ',
        { strong: `−${formatEuro(m.reduccionBaseFamiliar)}` }, '.'
      );
    }

    appendTextParts(els.mpfDesglose, parts);
  }

  function renderVeredicto(r) {
    const headContainer = els.veredictoCabecera || els.veredicto;
    const listContainer = els.veredicto;
    headContainer.replaceChildren();
    if (listContainer !== headContainer) {
      listContainer.replaceChildren();
    }

    const badge = document.createElement('span');
    badge.className = 'callout-badge';

    const title = document.createElement('h2');
    title.id = 'titulo-explicacion';
    title.className = 'callout-title';

    const list = document.createElement('ul');
    list.className = 'veredicto-puntos';

    if (r.sueldoDespues === 0) {
      badge.textContent = 'Sin importe introducido';
      title.textContent = 'Introduce un sueldo bruto anual y una subida para ver el desglose fiscal.';
      list.append(
        createPointItem(['Elige uno de los ', { strong: 'tres ejemplos de arriba' }, ' o escribe tus cifras.'])
      );
      headContainer.append(badge, title);
      listContainer.append(list);
      return;
    }

    if (r.subida === 0) {
      badge.textContent = 'Situación actual';
      title.textContent = `Desglose de tu sueldo actual de ${formatEuro(r.sueldoAntes)} brutos`;
      list.append(
        createPointItem([
          'Seguridad Social: ', { strong: formatEuro(r.ssAntes) },
          ' · Base liquidable: ', { strong: formatEuro(r.baseLiquidableAntes) },
          ' · Mínimo personal y familiar: ', { strong: formatEuro(r.mpf.total) }, '.'
        ]),
        createPointItem(['Mueve el deslizador o añade una subida para comprobar cómo se reparte entre tramos.'])
      );
      headContainer.append(badge, title);
      listContainer.append(list);
      return;
    }

    const tramosConSubida = r.tramos.filter((t) => t.subidaEnTramo > 0);
    const repartoParts = ['Reparto de la subida: '];
    if (tramosConSubida.length === 0) {
      repartoParts.push({ strong: '0 € en tramos de IRPF' }, ' (cubierto por SS y deducciones en base).');
    } else {
      tramosConSubida.forEach((t, idx) => {
        if (idx > 0) {
          repartoParts.push(idx === tramosConSubida.length - 1 ? ' y ' : ', ');
        }
        repartoParts.push({ strong: `${formatEuro(t.subidaEnTramo)} al ${formatRatePct(t.ratePct)}` });
      });
      repartoParts.push('.');
    }

    const baseParts = [
      'Seguridad Social: ', { strong: `${formatEuro(r.ssAntes)} → ${formatEuro(r.ssDespues)}` },
      ' · Base liquidable: ', { strong: `${formatEuro(r.baseLiquidableAntes)} → ${formatEuro(r.baseLiquidableDespues)}` }
    ];
    if (r.esPersonalizado) {
      baseParts.push(' · Mínimo personal y familiar: ', { strong: formatEuro(r.mpf.total) });
    }
    baseParts.push('.');

    const lineaBase = createPointItem(baseParts);
    const lineaReparto = createPointItem(repartoParts);

    if (r.saltoDeTramo) {
      badge.className = 'callout-badge is-jump-badge';
      badge.textContent = r.comunidadKey === 'general'
        ? 'Has cambiado de tramo'
        : `Has cambiado de tramo · ${r.comunidadNombre}`;
      title.textContent = `Subes del ${formatRatePct(r.tipoMarginalAntes)} al ${formatRatePct(r.tipoMarginalDespues)} en el último tramo, pero solo el exceso tributa al tipo nuevo.`;

      const irpfPlana = Math.max(0, r.baseLiquidableDespues * (r.tipoMarginalDespues / 100) - r.cuotaMinimoDespues);
      const netoPlana = r.sueldoDespues - r.ssDespues - irpfPlana;
      const ahorroProgresividad = r.netoDespues - netoPlana;

      const lineaProgresivaParts = ahorroProgresividad > 0
        ? [
          'Tipo medio real: pasa del ', { strong: formatPct(r.tipoMedioAntes) },
          ' al ', { strong: formatPct(r.tipoMedioDespues) },
          ' (si toda tu base tributara al ', { strong: formatRatePct(r.tipoMarginalDespues) },
          ', pagarías ', { strong: formatEuro(ahorroProgresividad) }, ' más al año; por tramos siempre sumas neto).'
        ]
        : [
          'Tipo medio real: pasa del ', { strong: formatPct(r.tipoMedioAntes) },
          ' al ', { strong: formatPct(r.tipoMedioDespues) },
          '. El ', { strong: formatRatePct(r.tipoMarginalDespues) },
          ' solo aplica al exceso sobre el límite del tramo, nunca a todo tu sueldo.'
        ];
      list.append(lineaBase, lineaReparto, createPointItem(lineaProgresivaParts));
    } else if (r.baseLiquidableAntes === 0 && tramosConSubida.length > 0) {
      badge.textContent = 'Desglose progresivo';
      title.textContent = 'Así se reparte tu base liquidable por tramos del IRPF.';
      list.append(lineaBase, lineaReparto);
    } else if (tramosConSubida.length === 0) {
      badge.textContent = 'Sin cuota de IRPF';
      title.textContent = 'Tu base liquidable sigue en 0 € tras deducciones.';
      list.append(
        lineaBase,
        lineaReparto,
        createPointItem([
          'Solo descuentas ', { strong: formatEuro(r.ssExtra) }, ' de Seguridad Social sobre tu subida.'
        ])
      );
    } else {
      badge.textContent = r.comunidadKey === 'general'
        ? 'Mismo tramo marginal'
        : `Mismo tramo marginal · ${r.comunidadNombre}`;
      title.textContent = `Mantienes el tramo marginal del ${formatRatePct(r.tipoMarginalDespues)}.`;
      list.append(
        lineaBase,
        lineaReparto,
        createPointItem([
          'Toda la subida de base liquidable tributa dentro del mismo tramo del ',
          { strong: formatRatePct(r.tipoMarginalDespues) }, '.'
        ])
      );
    }

    headContainer.append(badge, title);
    listContainer.append(list);
  }

  function renderMetrics(r) {
    els.netoExtra.textContent = `+${formatEuro(r.netoExtra)}`;
    const extraMes12 = r.netoExtra / 12;
    if (r.subida > 0) {
      els.netoExtraDetalle.textContent = `+${formatEuro(extraMes12)}/mes en 12 pagas · Te quedas el ${formatPct(r.pctConservadoSubida)} de la subida`;
    } else {
      els.netoExtraDetalle.textContent = 'Introduce una subida salarial para calcular el neto extra.';
    }

    if (els.heroTrustNote) {
      els.heroTrustNote.textContent = r.comunidadKey === 'general'
        ? 'Orientativo · Escala general de referencia por defecto (tu CCAA en Ajustes avanzados) · Sin guardar tus datos'
        : `Orientativo · Escala de ${r.comunidadNombre} (Ajustes avanzados) · Sin guardar tus datos`;
    }

    els.medioAntes.textContent = formatPct(r.tipoMedioAntes);
    els.medioDespues.textContent = formatPct(r.tipoMedioDespues);
    const diffMedio = r.tipoMedioDespues - r.tipoMedioAntes;
    if (r.subida > 0 && r.sueldoAntes > 0) {
      const signo = diffMedio >= 0 ? '+' : '';
      els.medioDiff.textContent = `IRPF sobre bruto total: ${signo}${fmtPct.format(diffMedio)} puntos.`;
    } else {
      els.medioDiff.textContent = 'IRPF sobre el sueldo bruto total.';
    }

    els.marginalAntes.textContent = r.baseLiquidableAntes > 0 ? formatRatePct(r.tipoMarginalAntes) : '0 %';
    els.marginalDespues.textContent = r.baseLiquidableDespues > 0 ? formatRatePct(r.tipoMarginalDespues) : '0 %';
    if (r.saltoDeTramo) {
      const ultimoTramo = r.tramos.filter((t) => t.subidaEnTramo > 0).slice(-1)[0];
      els.marginalDiff.textContent = `El ${formatRatePct(ultimoTramo.ratePct)} solo se aplica a ${formatEuro(ultimoTramo.subidaEnTramo)} de base liquidable.`;
    } else if (r.baseLiquidableDespues > 0) {
      els.marginalDiff.textContent = 'Solo se aplica a la parte de la base liquidable dentro de este tramo.';
    } else {
      els.marginalDiff.textContent = 'Tipo aplicable al último euro de base liquidable.';
    }

    els.netoAntes.textContent = formatEuro(r.netoAntes);
    els.netoDespues.textContent = formatEuro(r.netoDespues);
    els.irpfResumen.textContent = `SS: ${formatEuro(r.ssAntes)} → ${formatEuro(r.ssDespues)} · IRPF: ${formatEuro(r.irpfAntes)} → ${formatEuro(r.irpfDespues)}`;
  }

  function showTooltip(tramo, event) {
    const tt = els.tooltip;
    tt.replaceChildren();

    const head = document.createElement('strong');
    head.textContent = `Tramo ${formatRatePct(tramo.ratePct)} (${tramo.label})`;

    const lines = [
      `Base actual: ${formatEuro(tramo.baseEnTramo)}`,
      `Subida en tramo: ${formatEuro(tramo.subidaEnTramo)}`,
      `Base total en tramo: ${formatEuro(tramo.totalEnTramo)}`,
      `IRPF de este tramo: ${formatEuro(tramo.irpfTotalTramo)}`
    ];
    if (tramo.subidaEnTramo > 0) {
      lines.push(`Neto extra en tramo: +${formatEuro(tramo.netoSubidaTramo)}`);
    }

    tt.appendChild(head);
    lines.forEach((txt) => {
      const div = document.createElement('div');
      div.textContent = txt;
      tt.appendChild(div);
    });

    tt.hidden = false;

    const containerRect = els.chartContainer.getBoundingClientRect();
    const pointerX = typeof event.clientX === 'number' ? event.clientX - containerRect.left : containerRect.width / 2;
    const pointerY = typeof event.clientY === 'number' ? event.clientY - containerRect.top : 40;

    const ttWidth = tt.offsetWidth || 210;
    const ttHeight = tt.offsetHeight || 110;
    const left = Math.max(8, Math.min(containerRect.width - ttWidth - 8, pointerX - ttWidth / 2));
    const top = Math.max(8, pointerY - ttHeight - 14);

    tt.style.left = `${left}px`;
    tt.style.top = `${top}px`;
  }

  function hideTooltip() {
    els.tooltip.hidden = true;
  }

  function selectChartTramos(tramos) {
    if (tramos.length <= 7) return tramos;
    let lastActive = -1;
    tramos.forEach((t, idx) => {
      if (t.totalEnTramo > 0) lastActive = idx;
    });
    const endIdx = Math.min(tramos.length, Math.max(6, lastActive + 2));
    return tramos.slice(0, endIdx);
  }

  function renderChart(r) {
    const svg = els.chartSvg;
    const titleEl = svg.querySelector('title');
    const descEl = svg.querySelector('desc');
    svg.replaceChildren();
    if (titleEl) svg.appendChild(titleEl);
    if (descEl) svg.appendChild(descEl);

    const tramosVisibles = selectChartTramos(r.tramos);
    const compact = tramosVisibles.length > 6;
    const width = compact ? Math.max(490, tramosVisibles.length * 68 + 78) : 490;
    const height = 285;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const pad = { top: 30, right: 12, bottom: 56, left: 66 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const maxAmount = Math.max(...tramosVisibles.map((t) => t.totalEnTramo), 0);
    const niceMax = computeNiceMax(maxAmount);

    const ticks = 4;
    for (let i = 0; i <= ticks; i += 1) {
      const val = (niceMax / ticks) * i;
      const y = pad.top + plotH - (val / niceMax) * plotH;

      svg.appendChild(
        svgEl('line', {
          x1: pad.left,
          y1: y,
          x2: width - pad.right,
          y2: y,
          class: i === 0 ? 'chart-axis-line' : 'chart-grid-line'
        })
      );

      const label = svgEl('text', {
        x: pad.left - 8,
        y: y + 4,
        'text-anchor': 'end',
        class: 'chart-y-label'
      });
      label.textContent = formatAxisEuro(val);
      svg.appendChild(label);
    }

    const slotW = plotW / tramosVisibles.length;
    const barW = Math.min(48, slotW * 0.64);

    tramosVisibles.forEach((tramo, index) => {
      const centerX = pad.left + slotW * index + slotW / 2;
      const barX = centerX - barW / 2;
      const baselineY = pad.top + plotH;

      const group = svgEl('g', {
        class: tramo.totalEnTramo > 0 ? 'chart-bar-group is-active' : 'chart-bar-group',
        tabindex: '0',
        role: 'button',
        'aria-label': `Tramo ${formatRatePct(tramo.ratePct)}, ${tramo.label}: ${formatEuro(tramo.baseEnTramo)} de base actual y ${formatEuro(tramo.subidaEnTramo)} de subida.`
      });

      group.appendChild(
        svgEl('rect', {
          x: pad.left + slotW * index + 4,
          y: pad.top - 10,
          width: slotW - 8,
          height: plotH + 54,
          fill: 'transparent'
        })
      );

      let totalH = 0;
      if (tramo.totalEnTramo > 0) {
        const rawTotalH = (tramo.totalEnTramo / niceMax) * plotH;
        totalH = Math.max(rawTotalH, 4);

        let baseH = tramo.baseEnTramo > 0 ? (tramo.baseEnTramo / tramo.totalEnTramo) * totalH : 0;
        let raiseH = tramo.subidaEnTramo > 0 ? totalH - baseH : 0;

        if (tramo.baseEnTramo > 0 && tramo.subidaEnTramo > 0) {
          if (raiseH < 3) {
            raiseH = 3;
            baseH = Math.max(2, totalH - raiseH);
          } else if (baseH < 3) {
            baseH = 3;
            raiseH = Math.max(2, totalH - baseH);
          }
        }

        if (baseH > 0) {
          group.appendChild(
            svgEl('rect', {
              x: barX,
              y: baselineY - baseH,
              width: barW,
              height: baseH,
              rx: 0,
              class: 'bar-base'
            })
          );
        }

        if (raiseH > 0) {
          group.appendChild(
            svgEl('rect', {
              x: barX,
              y: baselineY - baseH - raiseH,
              width: barW,
              height: raiseH,
              rx: 0,
              class: 'bar-raise'
            })
          );
        }

        const valText = svgEl('text', {
          x: centerX,
          y: Math.max(16, baselineY - totalH - 8),
          'text-anchor': 'middle',
          class: tramo.subidaEnTramo > 0 ? 'chart-val-label is-raise' : 'chart-val-label'
        });
        valText.textContent = formatBarLabel(tramo.totalEnTramo, compact);
        group.appendChild(valText);
      } else {
        const zeroText = svgEl('text', {
          x: centerX,
          y: baselineY - 8,
          'text-anchor': 'middle',
          class: 'chart-val-zero'
        });
        zeroText.textContent = '0 €';
        group.appendChild(zeroText);
      }

      const rateLabel = svgEl('text', {
        x: centerX,
        y: baselineY + 22,
        'text-anchor': 'middle',
        class: tramo.subidaEnTramo > 0 ? 'chart-x-rate is-raise' : 'chart-x-rate'
      });
      rateLabel.textContent = formatRatePct(tramo.ratePct);
      group.appendChild(rateLabel);

      const rangeLabel = svgEl('text', {
        x: centerX,
        y: baselineY + 40,
        'text-anchor': 'middle',
        class: 'chart-x-range'
      });
      rangeLabel.textContent = tramo.shortRange;
      group.appendChild(rangeLabel);

      group.addEventListener('mouseenter', (ev) => showTooltip(tramo, ev));
      group.addEventListener('mousemove', (ev) => showTooltip(tramo, ev));
      group.addEventListener('mouseleave', hideTooltip);
      group.addEventListener('focus', () => {
        const rect = group.getBoundingClientRect();
        showTooltip(tramo, {
          clientX: rect.left + rect.width / 2,
          clientY: rect.top + 40
        });
      });
      group.addEventListener('blur', hideTooltip);

      svg.appendChild(group);
    });
  }

  function renderTable(r) {
    els.tbody.replaceChildren();
    els.tfoot.replaceChildren();

    r.tramos.forEach((tramo) => {
      const tr = document.createElement('tr');
      if (tramo.subidaEnTramo > 0) {
        tr.className = 'row-has-raise';
      } else if (tramo.totalEnTramo === 0) {
        tr.className = 'row-empty';
      }

      const cells = [
        { text: tramo.label, cls: '', label: 'Tramo' },
        { text: formatRatePct(tramo.ratePct), cls: 'rate-cell', label: 'Tipo' },
        { text: formatEuro(tramo.baseEnTramo), cls: 'num', label: 'Base actual' },
        { text: tramo.subidaEnTramo > 0 ? `+${formatEuro(tramo.subidaEnTramo)}` : '0 €', cls: tramo.subidaEnTramo > 0 ? 'num text-raise' : 'num', label: 'Subida' },
        { text: formatEuro(tramo.irpfTotalTramo), cls: 'num', label: 'IRPF tramo' },
        { text: tramo.netoSubidaTramo > 0 ? `+${formatEuro(tramo.netoSubidaTramo)}` : '0 €', cls: tramo.netoSubidaTramo > 0 ? 'num text-net' : 'num', label: 'Neto extra' }
      ];

      cells.forEach((c) => {
        const td = document.createElement('td');
        if (c.cls) td.className = c.cls;
        if (c.label) td.dataset.label = c.label;
        td.textContent = c.text;
        tr.appendChild(td);
      });

      els.tbody.appendChild(tr);
    });

    if (r.cuotaMinimoDespues > 0) {
      const mpfRow = document.createElement('tr');
      mpfRow.className = 'row-mpf';
      const mpfCells = [
        { text: `Mínimo personal y familiar (${formatEuro(r.mpf.total)})`, cls: '', label: 'Concepto' },
        { text: 'Exento', cls: 'rate-cell', label: 'Tipo' },
        { text: '—', cls: 'num', label: 'Base actual' },
        { text: '—', cls: 'num', label: 'Subida' },
        { text: `−${formatEuro(r.cuotaMinimoDespues)}`, cls: 'num', label: 'IRPF exento' },
        { text: r.cuotaMinimoDespues > r.cuotaMinimoAntes ? `+${formatEuro(r.cuotaMinimoDespues - r.cuotaMinimoAntes)}` : '0 €', cls: 'num', label: 'En subida' }
      ];
      mpfCells.forEach((c) => {
        const td = document.createElement('td');
        if (c.cls) td.className = c.cls;
        if (c.label) td.dataset.label = c.label;
        td.textContent = c.text;
        mpfRow.appendChild(td);
      });
      els.tbody.appendChild(mpfRow);
    }

    const totalRow = document.createElement('tr');
    const footCells = [
      { text: 'Total IRPF tras mínimo', cls: '', label: 'Total' },
      { text: `${formatPct(r.tipoMedioDespues)} s/ bruto`, cls: 'rate-cell', label: 'Tipo medio' },
      { text: formatEuro(r.baseLiquidableAntes), cls: 'num', label: 'Base actual' },
      { text: r.deltaBaseLiquidable > 0 ? `+${formatEuro(r.deltaBaseLiquidable)}` : '0 €', cls: 'num text-raise', label: 'Subida base' },
      { text: formatEuro(r.irpfDespues), cls: 'num', label: 'IRPF total' },
      { text: r.netoExtra > 0 ? `+${formatEuro(r.netoExtra)}` : '0 €', cls: 'num text-net', label: 'Neto extra' }
    ];

    footCells.forEach((c) => {
      const td = document.createElement('td');
      if (c.cls) td.className = c.cls;
      if (c.label) td.dataset.label = c.label;
      td.textContent = c.text;
      totalRow.appendChild(td);
    });

    els.tfoot.appendChild(totalRow);
  }

  function syncPresetState(sueldo, subida) {
    els.presetBtns.forEach((btn) => {
      const match = Number(btn.dataset.sueldo) === sueldo && Number(btn.dataset.subida) === subida;
      btn.classList.toggle('is-active', match);
    });
  }

  function syncMenores3Options() {
    if (!els.hijosSelect || !els.menores3Select) return;
    const hijos = Number(els.hijosSelect.value) || 0;
    els.menores3Select.disabled = hijos === 0;
    Array.from(els.menores3Select.options).forEach((opt) => {
      opt.disabled = Number(opt.value) > hijos;
    });
    if (Number(els.menores3Select.value) > hijos) {
      els.menores3Select.value = String(hijos);
    }
  }

  function getOpcionesActuales() {
    return {
      comunidad: els.comunidadSelect ? els.comunidadSelect.value : 'general',
      situacion: els.situacionSelect ? els.situacionSelect.value : 'individual',
      hijos: els.hijosSelect ? Number(els.hijosSelect.value) || 0 : 0,
      menores3: els.menores3Select ? Number(els.menores3Select.value) || 0 : 0,
      discapacidad: els.discapacidadSelect ? els.discapacidadSelect.value : 'ninguna'
    };
  }

  let activeTool = 'subida';
  let inputMode = 'subida';
  let ultimoResultado = null;
  let estadoTimeoutId = null;
  let netoEstadoTimeoutId = null;

  function getSelectedPagas() {
    const checked = els.netoPagasInputs.find((inp) => inp.checked);
    return checked && Number(checked.value) === 14 ? 14 : 12;
  }

  function setNetoAccionEstado(mensaje) {
    if (!els.netoAccionEstado) return;
    els.netoAccionEstado.textContent = mensaje;
    if (netoEstadoTimeoutId) clearTimeout(netoEstadoTimeoutId);
    netoEstadoTimeoutId = setTimeout(() => {
      els.netoAccionEstado.textContent = '';
    }, 3000);
  }

  function renderSalarioNeto(sueldoVal, opciones) {
    if (!els.netoResAnual) return;
    const pagas = getSelectedPagas();
    const n = calcularSalarioNeto(sueldoVal, pagas, opciones);
    const altPagas = pagas === 12 ? 14 : 12;
    const altVal = pagas === 12 ? n.neto14Pagas : n.neto12Pagas;

    els.netoResAnual.textContent = formatEuro(n.netoAnual);
    if (els.netoResPorPaga) {
      els.netoResPorPaga.textContent = `${formatEuro(n.netoPorPaga)} por paga (${pagas} pagas) · Retención estimada: ${formatPct(n.retencionEfectiva)}`;
    }
    if (els.netoHeroTrustNote) {
      els.netoHeroTrustNote.textContent = n.comunidadKey === 'general'
        ? 'Estimación anual orientativa, no es una nómina exacta · Escala general de referencia por defecto (tu CCAA en Ajustes avanzados) · Sin guardar tus datos'
        : `Estimación anual orientativa, no es una nómina exacta · Escala de ${n.comunidadNombre} (Ajustes avanzados) · Sin guardar tus datos`;
    }

    if (els.netoLabelPaga) els.netoLabelPaga.textContent = `Neto por paga (${pagas} pagas)`;
    if (els.netoMetricPaga) els.netoMetricPaga.textContent = formatEuro(n.netoPorPaga);
    if (els.netoMetricPagaAlt) els.netoMetricPagaAlt.textContent = `En ${altPagas} pagas: ${formatEuro(altVal)}`;

    if (els.netoMetricSS) els.netoMetricSS.textContent = formatEuro(n.ssAnual);
    if (els.netoMetricSSPct) els.netoMetricSSPct.textContent = `${formatPct(n.pctSS)} del bruto`;

    if (els.netoMetricIRPF) els.netoMetricIRPF.textContent = formatEuro(n.irpfAnual);
    if (els.netoMetricRetencion) els.netoMetricRetencion.textContent = `Retención efectiva: ${formatPct(n.retencionEfectiva)}`;

    if (els.netoMetricMarginal) els.netoMetricMarginal.textContent = n.tipoMarginal > 0 ? formatRatePct(n.tipoMarginal) : '0 %';
    if (els.netoMetricMarginalSub) {
      els.netoMetricMarginalSub.textContent = n.tipoMarginal > 0
        ? 'Solo sobre la parte que entra en ese tramo'
        : 'Base liquidable en 0 €';
    }

    if (els.netoBarraBruto) els.netoBarraBruto.textContent = `Total: ${formatEuro(n.sueldoBruto)}`;

    const pctNetoRound = Math.round(n.pctNeto * 10) / 10;
    const pctIrpfRound = Math.round(n.pctIRPF * 10) / 10;
    const pctSSRound = Math.round(n.pctSS * 10) / 10;

    if (els.netoSegNeto) {
      els.netoSegNeto.style.width = n.sueldoBruto > 0 ? `${n.pctNeto}%` : '0%';
      els.netoSegNeto.hidden = n.pctNeto <= 0;
    }
    if (els.netoSegNetoTxt) {
      els.netoSegNetoTxt.textContent = n.pctNeto >= 24
        ? `Neto ${String(pctNetoRound).replace('.', ',')} %`
        : (n.pctNeto >= 13 ? `${String(pctNetoRound).replace('.', ',')} %` : '');
    }

    if (els.netoSegIrpf) {
      els.netoSegIrpf.style.width = n.sueldoBruto > 0 ? `${n.pctIRPF}%` : '0%';
      els.netoSegIrpf.hidden = n.pctIRPF <= 0;
    }
    if (els.netoSegIrpfTxt) {
      els.netoSegIrpfTxt.textContent = n.pctIRPF >= 28
        ? `IRPF ${String(pctIrpfRound).replace('.', ',')} %`
        : (n.pctIRPF >= 13 ? `${String(pctIrpfRound).replace('.', ',')} %` : '');
    }

    if (els.netoSegSS) {
      els.netoSegSS.style.width = n.sueldoBruto > 0 ? `${n.pctSS}%` : '0%';
      els.netoSegSS.hidden = n.pctSS <= 0;
    }
    if (els.netoSegSSTxt) {
      els.netoSegSSTxt.textContent = n.pctSS >= 22
        ? `SS ${String(pctSSRound).replace('.', ',')} %`
        : (n.pctSS >= 13 ? `${String(pctSSRound).replace('.', ',')} %` : '');
    }

    if (els.netoBarra) {
      els.netoBarra.setAttribute(
        'aria-label',
        `Reparto del salario bruto (${formatEuro(n.sueldoBruto)}): salario neto ${formatPct(n.pctNeto)} (${formatEuro(n.netoAnual)}), IRPF estimado ${formatPct(n.pctIRPF)} (${formatEuro(n.irpfAnual)}) y Seguridad Social ${formatPct(n.pctSS)} (${formatEuro(n.ssAnual)}).`
      );
    }

    if (els.netoLegNetoPct) els.netoLegNetoPct.textContent = formatPct(n.pctNeto);
    if (els.netoLegNetoEur) els.netoLegNetoEur.textContent = formatEuro(n.netoAnual);
    if (els.netoLegIrpfPct) els.netoLegIrpfPct.textContent = formatPct(n.pctIRPF);
    if (els.netoLegIrpfEur) els.netoLegIrpfEur.textContent = formatEuro(n.irpfAnual);
    if (els.netoLegSSPct) els.netoLegSSPct.textContent = formatPct(n.pctSS);
    if (els.netoLegSSEur) els.netoLegSSEur.textContent = formatEuro(n.ssAnual);

    if (els.netoExplicacionBreve) {
      els.netoExplicacionBreve.replaceChildren();
      if (n.sueldoBruto <= 0) {
        els.netoExplicacionBreve.textContent = 'Introduce tu sueldo bruto anual para ver cómo se reparte entre salario neto, Seguridad Social e IRPF.';
      } else {
        const parts = [
          'Para calcular el IRPF, de tus ', { strong: formatEuro(n.sueldoBruto) },
          ' brutos se restan ', { strong: formatEuro(n.ssAnual) },
          ' de Seguridad Social y ', { strong: formatEuro(OTROS_GASTOS_DEDUCIBLES) },
          ' de otros gastos deducibles (que reducen la base, no el sueldo cobrado)'
        ];
        if (n.mpf.reduccionBaseFamiliar > 0) {
          parts.push(' más ', { strong: formatEuro(n.mpf.reduccionBaseFamiliar) }, ' por tributación familiar');
        }
        parts.push(
          ' para obtener una base liquidable de ', { strong: formatEuro(n.baseLiquidable) },
          '. Sobre ella se aplican los tramos progresivos del IRPF (',
          { strong: n.comunidadNombre },
          ') descontando el efecto del mínimo personal y familiar (',
          { strong: formatEuro(n.mpf.total) }, ').'
        );
        appendTextParts(els.netoExplicacionBreve, parts);
      }
    }

    els.netoPresetBtns.forEach((btn) => {
      const match = Number(btn.dataset.netoSueldo) === sueldoVal;
      btn.classList.toggle('is-active', match);
    });
  }

  function resolveToolFromHash() {
    return window.location.hash.toLowerCase() === '#salario-neto' ? 'neto' : 'subida';
  }

  function applyActiveTool(nextTool, { updateHistory = false } = {}) {
    const target = nextTool === 'neto' ? 'neto' : 'subida';
    activeTool = target;

    els.toolTabs.forEach((tab) => {
      const isSelected = tab.dataset.tool === target;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    if (els.panelSubida) els.panelSubida.hidden = target !== 'subida';
    if (els.panelNeto) els.panelNeto.hidden = target !== 'neto';

    if (els.advancedPanel) {
      const slot = target === 'neto' ? els.ajustesSlotNeto : els.ajustesSlotSubida;
      if (slot && els.advancedPanel.parentElement !== slot) {
        slot.appendChild(els.advancedPanel);
      }
    }

    const meta = TOOL_META[target];
    if (meta) {
      document.title = meta.docTitle;
      if (els.siteH1) els.siteH1.textContent = meta.h1;
      if (els.siteLeadShort) els.siteLeadShort.textContent = meta.leadShort;
      if (els.siteLeadExtra) els.siteLeadExtra.innerHTML = meta.leadExtra;
    }

    if (updateHistory && typeof window !== 'undefined' && window.history && typeof window.history.pushState === 'function') {
      const targetHash = target === 'neto' ? '#salario-neto' : '';
      if (window.location.hash !== targetHash) {
        const nextUrl = `${window.location.pathname}${window.location.search}${targetHash}`;
        window.history.pushState({ tool: target }, '', nextUrl);
      }
    }
  }

  function renderModeNote(sueldoVal, secondaryVal, subidaVal) {
    if (!els.modoNuevoNota) return;
    if (inputMode !== 'nuevo') {
      els.modoNuevoNota.hidden = true;
      els.modoNuevoNota.textContent = '';
      els.modoNuevoNota.classList.remove('is-warning');
      return;
    }

    els.modoNuevoNota.hidden = false;
    if (secondaryVal <= sueldoVal) {
      els.modoNuevoNota.textContent = 'El nuevo salario tiene que ser mayor que el actual para calcular la subida.';
      els.modoNuevoNota.classList.add('is-warning');
    } else {
      els.modoNuevoNota.textContent = `Subida: +${formatEuro(subidaVal)} al año`;
      els.modoNuevoNota.classList.remove('is-warning');
    }
  }

  function applyModeLabels() {
    els.modeBtns.forEach((btn) => {
      const active = btn.dataset.mode === inputMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (els.labelSueldo) {
      els.labelSueldo.textContent = inputMode === 'nuevo' ? 'Sueldo actual anual' : 'Sueldo bruto anual';
    }
    if (els.labelSubida) {
      els.labelSubida.textContent = inputMode === 'nuevo' ? 'Nuevo salario anual' : 'Subida salarial anual';
    }
    if (els.ayudaSubida) {
      els.ayudaSubida.textContent = inputMode === 'nuevo'
        ? 'Sueldo bruto total propuesto al año.'
        : 'Incremento bruto que recibirías al año.';
    }
  }

  function setInputMode(nextMode) {
    if (nextMode !== 'subida' && nextMode !== 'nuevo') return;
    if (nextMode === inputMode) return;

    const sueldoVal = sanitizeAmount(els.sueldoInput.value);
    const currentSecondary = sanitizeAmount(els.subidaInput.value);

    if (nextMode === 'nuevo') {
      els.subidaInput.value = formatInputFromNumber(sueldoVal + currentSecondary);
    } else {
      const derivedSubida = Math.max(0, currentSecondary - sueldoVal);
      els.subidaInput.value = formatInputFromNumber(derivedSubida);
    }

    inputMode = nextMode;
    applyModeLabels();
    update();
  }

  function setAccionEstado(mensaje) {
    if (!els.accionEstado) return;
    els.accionEstado.textContent = mensaje;
    if (estadoTimeoutId) clearTimeout(estadoTimeoutId);
    estadoTimeoutId = setTimeout(() => {
      els.accionEstado.textContent = '';
    }, 3000);
  }

  function syncSliderVisual(subida) {
    if (!els.subidaSlider) return;
    const min = Number(els.subidaSlider.min) || 0;
    const max = Number(els.subidaSlider.max) || 30000;
    const clamped = Math.max(min, Math.min(max, subida));
    els.subidaSlider.value = String(clamped);
    const pct = max > min ? ((clamped - min) / (max - min)) * 100 : 0;
    els.subidaSlider.style.setProperty('--slider-pct', `${pct}%`);
    if (els.subidaSliderValor) {
      els.subidaSliderValor.textContent = `+${formatEuro(subida)}`;
    }
  }

  function update() {
    syncMenores3Options();
    const sueldoVal = sanitizeAmount(els.sueldoInput.value);
    const secondaryVal = sanitizeAmount(els.subidaInput.value);
    const subidaVal = inputMode === 'nuevo'
      ? Math.max(0, secondaryVal - sueldoVal)
      : secondaryVal;
    const opciones = getOpcionesActuales();
    const resultado = calcularIRPF(sueldoVal, subidaVal, opciones);
    ultimoResultado = resultado;

    renderModeNote(sueldoVal, secondaryVal, subidaVal);
    syncSliderVisual(subidaVal);
    syncPresetState(sueldoVal, subidaVal);
    renderAdvancedSummary(resultado);
    renderVeredicto(resultado);
    renderMetrics(resultado);
    renderChart(resultado);
    renderTable(resultado);
    renderSalarioNeto(sueldoVal, opciones);
  }

  if (els.btnEnviarDuda) {
    els.btnEnviarDuda.addEventListener('click', async () => {
      const shareUrl = getCanonicalShareUrl('subida');
      if (navigator.share && typeof navigator.share === 'function') {
        try {
          await navigator.share({
            title: SHARE_TITLE,
            text: SHARE_TEXT,
            url: shareUrl
          });
          setAccionEstado('Listo para compartir.');
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') {
            return;
          }
        }
      }
      const copied = await copyTextToClipboard(`${SHARE_TEXT} ${shareUrl}`);
      setAccionEstado(copied ? 'Enlace copiado. Ya puedes enviarlo.' : 'Copia la dirección del navegador para enviarla.');
    });
  }

  if (els.btnCopiarEnlace) {
    els.btnCopiarEnlace.addEventListener('click', async () => {
      const shareUrl = getCanonicalShareUrl('subida');
      const copied = await copyTextToClipboard(shareUrl);
      setAccionEstado(copied ? 'Enlace copiado.' : 'No se pudo copiar automáticamente.');
    });
  }

  if (els.btnNetoCompartir) {
    els.btnNetoCompartir.addEventListener('click', async () => {
      const shareUrl = getCanonicalShareUrl('neto');
      if (navigator.share && typeof navigator.share === 'function') {
        try {
          await navigator.share({
            title: NETO_SHARE_TITLE,
            text: NETO_SHARE_TEXT,
            url: shareUrl
          });
          setNetoAccionEstado('Listo para compartir.');
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') {
            return;
          }
        }
      }
      const copied = await copyTextToClipboard(`${NETO_SHARE_TEXT} ${shareUrl}`);
      setNetoAccionEstado(copied ? 'Enlace copiado. Ya puedes compartirlo.' : 'Copia la dirección del navegador para compartirla.');
    });
  }

  if (els.btnNetoCopiar) {
    els.btnNetoCopiar.addEventListener('click', async () => {
      const shareUrl = getCanonicalShareUrl('neto');
      const copied = await copyTextToClipboard(shareUrl);
      setNetoAccionEstado(copied ? 'Enlace copiado.' : 'No se pudo copiar automáticamente.');
    });
  }

  if (els.btnDescargarImg) {
    els.btnDescargarImg.addEventListener('click', () => {
      if (!ultimoResultado) return;
      triggerImageDownload(ultimoResultado);
      setAccionEstado('Tarjeta resumen 1200×675 descargada.');
    });
  }

  function syncSharedGrossFromSubida() {
    if (els.netoSueldoInput && document.activeElement !== els.netoSueldoInput) {
      els.netoSueldoInput.value = els.sueldoInput.value;
    }
  }

  function syncSharedGrossFromNeto() {
    const newGross = sanitizeAmount(els.netoSueldoInput.value);
    const prevGross = sanitizeAmount(els.sueldoInput.value);
    if (inputMode === 'nuevo') {
      const prevSubida = Math.max(0, sanitizeAmount(els.subidaInput.value) - prevGross);
      els.subidaInput.value = formatInputFromNumber(newGross + prevSubida);
    }
    if (document.activeElement !== els.sueldoInput) {
      els.sueldoInput.value = els.netoSueldoInput.value;
    }
  }

  els.sueldoInput.addEventListener('input', () => {
    applyLiveCurrencyMask(els.sueldoInput);
    syncSharedGrossFromSubida();
    update();
  });

  els.subidaInput.addEventListener('input', () => {
    applyLiveCurrencyMask(els.subidaInput);
    update();
  });

  if (els.netoSueldoInput) {
    els.netoSueldoInput.addEventListener('input', () => {
      applyLiveCurrencyMask(els.netoSueldoInput);
      syncSharedGrossFromNeto();
      update();
    });
  }

  [els.sueldoInput, els.subidaInput, els.netoSueldoInput].filter(Boolean).forEach((inputEl) => {
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && inputEl.selectionStart === inputEl.selectionEnd) {
        const val = inputEl.value;
        const pos = inputEl.selectionStart ?? 0;
        if (val.endsWith(' €') && pos > val.length - 2) {
          e.preventDefault();
          const digitsOnly = val.slice(0, -2);
          inputEl.value = digitsOnly.slice(0, -1);
          applyLiveCurrencyMask(inputEl);
          if (inputEl === els.sueldoInput) syncSharedGrossFromSubida();
          if (inputEl === els.netoSueldoInput) syncSharedGrossFromNeto();
          update();
        }
      }
    });
    inputEl.addEventListener('blur', () => {
      if (!inputEl.value.trim()) {
        inputEl.value = '0 €';
      } else {
        inputEl.value = formatInputFromNumber(sanitizeAmount(inputEl.value));
      }
      if (inputEl === els.sueldoInput) syncSharedGrossFromSubida();
      if (inputEl === els.netoSueldoInput) syncSharedGrossFromNeto();
      update();
    });
  });

  els.netoPagasInputs.forEach((radioEl) => {
    radioEl.addEventListener('change', update);
  });

  els.netoPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sueldoPreset = sanitizeAmount(btn.dataset.netoSueldo);
      const formatted = formatInputFromNumber(sueldoPreset);
      if (els.netoSueldoInput) els.netoSueldoInput.value = formatted;
      syncSharedGrossFromNeto();
      els.sueldoInput.value = formatted;
      update();
    });
  });

  els.toolTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      applyActiveTool(tab.dataset.tool, { updateHistory: true });
    });
    tab.addEventListener('keydown', (e) => {
      let targetIdx = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        targetIdx = (idx + 1) % els.toolTabs.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        targetIdx = (idx - 1 + els.toolTabs.length) % els.toolTabs.length;
      } else if (e.key === 'Home') {
        targetIdx = 0;
      } else if (e.key === 'End') {
        targetIdx = els.toolTabs.length - 1;
      }
      if (targetIdx !== null) {
        e.preventDefault();
        const nextTab = els.toolTabs[targetIdx];
        applyActiveTool(nextTab.dataset.tool, { updateHistory: true });
        nextTab.focus();
      }
    });
  });

  window.addEventListener('popstate', () => {
    applyActiveTool(resolveToolFromHash(), { updateHistory: false });
  });
  window.addEventListener('hashchange', () => {
    applyActiveTool(resolveToolFromHash(), { updateHistory: false });
  });

  els.modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setInputMode(btn.dataset.mode);
    });
  });

  if (els.subidaSlider) {
    els.subidaSlider.addEventListener('input', () => {
      const sliderVal = sanitizeAmount(els.subidaSlider.value);
      if (inputMode === 'nuevo') {
        const sueldoVal = sanitizeAmount(els.sueldoInput.value);
        els.subidaInput.value = formatInputFromNumber(sueldoVal + sliderVal);
      } else {
        els.subidaInput.value = formatInputFromNumber(sliderVal);
      }
      update();
    });
  }

  els.presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sueldoPreset = sanitizeAmount(btn.dataset.sueldo);
      const subidaPreset = sanitizeAmount(btn.dataset.subida);
      els.sueldoInput.value = formatInputFromNumber(sueldoPreset);
      syncSharedGrossFromSubida();
      els.subidaInput.value = formatInputFromNumber(
        inputMode === 'nuevo' ? sueldoPreset + subidaPreset : subidaPreset
      );
      update();
    });
  });

  if (els.btnToggleAvanzados && els.advancedPanel && els.advancedCollapse) {
    const setAdvancedOpen = (open) => {
      els.advancedPanel.classList.toggle('is-open', open);
      els.btnToggleAvanzados.setAttribute('aria-expanded', String(open));
      els.advancedCollapse.setAttribute('aria-hidden', String(!open));
      const controls = els.advancedCollapse.querySelectorAll('select, button');
      controls.forEach((ctrl) => {
        if (open) {
          ctrl.removeAttribute('tabindex');
        } else {
          ctrl.setAttribute('tabindex', '-1');
        }
      });
    };

    setAdvancedOpen(false);
    els.btnToggleAvanzados.addEventListener('click', () => {
      const nextOpen = !els.advancedPanel.classList.contains('is-open');
      setAdvancedOpen(nextOpen);
    });
  }

  const desktopMql = typeof window.matchMedia === 'function'
    ? window.matchMedia('(min-width: 720px)')
    : null;

  function syncResponsiveAccordions() {
    const isDesktop = desktopMql ? desktopMql.matches : false;

    if (els.stepPanel && els.btnToggleExplicacion && els.stepCollapse) {
      const open = isDesktop || els.stepPanel.classList.contains('is-open');
      els.btnToggleExplicacion.setAttribute('aria-expanded', String(open));
      els.stepCollapse.setAttribute('aria-hidden', String(!open));
    }

    if (els.tablePanel && els.btnToggleTabla && els.tableCollapse) {
      const open = isDesktop || els.tablePanel.classList.contains('is-open');
      els.btnToggleTabla.setAttribute('aria-expanded', String(open));
      els.tableCollapse.setAttribute('aria-hidden', String(!open));
    }

    if (els.disclaimerPanel && els.btnToggleSupuestos && els.disclaimerCollapse) {
      const open = isDesktop || els.disclaimerPanel.classList.contains('is-open');
      els.btnToggleSupuestos.setAttribute('aria-expanded', String(open));
      els.disclaimerCollapse.setAttribute('aria-hidden', String(!open));
      if (isDesktop) {
        els.btnToggleSupuestos.setAttribute('tabindex', '-1');
      } else {
        els.btnToggleSupuestos.removeAttribute('tabindex');
      }
    }
  }

  if (els.btnToggleExplicacion && els.stepPanel) {
    els.btnToggleExplicacion.addEventListener('click', () => {
      const nextOpen = !els.stepPanel.classList.contains('is-open');
      els.stepPanel.classList.toggle('is-open', nextOpen);
      const labelSpan = els.btnToggleExplicacion.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = nextOpen ? 'Ocultar explicación paso a paso' : 'Ver explicación paso a paso';
      }
      syncResponsiveAccordions();
    });
  }

  if (els.btnToggleTabla && els.tablePanel) {
    els.btnToggleTabla.addEventListener('click', () => {
      const nextOpen = !els.tablePanel.classList.contains('is-open');
      els.tablePanel.classList.toggle('is-open', nextOpen);
      const labelSpan = els.btnToggleTabla.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = nextOpen ? 'Ocultar desglose completo por tramos' : 'Ver desglose completo por tramos';
      }
      syncResponsiveAccordions();
    });
  }

  if (els.btnToggleSupuestos && els.disclaimerPanel) {
    els.btnToggleSupuestos.addEventListener('click', () => {
      const nextOpen = !els.disclaimerPanel.classList.contains('is-open');
      els.disclaimerPanel.classList.toggle('is-open', nextOpen);
      syncResponsiveAccordions();
    });
  }

  if (desktopMql && typeof desktopMql.addEventListener === 'function') {
    desktopMql.addEventListener('change', syncResponsiveAccordions);
  }
  syncResponsiveAccordions();

  [els.comunidadSelect, els.situacionSelect, els.hijosSelect, els.menores3Select, els.discapacidadSelect]
    .filter(Boolean)
    .forEach((selectEl) => selectEl.addEventListener('change', update));

  if (els.btnResetAvanzados) {
    els.btnResetAvanzados.addEventListener('click', () => {
      if (els.comunidadSelect) els.comunidadSelect.value = DEFAULT_OPCIONES.comunidad;
      if (els.situacionSelect) els.situacionSelect.value = DEFAULT_OPCIONES.situacion;
      if (els.hijosSelect) els.hijosSelect.value = String(DEFAULT_OPCIONES.hijos);
      if (els.menores3Select) els.menores3Select.value = String(DEFAULT_OPCIONES.menores3);
      if (els.discapacidadSelect) els.discapacidadSelect.value = DEFAULT_OPCIONES.discapacidad;
      update();
    });
  }

  const form = document.getElementById('irpf-form');
  if (form) {
    form.addEventListener('submit', (e) => e.preventDefault());
  }
  const netoForm = document.getElementById('neto-form');
  if (netoForm) {
    netoForm.addEventListener('submit', (e) => e.preventDefault());
  }

  els.sueldoInput.value = formatInputFromNumber(els.sueldoInput.value);
  els.subidaInput.value = formatInputFromNumber(els.subidaInput.value);
  if (els.netoSueldoInput) {
    els.netoSueldoInput.value = els.sueldoInput.value;
  }
  applyActiveTool(resolveToolFromHash(), { updateHistory: false });
  update();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ESCALA_ESTATAL,
    ESCALAS_AUTONOMICAS,
    TRAMOS_IRPF,
    SS_TIPO_TRABAJADOR,
    SS_BASE_MAXIMA_ANUAL,
    SS_SOLIDARIDAD_TRAMOS,
    OTROS_GASTOS_DEDUCIBLES,
    obtenerEscalaComunidad,
    calcularMinimoPersonalFamiliar,
    calcularSeguridadSocial,
    calcularBaseLiquidable,
    calcularIRPF,
    calcularSalarioNeto,
    computeNiceMax,
    sanitizeAmount
  };
}
