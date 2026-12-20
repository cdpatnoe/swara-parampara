import type { Musician, SignatureTaal } from './musicians';

export type RagaEntry = Musician['signatureRaga'];

export const CLASSIC_RAGAS: RagaEntry[] = [
  {
    name: 'Raga Ahir Bhairav',
    devanagari: 'राग अहीर भैरव',
    thaat: 'Bhairav',
    timeOfDay: 'Early Morning (6–9 AM)',
    mood: 'Tender, devotional, luminous dawn serenity',
    aroha: ['S', 'r', 'G', 'm', 'P', 'D', 'n', "S'"],
    avaroha: ["S'", 'n', 'D', 'P', 'm', 'G', 'r', 'S'],
    pakad: ['G', 'm', 'r', 'S', 'D', 'n', 'r', 'S'],
    notesExplanation:
      'Pairs the Komal Re of Bhairav with the Shuddha Dha and Komal Ni of Khamaj, creating one of the most beloved morning melodies.'
  },
  {
    name: 'Raga Asavari',
    devanagari: 'राग आसावरी',
    thaat: 'Asavari',
    timeOfDay: 'Late Morning (9 AM–12 PM)',
    mood: 'Dignified, yearning, reflective courage',
    aroha: ['S', 'R', 'm', 'P', 'd', "S'"],
    avaroha: ["S'", 'n', 'd', 'P', 'm', 'g', 'R', 'S'],
    pakad: ['R', 'm', 'P', 'd', 'P', 'g', 'R', 'S'],
    notesExplanation:
      'An audav–sampurna (5↑ / 7↓) morning raga omitting Ga and Ni in ascent, then revealing a poignant descending glide through Komal Ga.'
  },
  {
    name: 'Raga Basant',
    devanagari: 'राग बसंत',
    thaat: 'Purvi',
    timeOfDay: 'Spring Season / Night',
    mood: 'Vibrant, blossoming, ceremonial spring joy',
    aroha: ['S', 'G', 'M', 'd', 'r', "S'"],
    avaroha: ["S'", 'N', 'd', 'P', 'M', 'G', 'r', 'S'],
    pakad: ['M', 'd', 'r', "S'", 'N', 'd', 'P', 'M'],
    notesExplanation:
      'A classic seasonal raga using Tivra Ma and Komal Dha to evoke spring blossoms, often paired with fast rhythmic flourishes.'
  },
  {
    name: 'Raga Bhatiyar',
    devanagari: 'राग भटियार',
    thaat: 'Marwa',
    timeOfDay: 'Pre-Dawn (4–6 AM)',
    mood: 'Quiet awe, stillness before sunrise',
    aroha: ['S', 'm', 'P', 'D', "S'", 'r', "S'"],
    avaroha: ["S'", 'r', 'N', 'D', 'P', 'M', 'G', 'r', 'S'],
    pakad: ['S', 'm', 'P', 'D', 'm', 'P', 'G', 'r', 'S'],
    notesExplanation:
      'Uses both Shuddha Ma and Tivra Ma in distinct phrases while descending through Komal Re, painting the cool indigo hush before dawn.'
  },
  {
    name: 'Raga Bihag',
    devanagari: 'राग बिहाग',
    thaat: 'Bilawal',
    timeOfDay: 'Late Night (9 PM–12 AM)',
    mood: 'Graceful, romantic, glowing nocturnal beauty',
    aroha: ['N', 'S', 'G', 'm', 'P', 'N', "S'"],
    avaroha: ["S'", 'N', 'D', 'P', 'M', 'G', 'm', 'G', 'R', 'S'],
    pakad: ['G', 'm', 'P', 'M', 'G', 'm', 'G', 'R', 'S'],
    notesExplanation:
      'Omits Re and Dha in ascent and uses a subtle touch of Tivra Ma descending from Pa, giving Bihag its signature floating sigh.'
  },
  {
    name: 'Raga Bilawal',
    devanagari: 'राग बिलावल',
    thaat: 'Bilawal',
    timeOfDay: 'Morning (9 AM–12 PM)',
    mood: 'Bright, optimistic, pure classical clarity',
    aroha: ['S', 'R', 'G', 'm', 'P', 'D', 'N', "S'"],
    avaroha: ["S'", 'N', 'D', 'P', 'm', 'G', 'R', 'S'],
    pakad: ['G', 'R', 'G', 'P', 'D', 'N', "S'"],
    notesExplanation:
      'The foundational all-Shuddha (natural) scale of Hindustani music—equivalent to the Western major scale (C D E F G A B C).'
  },
  {
    name: 'Raga Brindavani Sarang',
    devanagari: 'राग वृंदावनी सारंग',
    thaat: 'Kafi',
    timeOfDay: 'Midday / Early Afternoon',
    mood: 'Radiant, playful, sunlit warmth',
    aroha: ['S', 'R', 'm', 'P', 'N', "S'"],
    avaroha: ["S'", 'n', 'P', 'm', 'R', 'S'],
    pakad: ['R', 'm', 'R', 'N', 'S', 'R', 'm', 'P'],
    notesExplanation:
      'A brilliant pentatonic Sarang omitting Ga and Dha, using Shuddha Ni on ascent and Komal Ni on descent for effortless momentum.'
  },
  {
    name: 'Raga Durga',
    devanagari: 'राग दुर्गा',
    thaat: 'Bilawal',
    timeOfDay: 'Late Night (9 PM–12 AM)',
    mood: 'Serene, fearless, pure meditative balance',
    aroha: ['S', 'R', 'm', 'P', 'D', "S'"],
    avaroha: ["S'", 'D', 'P', 'm', 'R', 'S'],
    pakad: ['R', 'm', 'P', 'D', 'm', 'R', 'S'],
    notesExplanation:
      'An audav (5-note) raga omitting Ga and Ni completely. Its stark symmetry creates a deeply calm, sculptural melodic canvas.'
  },
  {
    name: 'Raga Jog',
    devanagari: 'राग जोग',
    thaat: 'Kafi',
    timeOfDay: 'Late Night (9 PM–12 AM)',
    mood: 'Magnetic, soulful, bittersweet tension',
    aroha: ['S', 'G', 'm', 'P', 'n', "S'"],
    avaroha: ["S'", 'n', 'P', 'm', 'G', 'm', 'g', 'S'],
    pakad: ['G', 'm', 'P', 'm', 'G', 'm', 'g', 'S'],
    notesExplanation:
      'Omits Re and Dha entirely and juxtaposes Shuddha Ga in ascent with Komal Ga in descent—producing its unmistakable modern jazz-like glow.'
  },
  {
    name: 'Raga Kalavati',
    devanagari: 'राग कलावती',
    thaat: 'Khamaj',
    timeOfDay: 'Night (9 PM–12 AM)',
    mood: 'Crisp, charming, lyrical elegance',
    aroha: ['S', 'G', 'P', 'D', 'n', "S'"],
    avaroha: ["S'", 'n', 'D', 'P', 'G', 'S'],
    pakad: ['P', 'D', 'n', 'D', 'P', 'G', 'S'],
    notesExplanation:
      'A pentatonic raga omitting Re and Ma, built around the sparkling open interval from Sa to Ga and Pa to Komal Ni.'
  },
  {
    name: 'Raga Kedar',
    devanagari: 'राग केदार',
    thaat: 'Kalyan',
    timeOfDay: 'Night (9 PM–12 AM)',
    mood: 'Devotional, majestic, contemplative wonder',
    aroha: ['S', 'm', 'M', 'P', 'D', 'N', "S'"],
    avaroha: ["S'", 'N', 'D', 'P', 'M', 'P', 'm', 'R', 'S'],
    pakad: ['S', 'm', 'm', 'P', 'M', 'P', 'm', 'R', 'S'],
    notesExplanation:
      'Famed for its iconic jump from Sa directly to Shuddha Ma and its rich interplay between both Shuddha Ma and Tivra Ma.'
  },
  {
    name: 'Raga Kirwani',
    devanagari: 'राग किरवानी',
    thaat: 'Kirwani',
    timeOfDay: 'Night / Concert Favorite',
    mood: 'Passionate, poignant, lush harmonic depth',
    aroha: ['S', 'R', 'g', 'm', 'P', 'd', 'N', "S'"],
    avaroha: ["S'", 'N', 'd', 'P', 'm', 'g', 'R', 'S'],
    pakad: ['g', 'm', 'P', 'd', 'N', 'd', 'P', 'g', 'R', 'S'],
    notesExplanation:
      'Adopted from Carnatic music into Hindustani concerts; matches the Western harmonic minor scale (S R g m P d N S).'
  },
  {
    name: 'Raga Marwa',
    devanagari: 'राग मारवा',
    thaat: 'Marwa',
    timeOfDay: 'Dusk / Sunset (5–7 PM)',
    mood: 'Austerely restless, dramatic twilight solitude',
    aroha: ['N', 'r', 'G', 'M', 'D', 'N', "S'"],
    avaroha: ["S'", 'N', 'D', 'M', 'G', 'r', 'S'],
    pakad: ['D', 'M', 'G', 'r', 'G', 'M', 'D', 'r', 'S'],
    notesExplanation:
      'Omits Pa completely and centers heavily on Komal Re and Shuddha Dha, avoiding Sa until the dramatic final resolution.'
  },
  {
    name: 'Raga Megh',
    devanagari: 'राग मेघ',
    thaat: 'Kafi',
    timeOfDay: 'Monsoon / Late Night',
    mood: 'Thunderous, austere, rain-laden majesty',
    aroha: ['S', 'R', 'm', 'P', 'n', "S'"],
    avaroha: ["S'", 'n', 'P', 'm', 'R', 'S'],
    pakad: ['m', 'P', 'n', 'P', 'm', 'R', 'S'],
    notesExplanation:
      'A bold 5-note monsoon raga omitting Ga and Dha, capturing the low rumble of gathering storm clouds.'
  },
  {
    name: 'Raga Miyan ki Malhar',
    devanagari: 'राग मियाँ की मल्हार',
    thaat: 'Kafi',
    timeOfDay: 'Monsoon / Night',
    mood: 'Grand, tempestuous, awe-inspiring rainstorm',
    aroha: ['S', 'R', 'P', 'm', 'P', 'g', 'm', 'R', 'n', 'D', 'N', "S'"],
    avaroha: ["S'", 'n', 'P', 'm', 'P', 'g', 'm', 'R', 'S'],
    pakad: ['m', 'R', 'P', 'g', 'm', 'R', 'S'],
    notesExplanation:
      'Attributed to Tansen, the king of monsoon ragas famously twists Komal Ga with slow oscillations and pairs both Komal and Shuddha Ni.'
  },
  {
    name: 'Raga Multani',
    devanagari: 'राग मुल्तानी',
    thaat: 'Todi',
    timeOfDay: 'Late Afternoon (3–6 PM)',
    mood: 'Deep pathos, quiet gold of late sun',
    aroha: ['N', 'S', 'g', 'M', 'P', 'N', "S'"],
    avaroha: ["S'", 'N', 'd', 'P', 'M', 'g', 'r', 'S'],
    pakad: ['g', 'M', 'P', 'M', 'g', 'r', 'S'],
    notesExplanation:
      'An audav–sampurna (5↑ / 7↓) afternoon jewel combining Komal Ga, Tivra Ma, and Pa in soaring ascending arcs before descending gently through Komal Dha and Re.'
  },
  {
    name: 'Raga Puriya Dhanashree',
    devanagari: 'राग पूरिया धनाश्री',
    thaat: 'Purvi',
    timeOfDay: 'Sunset / Dusk (6–9 PM)',
    mood: 'Devotional longing, amber twilight calm',
    aroha: ['N', 'r', 'G', 'M', 'd', 'N', "S'"],
    avaroha: ["S'", 'N', 'd', 'P', 'M', 'G', 'r', 'S'],
    pakad: ['G', 'M', 'd', 'P', 'M', 'G', 'r', 'S'],
    notesExplanation:
      'One of the essential evening sandhiprakash (twilight) ragas, balancing Komal Re, Tivra Ma, and Komal Dha with luminous grace.'
  },
  {
    name: 'Raga Rageshri',
    devanagari: 'राग रागेश्री',
    thaat: 'Khamaj',
    timeOfDay: 'Late Night (9 PM–12 AM)',
    mood: 'Romantic, serene, velvety moonlight',
    aroha: ['S', 'G', 'm', 'D', 'n', "S'"],
    avaroha: ["S'", 'n', 'D', 'm', 'G', 'R', 'S'],
    pakad: ['D', 'n', 'D', 'm', 'G', 'm', 'R', 'S'],
    notesExplanation:
      'Omits Pa completely, letting Shuddha Ga, Shuddha Ma, and Shuddha Dha flow seamlessly into Komal Ni with deep nocturnal intimacy.'
  },
  {
    name: 'Raga Shankara',
    devanagari: 'राग शंकरा',
    thaat: 'Bilawal',
    timeOfDay: 'Late Night (10 PM–2 AM)',
    mood: 'Heroic, auspicious, ecstatic energy',
    aroha: ['S', 'G', 'P', 'N', 'D', "S'"],
    avaroha: ["S'", 'N', 'D', 'P', 'G', 'P', 'R', 'S'],
    pakad: ['P', 'N', 'D', 'S', 'N', 'P', 'G', 'P', 'R', 'S'],
    notesExplanation:
      'Omits Ma entirely and leaps dramatically through Ga, Pa, and Ni in a bold, celebratory portrait associated with Lord Shiva.'
  },
  {
    name: 'Raga Tilak Kamod',
    devanagari: 'राग तिलक कामोद',
    thaat: 'Khamaj',
    timeOfDay: 'Night (9 PM–12 AM)',
    mood: 'Sweet, intimate, joyful nostalgia',
    aroha: ['S', 'R', 'G', 'S', 'R', 'm', 'P', 'D', 'm', 'P', 'N', "S'"],
    avaroha: ["S'", 'P', 'D', 'm', 'G', 'S', 'R', 'G', 'S'],
    pakad: ['R', 'P', 'm', 'G', 'S', 'R', 'G', 'S'],
    notesExplanation:
      'A charming, winding (vakra) raga favored for light-classical thumri, ghazal, and semi-classical instrumental recitals.'
  }
];

