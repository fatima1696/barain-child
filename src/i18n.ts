export type Lang = 'en' | 'es';

export const COPY: Record<Lang, {
  keyWords: string[];
  developingFront: string;
  yearsToGrow: string;
  adultCalm: string;
  stressRoom: string;
  babyRoom: string;
  reunited: string;
  momPulse: string;
  babyPulse: string;
  bodySignals: string;
  blueprint: string;
  selfSkill: string;
  halfRepair: string;
  notPerfect: string;
  monthsLater: string;
  betterEmotion: string;
  borrowedToOwn: string;
  shareTitle: string;
  shareHandle: string;
  sendBtn: string;
  followBtn: string;
}> = {
  en: {
    keyWords: [
      'emotions', 'emotional', 'calm', 'brain', 'years', 'steadiness', 'word',
      'stress', 'babies', 'mirroring', 'signals', 'body', 'grounded', 'blueprint',
      'selfcalming', 'half', 'repaired', 'four', 'months', 'borrow', 'build', 'parent', 'follow',
    ],
    developingFront: 'PREFRONTAL CORTEX STILL GROWING',
    yearsToGrow: 'TAKES YEARS TO DEVELOP',
    adultCalm: 'CO-REGULATION · BORROWED CALM',
    stressRoom: 'STRESS ROOM',
    babyRoom: 'SEPARATE NURSERY',
    reunited: 'REUNITED · BODIES MIRROR STRESS',
    momPulse: 'MOTHER HR',
    babyPulse: 'BABY HR',
    bodySignals: 'BODY SIGNALS > SPOKEN WORDS',
    blueprint: 'LIVE CALMING BLUEPRINT',
    selfSkill: 'BECOMES SELF-CALMING SKILL',
    halfRepair: '~50% RECOVERY RATE',
    notPerfect: 'YOU DON’T NEED PERFECTION',
    monthsLater: '4 MONTHS LATER',
    betterEmotion: 'STRONGER EMOTIONAL CONTROL',
    borrowedToOwn: 'BORROWED CALM → OWN CALM',
    shareTitle: 'Send to a parent doing their best',
    shareHandle: '@childbrain.daily',
    sendBtn: 'Sent ♥',
    followBtn: 'Following ✓',
  },
  es: {
    keyWords: [
      'emocional', 'emociones', 'calmar', 'calma', 'cerebro', 'años', 'palabra',
      'estrés', 'bebés', 'reflejar', 'señales', 'cuerpo', 'sereno', 'modelo',
      'tranquilizarse', 'mitad', 'reconectar', 'cuatro', 'meses', 'prestada', 'propia', 'padre', 'madre', 'sígueme',
    ],
    developingFront: 'CORTEZA PREFRONTAL EN DESARROLLO',
    yearsToGrow: 'TARDA AÑOS EN MADURAR',
    adultCalm: 'CORREGULACIÓN · CALMA PRESTADA',
    stressRoom: 'SALA DE ESTRÉS',
    babyRoom: 'OTRA HABITACIÓN',
    reunited: 'REUNIDOS · EL CUERPO REFLEJA EL ESTRÉS',
    momPulse: 'PULSO MADRE',
    babyPulse: 'PULSO BEBÉ',
    bodySignals: 'SEÑALES DEL CUERPO > PALABRAS',
    blueprint: 'MODELO REAL DE CALMA',
    selfSkill: 'SE VUELVE AUTORREGULACIÓN',
    halfRepair: '~50% DE RECONEXIÓN',
    notPerfect: 'NO NECESITAS SER PERFECTO',
    monthsLater: '4 MESES DESPUÉS',
    betterEmotion: 'MEJOR MANEJO EMOCIONAL',
    borrowedToOwn: 'CALMA PRESTADA → CALMA PROPIA',
    shareTitle: 'Envíalo a un padre o madre dando lo mejor',
    shareHandle: '@cerebroinfantil.diario',
    sendBtn: 'Enviado ♥',
    followBtn: 'Siguiendo ✓',
  },
};
