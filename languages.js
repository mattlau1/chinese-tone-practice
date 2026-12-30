export const languages = {
  cantonese: {
    name: 'Cantonese',
    clipList: 'clips.json',
    statsKey: 'tone-practice.stats.v1',
    clipPath: clip => `media/${clip}.wav`,
    spelling: clip => clip,
    example: tone => `si${tone}`,
    tones: {
      1: { name: 'high flat', contour: 'M20 24H94' },
      2: { name: 'high rising', contour: 'M20 72C52 72 63 53 94 24' },
      3: { name: 'mid flat', contour: 'M20 56H94' },
      4: { name: 'low falling', contour: 'M20 72Q54 87 94 88' },
      5: { name: 'low rising', contour: 'M20 72C52 72 70 67 94 56' },
      6: { name: 'low flat', contour: 'M20 72H94' },
    },
  },
  mandarin: {
    name: 'Mandarin',
    clipList: 'clips-mandarin.json',
    statsKey: 'tone-practice.mandarin.stats.v1',
    clipPath: clip => `media/mandarin/${clip}.mp3`,
    spelling: clip => clip.split('/').at(-1).replace('v', 'ü'),
    example: tone => `wang/ma${tone}`,
    tones: {
      1: { name: 'high flat', contour: 'M20 24H94' },
      2: { name: 'rising', contour: 'M20 56C48 56 66 46 94 24' },
      3: { name: 'low dipping', contour: 'M20 72C38 92 62 100 94 40' },
      4: { name: 'falling', contour: 'M20 24C48 30 70 56 94 88' },
    },
  },
};

const choiceKey = 'tone-practice.language';

export function savedLanguage() {
  try {
    const saved = localStorage.getItem(choiceKey);
    if (Object.hasOwn(languages, saved)) return saved;
  } catch {
    return 'cantonese';
  }
  return 'cantonese';
}

export function saveLanguage(id) {
  try {
    localStorage.setItem(choiceKey, id);
  } catch {
    return;
  }
}