export const CLASSIC_TAALS: SignatureTaal[] = [
  {
    name: 'Dadra Taal (6 Beats)',
    divisions: '3 + 3',
    bols: ['Dha', 'Dhin', 'Na', 'Dha', 'Tin', 'Na'],
    markers: ['Sam (X)', '2', '3', 'Khali (0)', '5', '6']
  },
  {
    name: 'Tevra Taal (7 Beats)',
    divisions: '3 + 2 + 2',
    bols: ['Dha', 'Dhin', 'Ta', 'Tin', 'Ta', 'Ge', 'Dhi'],
    markers: ['Sam (X)', '2', '3', 'Tali (2)', '5', 'Tali (3)', '7']
  },
  {
    name: 'Triputa Taalam (7 Beats)',
    divisions: '3 + 2 + 2',
    bols: ['Tha', 'Ka', 'Dhi', 'Mi', 'Tha', 'Ka', 'Ju'],
    markers: ['Laghu (1)', '2', '3', 'Drutam (1)', '2', 'Drutam (2)', '2']
  },
  {
    name: 'Khanda Chapu (5 Beats)',
    divisions: '2 + 3',
    bols: ['Ta', 'Ka', 'Ta', 'Ki', 'Ta'],
    markers: ['Sam (X)', '2', 'Tali (2)', '4', '5']
  },
  {
    name: 'Keherwa Taal (8 Beats)',
    divisions: '4 + 4',
    bols: ['Dha', 'Ge', 'Na', 'Tin', 'Na', 'Ka', 'Dhin', 'Na'],
    markers: ['Sam (X)', '2', '3', '4', 'Khali (0)', '6', '7', '8']
  },
  {
    name: 'Bhajani Theka (8 Beats)',
    divisions: '4 + 4',
    bols: ['Dhin', 'Na', 'Dhin', 'Dhin', 'Tin', 'Na', 'Dhin', 'Na'],
    markers: ['Sam (X)', '2', '3', '4', 'Khali (0)', '6', '7', '8']
  },
  {
    name: 'Sankirna Chapu (9 Beats)',
    divisions: '4 + 5',
    bols: ['Ta', 'Ka', 'Dhi', 'Mi', 'Ta', 'Ka', 'Ta', 'Ki', 'Ta'],
    markers: ['Sam (X)', '2', '3', '4', 'Tali (2)', '6', '7', '8', '9']
  },
  {
    name: 'Sultaal (10 Beats)',
    divisions: '2 + 2 + 2 + 2 + 2',
    bols: ['Dha', 'Dha', 'Dhin', 'Ta', 'Kat', 'Dha', 'Tin', 'Ta', 'Ge', 'Dhi'],
    markers: ['Sam (X)', '2', 'Khali (0)', '4', 'Tali (2)', '6', 'Tali (3)', '8', 'Khali (0)', '10']
  },
  {
    name: 'Chautaal (12 Beats)',
    divisions: '2 + 2 + 2 + 2 + 2 + 2',
    bols: ['Dha', 'Dha', 'Dhin', 'Ta', 'Kat', 'Dha', 'Dhin', 'Ta', 'Tin', 'Ta', 'Ge', 'Dhi'],
    markers: [
      'Sam (X)',
      '2',
      'Khali (0)',
      '4',
      'Tali (2)',
      '6',
      'Khali (0)',
      '8',
      'Tali (3)',
      '10',
      'Tali (4)',
      '12'
    ]
  },
  {
    name: 'Deepchandi Taal (14 Beats)',
    divisions: '3 + 4 + 3 + 4',
    bols: [
      'Dha',
      'Dhin',
      'Na',
      'Dha',
      'Dha',
      'Tin',
      'Na',
      'Ta',
      'Tin',
      'Na',
      'Dha',
      'Dha',
      'Dhin',
      'Na'
    ],
    markers: [
      'Sam (X)',
      '2',
      '3',
      'Tali (2)',
      '5',
      '6',
      '7',
      'Khali (0)',
      '9',
      '10',
      'Tali (3)',
      '12',
      '13',
      '14'
    ]
  },
  {
    name: 'Jhumra Taal (14 Beats)',
    divisions: '3 + 4 + 3 + 4',
    bols: [
      'Dhin',
      'Dha',
      'Ge',
      'Dhin',
      'Dhin',
      'Dha',
      'Ge',
      'Tin',
      'Ta',
      'Ka',
      'Dhin',
      'Dhin',
      'Dha',
      'Ge'
    ],
    markers: [
      'Sam (X)',
      '2',
      '3',
      'Tali (2)',
      '5',
      '6',
      '7',
      'Khali (0)',
      '9',
      '10',
      'Tali (3)',
      '12',
      '13',
      '14'
    ]
  },
  {
    name: 'Ada Chautaal (14 Beats)',
    divisions: '2 + 2 + 2 + 2 + 2 + 2 + 2',
    bols: [
      'Dhin',
      'Ge',
      'Dha',
      'Ge',
      'Tin',
      'Na',
      'Kat',
      'Ta',
      'Ge',
      'Na',
      'Dhin',
      'Na',
      'Dhin',
      'Dha'
    ],
    markers: [
      'Sam (X)',
      '2',
      'Tali (2)',
      '4',
      'Khali (0)',
      '6',
      'Tali (3)',
      '8',
      'Khali (0)',
      '10',
      'Tali (4)',
      '12',
      'Khali (0)',
      '14'
    ]
  },
  {
    name: 'Tilwada Taal (16 Beats)',
    divisions: '4 + 4 + 4 + 4',
    bols: [
      'Dha',
      'Ge',
      'Na',
      'Dhin',
      'Dha',
      'Dha',
      'Dhin',
      'Dhin',
      'Ta',
      'Ge',
      'Na',
      'Tin',
      'Dha',
      'Dha',
      'Dhin',
      'Dhin'
    ],
    markers: [
      'Sam (X)',
      '2',
      '3',
      '4',
      'Tali (2)',
      '6',
      '7',
      '8',
      'Khali (0)',
      '10',
      '11',
      '12',
      'Tali (3)',
      '14',
      '15',
      '16'
    ]
  }
];
