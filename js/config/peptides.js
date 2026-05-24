/** config/peptides */
(function() {
'use strict';
window.Lume = window.Lume || {};

Lume.PEPTIDE_INFO = {
  motsc: {
    name: 'MOTS-C',
    color: '#ff4fd8',
    colorLight: '#ff66e5',
    icon: '🌸',
    badge: 'badge-motsc',
    brand: 'XENOGENIX',
    totalMg: 10,
    reconWater: 2,
    concMcgPerMl: 5000,
    reconSteps: [
      'Add 2ml bacteriostatic water (included kit vial) to the lyophilized vial',
      'Gently swirl — do not shake',
      'Yields 5,000 mcg/ml (5 mg/ml)',
    ],
    beginner: {
      waterMl: 2,
      waterNote: 'Use included 2ml bacteriostatic water vial',
      doseLabel: '500 mcg',
      doseMcg: 500,
      doseMg: null,
      units: 10,
      unitsRange: null,
      frequency: '3–7× per week',
      timing: 'Morning or pre-workout',
      injType: 'SubQ',
    },
    doses: [
      { label: 'Beginner (500mcg)', units: 10, mcg: 500 },
      { label: 'Base (1000mcg)', units: 20, mcg: 1000 },
      { label: 'Advanced (2000mcg)', units: 40, mcg: 2000 },
    ],
    frequency: '3–7x weekly',
    timing: 'Morning or pre-workout',
    injType: 'SubQ',
    storage: 'Freeze lyophilized; refrigerate (2–8°C) after reconstitution. Use within 30 days.',
    description: 'MOTS-C is a mitochondrial-derived peptide that regulates metabolic processes, promotes fat utilization, and enhances exercise performance and longevity signaling.',
    benefits: ['Metabolic boost', 'Fat oxidation', 'Exercise performance', 'Longevity pathway activation', 'Insulin sensitivity'],
  },
  ghkcu: {
    name: 'GHK-CU',
    color: '#ff8fb8',
    colorLight: '#ffb3cc',
    icon: '🌷',
    badge: 'badge-ghkcu',
    brand: 'XENOGENIX',
    totalMg: 60,
    reconWater: 2,
    concMcgPerMl: 30000,
    reconSteps: [
      'Add 2ml bacteriostatic water (included kit vial) to the lyophilized vial',
      'Gently swirl — do not shake',
      'Yields 30 mg/ml (30,000 mcg/ml)',
    ],
    beginner: {
      waterMl: 2,
      waterNote: 'Use included 2ml bacteriostatic water vial',
      doseLabel: '1 mg (Initiate)',
      doseMcg: 1000,
      doseMg: 1,
      units: 4,
      unitsRange: null,
      frequency: 'Daily or as needed',
      timing: 'Any time',
      injType: 'SubQ or topical',
    },
    doses: [
      { label: 'Initiate (1mg)', units: 4, mcg: 1000 },
      { label: 'Intermediate (2mg)', units: 7, mcg: 2000 },
      { label: 'Advanced (4mg)', units: 14, mcg: 4000 },
    ],
    frequency: 'Daily or as needed',
    timing: 'Any time',
    injType: 'SubQ or topical',
    storage: 'Refrigerate after reconstitution. Stable 30–60 days at 4°C.',
    description: 'GHK-Cu (Copper peptide) is a naturally occurring tripeptide complex with potent skin regeneration, anti-inflammatory, and antioxidant properties. It stimulates collagen synthesis and wound healing.',
    benefits: ['Collagen stimulation', 'Skin elasticity & repair', 'Anti-inflammatory', 'Hair growth', 'Wound healing', 'Antioxidant'],
  },
  cjc: {
    name: 'CJC-1295 + Ipamorelin',
    color: '#d633ff',
    colorLight: '#e566ff',
    icon: '💜',
    badge: 'badge-cjc',
    brand: 'XENOGENIX',
    totalMg: 10,
    reconWater: 2,
    concMcgPerMl: 2500,
    reconSteps: [
      'Add 2ml bacteriostatic water (included kit vial) to the blend vial',
      'Gently swirl — do not shake',
      'Yields 2,500 mcg/ml per component (5 mg + 5 mg in 2 ml)',
    ],
    beginner: {
      waterMl: 2,
      waterNote: 'Use included 2ml bacteriostatic water vial',
      doseLabel: '200–300 mcg',
      doseMcg: 200,
      doseMg: null,
      units: 4,
      unitsRange: '4–6',
      frequency: 'Twice daily',
      timing: 'Morning + evening (fasted)',
      injType: 'SubQ',
    },
    doses: [
      { label: 'Initiation (200–300mcg ×2 daily)', units: 4, unitsMax: 6, mcg: 200, mcgMax: 300 },
      { label: 'Intermediate (400mcg ×2 daily)', units: 8, mcg: 400 },
      { label: 'Advanced (500–600mcg ×2 daily)', units: 10, unitsMax: 12, mcg: 500, mcgMax: 600 },
    ],
    frequency: 'Twice daily',
    timing: 'Morning + evening (fasted)',
    injType: 'SubQ',
    storage: 'Freeze lyophilized; refrigerate (2–8°C) after reconstitution. Use within 30 days.',
    description: 'CJC-1295 is a GHRH analogue that stimulates sustained growth hormone release. Combined with Ipamorelin (a selective GHS), this blend produces synergistic GH pulses for body recomposition, recovery, and sleep enhancement.',
    benefits: ['Growth hormone stimulation', 'Lean muscle gain', 'Fat loss', 'Deep sleep enhancement', 'Recovery acceleration', 'Anti-aging'],
  },
  reta: {
    name: 'Retatrutide',
    color: '#ff1493',
    colorLight: '#ff69b4',
    icon: '💗',
    badge: 'badge-reta',
    brand: 'XENOGENIX',
    totalMg: 30,
    reconWater: 1.2,
    concMcgPerMl: 25000,
    reconSteps: [
      'Add 1.2ml bacteriostatic water to the lyophilized vial',
      'Gently swirl — do not shake',
      'Yields 25 mg/ml (25,000 mcg/ml)',
    ],
    beginner: {
      waterMl: 1.2,
      waterNote: 'Per kit label — 1.2ml bacteriostatic water',
      doseLabel: '2.5 mg (weeks 1–3)',
      doseMcg: 2500,
      doseMg: 2.5,
      units: 10,
      unitsRange: null,
      frequency: 'Once weekly',
      timing: 'Same day each week',
      injType: 'SubQ',
      titration: [
        { weeks: '1–3', doseMg: 2.5, units: 10 },
        { weeks: '4–5', doseMg: 5, units: 20 },
        { weeks: '6+', doseMg: 7.5, units: 30 },
      ],
    },
    doses: [
      { label: 'Weeks 1–3 (2.5mg)', units: 10, mcg: 2500 },
      { label: 'Weeks 4–5 (5mg)', units: 20, mcg: 5000 },
      { label: 'Weeks 6–7 (7.5mg)', units: 30, mcg: 7500 },
    ],
    frequency: 'Weekly',
    timing: 'Same day each week',
    injType: 'SubQ',
    storage: 'Refrigerate after reconstitution. Use within 30 days.',
    description: 'Retatrutide is a triple agonist (GLP-1, GIP, glucagon) that powerfully reduces appetite, accelerates fat metabolism, and supports significant weight reduction. One of the most potent weight-loss peptides available.',
    benefits: ['Appetite suppression', 'Weight loss', 'Fat metabolism', 'Blood sugar regulation', 'Metabolic health'],
  }
};

Lume.MOOD_MAP = { '😴': 1, '😔': 2, '😐': 3, '🙂': 4, '😄': 5, '🤩': 6 };

/** U-100 insulin syringe: 100 tick marks = 1 ml */
Lume.SYRINGE_UNITS_PER_ML = 100;

function unitsToMl(units) {
  return units / Lume.SYRINGE_UNITS_PER_ML;
}

function mlToUnits(ml) {
  return ml * Lume.SYRINGE_UNITS_PER_ML;
}

function formatSyringeUnits(units) {
  if (units == null || isNaN(units)) return '–';
  const n = Number(units);
  const str = n % 1 === 0 ? String(n) : n.toFixed(1);
  return str + (n === 1 ? ' unit' : ' units');
}

function formatSyringeUnitsRange(unitsMin, unitsMax) {
  const min = Number(unitsMin);
  const max = Number(unitsMax);
  const minStr = min % 1 === 0 ? String(min) : min.toFixed(1);
  const maxStr = max % 1 === 0 ? String(max) : max.toFixed(1);
  return minStr + '–' + maxStr + ' units';
}

function formatScheduleVolume(sd) {
  if (sd.peptide === 'cjc') {
    const beg = Lume.PEPTIDE_INFO.cjc.beginner;
    if (beg.unitsRange) {
      const maxU = parseInt(String(beg.unitsRange).split(/[–-]/)[1], 10) || 6;
      return Lume.formatSyringeUnitsRange(sd.units, maxU);
    }
  }
  return Lume.formatSyringeUnits(sd.units);
}

function getLogUnits(log) {
  if (log.units != null && !isNaN(log.units)) return log.units;
  if (log.volumeMl != null && !isNaN(log.volumeMl)) return Lume.mlToUnits(log.volumeMl);
  return null;
}

function formatLogVolume(log) {
  const units = Lume.getLogUnits(log);
  return units != null ? Lume.formatSyringeUnits(units) : '–';
}

function getPendingScheduledForDate(dateStr) {
  return Lume.getScheduledForDate(dateStr).filter(sd => !sd.completed);
}

Lume.PEPTIDE_CALENDAR_ORDER = ['motsc', 'ghkcu', 'cjc', 'reta'];

function getDashDoseDayClass(scheduled) {
  if (!scheduled.length) return '';
  const pending = scheduled.filter(sd => !sd.completed);
  const count = pending.length || scheduled.length;
  if (!pending.length) return 'dose-day dose-day-done';
  if (count >= 5) return 'dose-day dose-day-heavy';
  if (count >= 3) return 'dose-day dose-day-medium';
  return 'dose-day dose-day-light';
}

function buildDashCalendarBars(dateStr) {
  const scheduled = Lume.getScheduledForDate(dateStr);
  if (!scheduled.length) return '';
  return Lume.PEPTIDE_CALENDAR_ORDER.map(p => {
    const doses = scheduled.filter(sd => sd.peptide === p);
    if (!doses.length) return '';
    const info = Lume.PEPTIDE_INFO[p];
    const done = doses.every(sd => sd.completed);
    return `<span class="cal-event-bar" style="background:${info.color};opacity:${done ? '0.45' : '1'};" title="${info.name}"></span>`;
  }).join('');
}

function renderDashCalendarLegend() {
  const el = document.getElementById('dash-cal-peptide-legend');
  if (!el) return;
  el.innerHTML = Lume.PEPTIDE_CALENDAR_ORDER.map(p => {
    const info = Lume.PEPTIDE_INFO[p];
    return `<span><span class="cal-event-bar" style="display:inline-block;width:12px;height:3px;background:${info.color};vertical-align:middle;margin-right:4px;"></span>${info.name}</span>`;
  }).join('');
}

Lume.LOG_INSPIRATION = {
  cjc: [
    'Morning and evening rituals build the body you are becoming. One dose, one win. 💜',
    'Consistency with CJC is where the magic compounds — you just logged yours.',
    'Your growth hormone pathway thanks you. Rest, recover, and rise.',
    'Fasted timing, focused intent. You are doing this beautifully.',
  ],
  motsc: [
    'Mitochondrial power activated. Your cells are cheering you on today. ⚡',
    'Every MOTS-C log is an investment in energy and metabolic resilience.',
    'You chose vitality today — that is something to be proud of.',
    'Small syringe, big cellular upgrade. Keep glowing.',
  ],
  ghkcu: [
    'Glow protocol: logged. Your skin and recovery journey appreciates you. 🌸',
    'Healing happens in the quiet moments between doses — like this one.',
    'You are nurturing repair and radiance from the inside out.',
    'Another step on your collagen and recovery path. Beautiful work.',
  ],
  reta: [
    'Weekly commitment logged. Discipline is self-love in action. 💗',
    'Your metabolic journey is built one intentional week at a time.',
    'You showed up for your future self — that takes real courage.',
    'Progress is not always loud; today you made it real.',
  ],
  default: [
    'You showed up today. That is the whole game. 🌸',
    'Health is built in moments exactly like this one.',
    'Proud of you for staying consistent with your wellness journey.',
    'One log closer to the version of you that you are becoming.',
  ],
};

Lume.DEFAULT_SCHEDULE = {
  protocolStartDate: '2026-05-24',
  horizonWeeks: 8,
  motscWeekdays: [1, 3, 5],
  peptidesActive: ['motsc', 'ghkcu', 'cjc', 'reta'],
  cjcSlots: ['morning', 'evening'],
  retaWeekday: 0,
};
Lume.unitsToMl = unitsToMl;
Lume.mlToUnits = mlToUnits;
Lume.formatSyringeUnits = formatSyringeUnits;
Lume.formatSyringeUnitsRange = formatSyringeUnitsRange;
Lume.formatScheduleVolume = formatScheduleVolume;
Lume.getLogUnits = getLogUnits;
Lume.formatLogVolume = formatLogVolume;
Lume.getPendingScheduledForDate = getPendingScheduledForDate;
Lume.getDashDoseDayClass = getDashDoseDayClass;
Lume.buildDashCalendarBars = buildDashCalendarBars;
Lume.renderDashCalendarLegend = renderDashCalendarLegend;
})();
