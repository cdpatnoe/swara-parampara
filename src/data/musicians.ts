export interface SignatureTaal {
  name: string;
  divisions: string;
  bols: string[];
  markers: string[];
}

export interface Musician {
  id: string;
  name: string;
  devanagari: string;
  honorific: string;
  lifespan: string;
  tradition: string;
  instrument: string;
  instrumentFamily: string;
  gharana: string;
  timbre: string;
  accentColor: string;
  secondaryColor: string;
  portraitSvgType: string;
  customImage: string | null;
  summary: string;
  biography: string[];
  milestones?: { year: string; event: string }[];
  styleHallmarks: { term: string; desc: string }[];
  lineage: {
    roots: string;
    guru: string;
    gurubhais: string[];
    disciples: string[];
  };
  signatureRaga: {
    name: string;
    devanagari: string;
    thaat: string;
    timeOfDay: string;
    mood: string;
    aroha: string[];
    avaroha: string[];
    pakad: string[];
    notesExplanation: string;
  };
  signatureTaal: SignatureTaal;
  listeningGuides: {
    title: string;
    duration: string;
    focus: string;
    searchQuery: string;
  }[];
}

export interface GharanaEntry {
  name: string;
  origin: string;
  hallmark: string;
  artists: string[];
}

export interface PracticeQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const TEENTAAL: SignatureTaal = {
  name: 'Teentaal (16 Beats)',
  divisions: '4 + 4 + 4 + 4',
  bols: ['Dha', 'Dhin', 'Dhin', 'Dha', 'Dha', 'Dhin', 'Dhin', 'Dha', 'Dha', 'Tin', 'Tin', 'Ta', 'Ta', 'Dhin', 'Dhin', 'Dha'],
  markers: ['Sam (X)', '2', '3', '4', 'Tali (2)', '6', '7', '8', 'Khali (0)', '10', '11', '12', 'Tali (3)', '14', '15', '16']
};

const ADI_TAALAM: SignatureTaal = {
  name: 'Adi Taalam (8 Beats)',
  divisions: '4 + 2 + 2 (Chatusra Jaati Triputa)',
  bols: ['Ta', 'Ka', 'Dhi', 'Mi', 'Ta', 'Ka', 'Jho', 'Nu'],
  markers: ['Laghu (1)', '2', '3', '4', 'Drutam (5)', '6', 'Drutam (7)', '8']
};

const KEHERWA: SignatureTaal = {
  name: 'Keherwa Taal (8 Beats)',
  divisions: '4 + 4',
  bols: ['Dha', 'Ge', 'Na', 'Tin', 'Na', 'Kat', 'Dhin', 'Na'],
  markers: ['Sam (X)', '2', '3', '4', 'Khali (0)', '6', '7', '8']
};

const DADRA: SignatureTaal = {
  name: 'Dadra Taal (6 Beats)',
  divisions: '3 + 3',
  bols: ['Dha', 'Dhin', 'Na', 'Dha', 'Tin', 'Na'],
  markers: ['Sam (X)', '2', '3', 'Khali (0)', '5', '6']
};

export const INITIAL_MUSICIANS: Musician[] = [
  {
    id: 'ravi-shankar',
    name: 'Pandit Ravi Shankar',
    devanagari: 'पंडित रवि शंकर',
    honorific: 'Bharat Ratna • Sitar Maestro',
    lifespan: '1920 – 2012',
    tradition: 'Hindustani',
    instrument: 'Sitar',
    instrumentFamily: 'Strings',
    gharana: 'Maihar Gharana',
    timbre: 'sitar',
    accentColor: '#E07A2B',
    secondaryColor: '#B8332A',
    portraitSvgType: 'sitar',
    customImage: '/portraits/ravi-shankar.jpg',
    summary:
      'The global ambassador of Indian classical music who brought the Sitar and the architectural beauty of Raga to concert halls worldwide while revolutionizing instrumental presentation.',
    biography: [
      'Born in Varanasi into a Bengali Brahmin family, Ravi Shankar initially toured Europe and America as a dancer in his brother Uday Shankar’s troupe before dedicating his life to the sitar at age eighteen.',
      'He moved to Maihar in central India to study under the legendary multi-instrumentalist Baba Allauddin Khan under the rigorous Guru-Shishya Parampara, practicing up to fourteen hours a day.',
      'Shankar pioneered the modern concert format for instrumentalists—combining the meditative, slow Dhrupad-inspired Alap-Jod-Jhala with exhilarating Khayal-style compositions and rhythmic duels (Sawal-Jawab) with the tabla.'
    ],
    milestones: [
      { year: '1938', event: 'Moved to Maihar to become a full-time disciple of Baba Allauddin Khan.' },
      { year: '1956', event: 'Embarked on his first solo concert tours across Europe and North America.' },
      { year: '1967', event: 'Won his first Grammy for "West Meets East" with Yehudi Menuhin and performed at Monterey Pop.' },
      { year: '1999', event: 'Conferred the Bharat Ratna, India’s highest civilian honor.' }
    ],
    styleHallmarks: [
      {
        term: 'Gayaki & Tantrakari Synthesis',
        desc: 'Blended the vocal lyricism of Khayal with the rhythmic stroke-play (Dir-Da) of the Been and Rabab.'
      },
      {
        term: 'Deep Bass Register (Kharaj)',
        desc: 'Added extra bass strings to the sitar to explore profound, meditative lower-octave Alap passages.'
      },
      {
        term: 'Raga Innovation',
        desc: 'Created enduring new ragas such as Raga Jogeshwari, Raga Nat Bhairav, and Raga Parameshwari.'
      }
    ],
    lineage: {
      roots: 'Senia-Beenkar & Maihar Tradition',
      guru: 'Ustad Allauddin Khan ("Baba")',
      gurubhais: ['Ustad Ali Akbar Khan', 'Annapurna Devi', 'Pandit Nikhil Banerjee'],
      disciples: ['Pandit Vishwa Mohan Bhatt', 'Anoushka Shankar', 'George Harrison', 'Kartik Seshadri']
    },
    signatureRaga: {
      name: 'Raga Yaman',
      devanagari: 'राग यमन',
      thaat: 'Kalyan Thaat',
      timeOfDay: 'First Quarter of Night (6 PM – 9 PM)',
      mood: 'Serene, devotional, romantic, and expansive',
      aroha: ['N', 'R', 'G', 'M', 'P', 'D', 'N', "S'"],
      avaroha: ["S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
      pakad: ['N', 'R', 'G', 'M', 'P', 'R', 'G', 'R', 'S'],
      notesExplanation:
        'Uses Tivra Ma (sharp 4th) alongside all Shuddha (natural) notes. Typically begins from Mandra Ni (lower 7th) rather than Sa.'
    },
    signatureTaal: TEENTAAL,
    listeningGuides: [
      {
        title: 'West Meets East (1967) — with Yehudi Menuhin & Ustad Alla Rakha',
        duration: '15:10',
        focus: 'Grammy-winning East-West chamber dialogue pairing sitar and violin across Raga Prabhati and Raga Puriya Kalyan.',
        searchQuery: 'Pandit Ravi Shankar Yehudi Menuhin West Meets East'
      },
      {
        title: 'Raga Jog — Live at Monterey / Concert for Bangladesh',
        duration: '14:20',
        focus: 'Notice the interplay of Komal and Shuddha Gandhar (3rd) creating bittersweet tension, followed by electric Sawal-Jawab with Ustad Alla Rakha.',
        searchQuery: 'Pandit Ravi Shankar Raga Jog live'
      }
    ]
  },
  {
    id: 'ali-akbar-khan',
    name: 'Ustad Ali Akbar Khan',
    devanagari: 'उस्ताद अली अकबर खान',
    honorific: 'Padma Vibhushan • Swara Samrat (Sarod)',
    lifespan: '1922 – 2009',
    tradition: 'Hindustani',
    instrument: 'Sarod',
    instrumentFamily: 'Strings',
    gharana: 'Maihar Gharana',
    timbre: 'sitar',
    accentColor: '#65A30D',
    secondaryColor: '#D4A349',
    portraitSvgType: 'sarod',
    customImage: '/portraits/ali-akbar-khan.jpg',
    summary:
      'Revered as "Swara Samrat" (Emperor of Melody), the Maihar Sarod titan who made the first Western LP of Indian classical music, founded the Ali Akbar College of Music, and became the first Indian musician awarded a MacArthur Fellowship.',
    biography: [
      'Born in Shibpur (present-day Bangladesh) to the legendary Baba Allauddin Khan, Ali Akbar grew up in Maihar immersed in relentless training across vocal music, tabla, and strings before making the sarod his lifelong voice.',
      'He debuted at age thirteen in Allahabad and served as court musician to the Maharaja of Jodhpur. In 1955, invited to New York by Yehudi Menuhin, he delivered a watershed performance at MoMA and recorded the first full-length Western LP of Indian classical music.',
      'Settling in California, he founded the Ali Akbar College of Music in 1967 and taught continuously until the night before he passed away—composing luminous ragas like Chandranandan and Gauri Manjari and scoring Satyajit Ray’s film "Devi".'
    ],
    milestones: [
      { year: '1936', event: 'Made his concert debut at age thirteen at the Allahabad Music Conference.' },
      { year: '1955', event: 'Invited by Yehudi Menuhin to New York, recording the first LP of Indian classical music in the West.' },
      { year: '1967', event: 'Founded the Ali Akbar College of Music in California (and later a branch in Basel, Switzerland).' },
      { year: '1989', event: 'Awarded the Padma Vibhushan, followed by the MacArthur "Genius" Fellowship in 1991.' }
    ],
    styleHallmarks: [
      {
        term: 'Deep Dhrupad Alap Architecture',
        desc: 'Unfolded ragas with profound gravity and meditative patience, letting microtonal glides resonate from the resonant bass strings.'
      },
      {
        term: 'Creator of Composite Ragas',
        desc: 'Synthesized beloved modern ragas including Chandranandan (blending four night ragas), Lajwanti, and Medhavi.'
      },
      {
        term: 'Iconic Jugalbandis & Jazz Dialogues',
        desc: 'Historic duets with Gurubhai Ravi Shankar and cross-cultural landmarks like "Karuna Supreme" (1975) with John Handy and Zakir Hussain.'
      }
    ],
    lineage: {
      roots: 'Senia-Beenkar & Maihar Gharana',
      guru: 'Ustad Allauddin Khan ("Baba")',
      gurubhais: ['Pandit Ravi Shankar', 'Annapurna Devi', 'Pandit Nikhil Banerjee'],
      disciples: ['Ustad Aashish Khan', 'Alam Khan', 'Pandit Rajeev Taranath', 'Ken Zuckerman']
    },
    signatureRaga: {
      name: 'Raga Bilaskhani Todi',
      devanagari: 'राग बिलासखानी तोड़ी',
      thaat: 'Bhairavi Thaat (Todi Ang)',
      timeOfDay: 'Late Morning (9 AM – 12 PM)',
      mood: 'Deeply poignant, elegiac, meditative, and noble',
      aroha: ['S', 'r', 'g', 'P', 'd', "S'"],
      avaroha: ["S'", 'n', 'd', 'P', 'm', 'g', 'r', 'S'],
      pakad: ['d', 'n', 'S', 'r', 'g', 'r', 'S', 'd', 'P'],
      notesExplanation:
        'Attributed to Tansen’s son Bilas Khan; uses all four Komal notes like Bhairavi, but approaches them with the solemn, yearning phrasing of Todi.'
    },
    signatureTaal: TEENTAAL,
    listeningGuides: [
      {
        title: 'Raga Bilaskhani Todi / Raga Chandranandan — Classic Sarod Recital',
        duration: '26:40',
        focus: 'Experience the haunting lower-octave Alap where his left hand slides effortlessly across the fretless steel plate with vocal melancholy.',
        searchQuery: 'Ustad Ali Akbar Khan Raga Chandranandan sarod'
      },
      {
        title: 'Karuna Supreme (1975) — with John Handy & Ustad Zakir Hussain',
        duration: '18:50',
        focus: 'A landmark Indo-jazz collaboration featured in museum retrospectives, weaving alto saxophone improvisation seamlessly into Hindustani raga phrasing.',
        searchQuery: 'Ali Akbar Khan John Handy Karuna Supreme'
      }
    ]
  },
  {
    id: 'zakir-hussain',
    name: 'Ustad Zakir Hussain',
    devanagari: 'उस्ताद ज़ाकिर हुसैन',
    honorific: 'Padma Vibhushan • Tabla Virtuoso',
    lifespan: '1951 – 2024',
    tradition: 'Hindustani',
    instrument: 'Tabla',
    instrumentFamily: 'Percussion',
    gharana: 'Punjab Gharana',
    timbre: 'percussion',
    accentColor: '#D4A349',
    secondaryColor: '#9A3412',
    portraitSvgType: 'tabla',
    customImage: '/portraits/zakir-hussain.jpg',
    summary:
      'The transcendent master of the Tabla who elevated Indian percussion from an accompanying role to a solo concert centerpiece and pioneered global rhythmic dialogue.',
    biography: [
      'Born in Mumbai to the legendary tabla master Ustad Alla Rakha, Zakir Hussain began learning the rhythmic syllables (Bols) even before he could speak full sentences, with his father whispering rhythms into his ears as a baby.',
      'He gave his first public concert at age seven and was touring internationally by his late teens, bringing the intricate mathematical architecture of the Punjab Gharana to audiences worldwide.',
      'Beyond classical accompaniment for icons like Ravi Shankar, Ali Akbar Khan, and Shivkumar Sharma, he co-founded Shakti with John McLaughlin and collaborated with Mickey Hart on the Grammy-winning "Planet Drum".'
    ],
    milestones: [
      { year: '1958', event: 'Gave his debut public tabla performance at age seven.' },
      { year: '1970', event: 'Made his US concert debut alongside Pandit Ravi Shankar at the Fillmore East.' },
      { year: '1973', event: 'Co-founded the groundbreaking Indo-jazz ensemble Shakti (including "A Handful of Beauty", 1976).' },
      { year: '1991', event: 'Won the first-ever Best World Music Album Grammy with Mickey Hart’s "Planet Drum".' },
      { year: '2023', event: 'Awarded the Padma Vibhushan and swept three Grammy Awards in 2024.' }
    ],
    styleHallmarks: [
      {
        term: 'Syllabic Clarity (Nikas)',
        desc: 'Every finger stroke speaks like crisp Sanskrit poetry—making the drums literally sing spoken syllables.'
      },
      {
        term: 'Chhand & Layakari',
        desc: 'Effortless mastery of fractional rhythmic subdivisions (5s, 7s, 9s) layered over steady metric cycles.'
      },
      {
        term: 'Melodic Bayan Control',
        desc: 'Used wrist pressure on the bass drum (Bayan) to sculpt vocal-like inflections and emotional contours.'
      }
    ],
    lineage: {
      roots: 'Punjab Gharana (Pakhawaj-derived open-hand tradition)',
      guru: 'Ustad Alla Rakha',
      gurubhais: ['Fazal Qureshi', 'Taufiq Qureshi', 'Yogesh Samsi'],
      disciples: ['Anuradha Pal', 'Aditya Kalyanpur', 'Navin Sharma', 'Prafulla Athalye']
    },
    signatureRaga: {
      name: 'Raga Bhairavi',
      devanagari: 'राग भैरवी',
      thaat: 'Bhairavi Thaat',
      timeOfDay: 'Morning / Concluding Finale of Concerts',
      mood: 'Devotional, poignant, deeply emotional',
      aroha: ['S', 'r', 'g', 'm', 'P', 'd', 'n', "S'"],
      avaroha: ["S'", 'n', 'd', 'P', 'm', 'g', 'r', 'S'],
      pakad: ['m', 'g', 'r', 'S', 'd', 'n', 'S'],
      notesExplanation:
        'Features all four Komal (flat) notes (Re, Ga, Dha, Ni), creating the quintessential pathos and grandeur heard at the close of classical concerts.'
    },
    signatureTaal: {
      name: 'Jhaptaal (10 Beats)',
      divisions: '2 + 3 + 2 + 3',
      bols: ['Dhin', 'Na', 'Dhin', 'Dhin', 'Na', 'Tin', 'Na', 'Dhin', 'Dhin', 'Na'],
      markers: ['Sam (X)', '2', 'Tali (2)', '4', '5', 'Khali (0)', '7', 'Tali (3)', '9', '10']
    },
    listeningGuides: [
      {
        title: 'Solo Tabla Recital in Teentaal — Peshkar, Qaida & Rela',
        duration: '18:40',
        focus: 'Hear how he builds from slow, conversational Peshkar phrases into lightning-fast Rela torrents that sound like flowing water.',
        searchQuery: 'Ustad Zakir Hussain solo tabla Teentaal'
      },
      {
        title: 'Shakti — "A Handful of Beauty" (1976) & "Planet Drum" (1991)',
        duration: '11:30',
        focus: 'Listen to Konnakol (South Indian vocal percussion) trading electric rhythmic fireworks directly with Tabla strokes.',
        searchQuery: 'Zakir Hussain Shakti A Handful of Beauty'
      }
    ]
  },
  {
    id: 'alla-rakha',
    name: 'Ustad Alla Rakha',
    devanagari: 'उस्ताद अल्ला रक्खा',
    honorific: 'Padma Shri • Father of Global Tabla',
    lifespan: '1919 – 2000',
    tradition: 'Hindustani',
    instrument: 'Tabla',
    instrumentFamily: 'Percussion',
    gharana: 'Punjab Gharana',
    timbre: 'percussion',
    accentColor: '#E11D48',
    secondaryColor: '#D4A349',
    portraitSvgType: 'tabla',
    customImage: '/portraits/alla-rakha.jpg',
    summary:
      'Affectionately called "Abbaji," the iconic custodian of the Punjab Gharana who brought the Tabla to global concert stages alongside Pandit Ravi Shankar, jammed with Buddy Rich, and mentored his son Ustad Zakir Hussain.',
    biography: [
      'Born Allah Rakha Qureshi in Ghagwal near Jammu, he fell in love with rhythm at age eight despite his soldier father’s opposition—leaving home at twelve to study tabla under Mian Qadir Baksh of Lahore and vocal raga theory under Ustad Ashiq Ali Khan of the Patiala Gharana.',
      'After working as a staff accompanist at All India Radio and composing music for roughly 40 Hindi and Punjabi films as A.R. Qureshi, he began a historic three-decade concert partnership with Pandit Ravi Shankar, dazzling audiences at Monterey Pop (1967) and Woodstock (1969).',
      'In 1968 he recorded the groundbreaking percussion album "Rich à la Rakha" with jazz drumming legend Buddy Rich, and later founded his Mumbai tabla institute to pass the Punjab Gharana legacy to generations of percussionists.'
    ],
    milestones: [
      { year: '1936', event: 'Joined All India Radio in Lahore as a staff tabla accompanist before moving to Delhi and Mumbai.' },
      { year: '1967', event: 'Performed with Pandit Ravi Shankar at Monterey Pop and the United Nations General Assembly.' },
      { year: '1968', event: 'Recorded the landmark cross-cultural percussion album "Rich à la Rakha" with Buddy Rich.' },
      { year: '1977', event: 'Conferred the Padma Shri, followed by the Sangeet Natak Akademi Award in 1982.' }
    ],
    styleHallmarks: [
      {
        term: 'Mastery of Odd & Asymmetric Taals',
        desc: 'Renowned for effortless command over rare cycles like Matta Taal (9 beats), Rudra Taal (11 beats), and Pancham Sawari (15 beats).'
      },
      {
        term: 'Pakhawaj-Infused Open Resonance',
        desc: 'Preserved the Punjab Gharana’s muscular, full-bodied open strokes while crafting sparkling, playful Sawal-Jawab dialogues.'
      },
      {
        term: 'Melodic Empathy',
        desc: 'His vocal training in raga vidya allowed him to anticipate every melodic turn of the soloist with intuitive grace.'
      }
    ],
    lineage: {
      roots: 'Punjab Gharana (Founded by Lala Bhavani Das)',
      guru: 'Mian Qadir Baksh (Tabla) & Ustad Ashiq Ali Khan (Vocal)',
      gurubhais: ['Ustad Shaukat Hussain Khan', 'Ustad Altaf Hussain Tafo'],
      disciples: ['Ustad Zakir Hussain', 'Fazal Qureshi', 'Taufiq Qureshi', 'Yogesh Samsi', 'Anuradha Pal']
    },
    signatureRaga: {
      name: 'Raga Bhairav',
      devanagari: 'राग भैरव',
      thaat: 'Bhairav Thaat',
      timeOfDay: 'Early Morning / Dawn (6 AM – 9 AM)',
      mood: 'Awe-inspiring, devotional, serene, and majestic',
      aroha: ['S', 'r', 'G', 'm', 'P', 'd', 'N', "S'"],
      avaroha: ["S'", 'N', 'd', 'P', 'm', 'G', 'r', 'S'],
      pakad: ['G', 'm', 'd', 'P', 'G', 'm', 'r', 'S'],
      notesExplanation:
        'A foundational dawn raga featuring wide oscillations on Komal Re and Komal Dha against bright Shuddha Ga and Shuddha Ni.'
    },
    signatureTaal: {
      name: 'Matta Taal (9 Beats)',
      divisions: '2 + 2 + 2 + 3 (Punjab Gharana Specialty)',
      bols: ['Dha', 'Ge', 'Tin', 'Na', 'Dhin', 'Na', 'Kat', 'Dhin', 'Na'],
      markers: ['Sam (X)', '2', 'Khali (0)', '4', 'Tali (2)', '6', 'Tali (3)', '8', '9']
    },
    listeningGuides: [
      {
        title: 'Rich à la Rakha (1968) — with Buddy Rich',
        duration: '12:45',
        focus: 'Hear the thrilling meeting of Punjab Gharana tabla bols and swing jazz kit drumming trading spontaneous rhythmic motifs.',
        searchQuery: 'Ustad Alla Rakha Buddy Rich Rich a la Rakha'
      },
      {
        title: 'Tabla Duet — Ustad Alla Rakha & Ustad Zakir Hussain',
        duration: '20:15',
        focus: 'Father and son conversing in Teentaal and Jhaptaal, showcasing joyous mathematical improvisation and effortless Tihais.',
        searchQuery: 'Ustad Alla Rakha Zakir Hussain tabla duet'
      }
    ]
  },
  {
    id: 'bhimsen-joshi',
    name: 'Pandit Bhimsen Joshi',
    devanagari: 'पंडित भीमसेन जोशी',
    honorific: 'Bharat Ratna • Khayal Vocalist',
    lifespan: '1922 – 2011',
    tradition: 'Hindustani',
    instrument: 'Khayal Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'Kirana Gharana',
    timbre: 'vocal',
    accentColor: '#B8332A',
    secondaryColor: '#E07A2B',
    portraitSvgType: 'vocal',
    customImage: '/portraits/bhimsen-joshi.jpg',
    summary:
      'One of the greatest Khayal vocalists of the 20th century, celebrated for his thunderous, three-octave baritone voice, soaring Taans, and deeply moving devotional Abhangs.',
    biography: [
      'Born in Gadag, Karnataka, young Bhimsen was so captivated by a gramophone record of Ustad Abdul Karim Khan that at age eleven he ran away from home without money, traveling across North India in search of a Guru.',
      'He eventually found his master in Sawai Gandharva in Kundgol, serving him dutifully—fetching water and tending the household—before receiving intensive vocal training.',
      'While rooted in the Kirana Gharana’s signature obsession with pure intonation (Sur), Bhimsen Joshi forged an unmistakable personal style incorporating dramatic dynamic contrasts and rapid-fire Taans.'
    ],
    milestones: [
      { year: '1933', event: 'Left home at age 11 to search for a classical music Guru across North India.' },
      { year: '1936', event: 'Accepted as a resident disciple by Pandit Sawai Gandharva in Kundgol.' },
      { year: '1953', event: 'Founded the Sawai Gandharva Music Festival in Pune in honor of his Guru.' },
      { year: '2009', event: 'Awarded the Bharat Ratna for lifetime contribution to Hindustani vocal music.' }
    ],
    styleHallmarks: [
      {
        term: 'Aakar & Gamak Taans',
        desc: 'Powerful, full-throated open-vowel ("Aa") melodic runs delivered with tremendous lung power and precision.'
      },
      {
        term: 'Kirana Sur-Sadhana',
        desc: 'Patient, note-by-note unfolding of a raga in slow Vilambit tempo, lingering lovingly on each microtone.'
      },
      {
        term: 'Santavani & Abhangs',
        desc: 'Popularized Marathi devotional poetry ("Indrayani Kathi") alongside classical Khayal recitals.'
      }
    ],
    lineage: {
      roots: 'Kirana Gharana (Founded by Ustad Abdul Karim Khan)',
      guru: 'Pandit Sawai Gandharva',
      gurubhais: ['Gangubai Hangal', 'Firoz Dastur'],
      disciples: ['Madhav Gudi', 'Shrinivas Joshi', 'Upendra Bhat', 'Anand Bhate']
    },
    signatureRaga: {
      name: 'Raga Miyan ki Todi',
      devanagari: 'राग मियाँ की तोड़ी',
      thaat: 'Todi Thaat',
      timeOfDay: 'Late Morning (9 AM – 12 PM)',
      mood: 'Majestic, introspective, austere grandeur',
      aroha: ['S', 'r', 'g', 'M', 'P', 'd', 'N', "S'"],
      avaroha: ["S'", 'N', 'd', 'P', 'M', 'g', 'r', 'S'],
      pakad: ['d', 'N', 'S', 'r', 'g', 'r', 'S'],
      notesExplanation:
        'A profound combination of Komal Re, Komal Ga, Komal Dha with Tivra Ma and Shuddha Ni—creating haunting tension and majesty.'
    },
    signatureTaal: {
      name: 'Ektaal (12 Beats)',
      divisions: '2 + 2 + 2 + 2 + 2 + 2',
      bols: ['Dhin', 'Dhin', 'Dha', 'Ge', 'Ti', 'Ra', 'Ki', 'Ta', 'Tu', 'Na', 'Kat', 'Ta'],
      markers: ['Sam (X)', '2', 'Khali (0)', '4', 'Tali (2)', '6', 'Khali (0)', '8', 'Tali (3)', '10', 'Tali (4)', '12']
    },
    listeningGuides: [
      {
        title: 'Raga Miyan ki Todi — Vilambit Ektaal & Drut Teentaal',
        duration: '28:10',
        focus: 'Experience how he stretches a single syllable across a slow 12-beat cycle before unleashing cascading Taans.',
        searchQuery: 'Pandit Bhimsen Joshi Miyan ki Todi'
      },
      {
        title: 'Raga Bhairavi — "Jo Bhaje Hari Ko Sada"',
        duration: '12:05',
        focus: 'His signature concert-closing Bhajan showcasing emotional warmth and effortless vocal command.',
        searchQuery: 'Pandit Bhimsen Joshi Jo Bhaje Hari Ko Sada'
      }
    ]
  },
  {
    id: 'faiyaz-khan',
    name: 'Ustad Faiyaz Khan',
    devanagari: 'उस्ताद फ़ैयाज़ खान',
    honorific: 'Aftab-e-Mausiqi • Agra Gharana Titan',
    lifespan: '1886 – 1950',
    tradition: 'Hindustani',
    instrument: 'Khayal & Dhrupad Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'Agra Gharana (Rangila)',
    timbre: 'vocal',
    accentColor: '#0284C7',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/faiyaz-khan.jpg',
    summary:
      'Hailed as "Aftab-e-Mausiqi" (The Sun of Music), the towering monarch of the Agra Gharana who bridged majestic Dhrupad Nom-Tom Alap with dramatic Khayal and heartfelt Thumri.',
    biography: [
      'Born in Sikandra near Agra three months after his father’s death, Faiyaz Khan was raised and rigorously trained until age twenty-five by his maternal grandfather Ghulam Abbas Khan and grand-uncle Kallan Khan in the Dhrupad, Dhamar, and Khayal traditions of the Agra-Rangila Gharana.',
      'Serving as court musician to Maharaja Sayajirao Gaekwad III of Baroda (who honored him as "Gyan Ratna"), he was later crowned "Aftab-e-Mausiqi" by the Maharaja of Mysore after a spellbinding court recital.',
      'A master composer under the pen name "Prem Piya," his commanding baritone voice, vigorous Bol-Bant rhythmic play, and deeply tender Bhairavi Thumris set the gold standard for 20th-century Hindustani vocalism.'
    ],
    milestones: [
      { year: '1908', event: 'Honored with a gold medal by the Maharaja of Mysore, who later bestowed the title "Aftab-e-Mausiqi".' },
      { year: '1912', event: 'Appointed court musician at Baroda under Maharaja Sayajirao Gaekwad III.' },
      { year: '1930s', event: 'Recorded landmark 78-rpm discs of Raga Jaijaiwanti, Darbari, and "Babul Mora" for HMV.' },
      { year: '1944', event: 'Headlined historic Bombay music conferences alongside Alladiya Khan and Kesarbai Kerkar.' }
    ],
    styleHallmarks: [
      {
        term: 'Nom-Tom Alap before Khayal',
        desc: 'Anchored his Khayal recitals with expansive, Dhrupad-rooted rhythmic syllable alap (Nom-Tom) exploring the deep Mandra Saptak.'
      },
      {
        term: 'Bol-Bant & Layakari',
        desc: 'Sculpted lyrical words into bold rhythmic designs against the tala cycle, creating dramatic tension and release on the Sam.'
      },
      {
        term: 'Pen Name "Prem Piya"',
        desc: 'Composed enduring classical bandishes and thumris still sung across nearly every Hindustani vocal gharana.'
      }
    ],
    lineage: {
      roots: 'Agra-Rangila Gharana (Lineage of Nayak Gopal & Khuda Baksh)',
      guru: 'Ustad Ghulam Abbas Khan & Ustad Kallan Khan',
      gurubhais: ['Ustad Vilayat Hussain Khan ("Pran Piya")'],
      disciples: ['Pandit S.N. Ratanjankar', 'Ustad Khadim Hussain Khan', 'Ustad Latafat Hussain Khan', 'Ustad Sharafat Hussain Khan', 'Dilip Chandra Vedi']
    },
    signatureRaga: {
      name: 'Raga Jaijaiwanti',
      devanagari: 'राग जयजयवंती',
      thaat: 'Khamaj Thaat',
      timeOfDay: 'Late Night (9 PM – 12 AM)',
      mood: 'Romantic, majestic, poignant, and expansive',
      aroha: ['S', 'R', 'G', 'm', 'P', 'N', "S'"],
      avaroha: ["S'", 'n', 'D', 'P', 'm', 'G', 'R', 'g', 'R', 'S'],
      pakad: ['R', 'g', 'R', 'S', 'N', 'D', 'P', 'R', 'G', 'm', 'P'],
      notesExplanation:
        'Distinguished by its tender chromatic contrast between Shuddha Ga and Komal Ga (via the iconic R–g–R–S glide) and both forms of Ni.'
    },
    signatureTaal: {
      name: 'Dhamar Taal (14 Beats)',
      divisions: '5 + 2 + 3 + 4 (Agra Dhrupad-Dhamar Cycle)',
      bols: ['Kat', 'Dhin', 'Ta', 'Dhin', 'Ta', 'Dha', 'Na', 'Ge', 'Tin', 'Ta', 'Tin', 'Ta', 'Ta', 'Na'],
      markers: ['Sam (X)', '2', '3', '4', '5', 'Tali (2)', '7', 'Khali (0)', '9', '10', 'Tali (3)', '12', '13', '14']
    },
    listeningGuides: [
      {
        title: 'Raga Jaijaiwanti — Nom-Tom Alap & Bandish ("More Mandir Aayo")',
        duration: '14:15',
        focus: 'Listen to his commanding, resonant Nom-Tom Alap opening and dramatic arrival on the Sam with full-throated Agra authority.',
        searchQuery: 'Ustad Faiyaz Khan Raga Jaijaiwanti'
      },
      {
        title: 'Raga Bhairavi Thumri — "Babul Mora Naihar Chhooto Jaye"',
        duration: '06:30',
        focus: 'An immortal archival recording showcasing how a Dhrupad giant could melt into devastating emotional delicacy.',
        searchQuery: 'Ustad Faiyaz Khan Babul Mora Bhairavi'
      }
    ]
  },
  {
    id: 'bismillah-khan',
    name: 'Ustad Bismillah Khan',
    devanagari: 'उस्ताद बिस्मिल्लाह खान',
    honorific: 'Bharat Ratna • Shehnai Maestro',
    lifespan: '1916 – 2006',
    tradition: 'Hindustani',
    instrument: 'Shehnai',
    instrumentFamily: 'Wind',
    gharana: 'Benares Gharana',
    timbre: 'bansuri',
    accentColor: '#16A34A',
    secondaryColor: '#D4A349',
    portraitSvgType: 'shehnai',
    customImage: '/portraits/bismillah-khan.jpg',
    summary:
      'The legendary Bharat Ratna laureate who elevated the ceremonial double-reed Shehnai to the heights of the classical concert stage and heralded India’s Independence at the Red Fort in 1947.',
    biography: [
      'Born Qamaruddin Khan in Dumraon, Bihar into a lineage of court shehnai players, he moved to Varanasi at age three to train under his maternal uncle Ali Baksh "Vilayatu," the official shehnai player of the Kashi Vishwanath Temple.',
      'Practicing for hours daily along the ghats of the Ganga, he achieved his national breakthrough at the 1937 All India Music Conference in Calcutta, winning three gold medals and proving the shehnai could express every classical nuance.',
      'On August 15, 1947, Jawaharlal Nehru invited him to play Raga Kafi from Delhi’s Red Fort as the Indian flag unfurled—a tradition that made his luminous, singing shehnai the unmistakable sound of independent India.'
    ],
    milestones: [
      { year: '1937', event: 'Won three gold medals at the All India Music Conference in Calcutta, launching Shehnai onto the classical stage.' },
      { year: '1947', event: 'Played Raga Kafi at Delhi’s Red Fort on August 15 to herald India’s Independence.' },
      { year: '1966', event: 'Captivated international audiences at the Edinburgh International Festival.' },
      { year: '2001', event: 'Conferred the Bharat Ratna—only the third classical musician after M.S. Subbulakshmi and Ravi Shankar.' }
    ],
    styleHallmarks: [
      {
        term: 'Gayaki Ang on Double Reed',
        desc: 'Mastered breath and lip pressure to make the piercing woodwind weep and glide with the suppleness of a Benares Thumri singer.'
      },
      {
        term: 'Ganga-Jamuni Cultural Harmony',
        desc: 'A devout Muslim who played daily at Kashi Vishwanath Temple and revered Goddess Saraswati, embodying Varanasi’s syncretic spirit.'
      },
      {
        term: 'Folk-Classical Benares Palette',
        desc: 'Wove regional Chaiti, Kajri, and Dhun melodies seamlessly into rigorous evening and morning ragas.'
      }
    ],
    lineage: {
      roots: 'Dumraon & Benares Temple Shehnai Tradition',
      guru: 'Ustad Ali Baksh "Vilayatu" Khan',
      gurubhais: ['Ustad Shamsuddin Khan'],
      disciples: ['Pandit S. Ballesh Bhajantri', 'Ustad Nayyar Hussain', 'Soma Ghosh', 'Fateh Ali Khan']
    },
    signatureRaga: {
      name: 'Raga Kafi',
      devanagari: 'राग काफी',
      thaat: 'Kafi Thaat',
      timeOfDay: 'Late Evening / Auspicious Occasions',
      mood: 'Festive, earthy, romantic, and deeply expressive',
      aroha: ['S', 'R', 'g', 'm', 'P', 'D', 'n', "S'"],
      avaroha: ["S'", 'n', 'D', 'P', 'm', 'g', 'R', 'S'],
      pakad: ['S', 'R', 'g', 'm', 'P', 'm', 'g', 'R', 'S'],
      notesExplanation:
        'The raga Ustad Bismillah Khan performed at the Red Fort on August 15, 1947; uses Komal Ga and Komal Ni for a warm, celebratory, folk-infused classical mood.'
    },
    signatureTaal: TEENTAAL,
    listeningGuides: [
      {
        title: 'Raga Kafi & Dhun — Red Fort Signature Shehnai Recital',
        duration: '16:20',
        focus: 'Notice how he bends microtones on the reed with continuous circular breathing while his accompanying drone shehnais create a radiant halo.',
        searchQuery: 'Ustad Bismillah Khan Raga Kafi shehnai'
      },
      {
        title: 'Raga Yaman & Benares Kajri — Live Concert',
        duration: '21:10',
        focus: 'Hear the seamless shift from serene classical alap into joyous monsoon Kajri folk rhythms of Varanasi.',
        searchQuery: 'Ustad Bismillah Khan Raga Yaman shehnai'
      }
    ]
  },
  {
    id: 'vishwa-mohan-bhatt',
    name: 'Pandit Vishwa Mohan Bhatt',
    devanagari: 'पंडित विश्व मोहन भट्ट',
    honorific: 'Padma Bhushan • Grammy Winner • Creator of Mohan Veena',
    lifespan: 'Born 1952',
    tradition: 'Hindustani',
    instrument: 'Mohan Veena',
    instrumentFamily: 'Strings',
    gharana: 'Maihar Gharana',
    timbre: 'sitar',
    accentColor: '#DB2777',
    secondaryColor: '#D4A349',
    portraitSvgType: 'mohan-veena',
    customImage: '/portraits/vishwa-mohan-bhatt.jpg',
    summary:
      'Inventor of the 20-string Mohan Veena—an Indianized archtop slide guitar—and Grammy-winning Maihar Gharana maestro celebrated worldwide for "A Meeting by the River".',
    biography: [
      'Born in Jaipur into a 300-year-old musical lineage, Vishwa Mohan Bhatt trained initially under his father Pandit Man Mohan Bhatt and elder brother Shashi Mohan Bhatt before becoming one of the foremost disciples of Pandit Ravi Shankar.',
      'Captivated by the expressive potential of the Western Hawaiian slide guitar, he completely redesigned the instrument—adding twelve sympathetic strings (Tarab), five drone strings (Chikari), and three melody strings to birth the Mohan Veena.',
      'In 1992 he improvised the transcendent acoustic album "A Meeting by the River" with American slide guitarist Ry Cooder in a single live session, winning the 1994 Grammy Award for Best World Music Album.'
    ],
    milestones: [
      { year: '1967', event: 'Designed and debuted the modified 20-string Mohan Veena for Hindustani classical ragas.' },
      { year: '1992', event: 'Recorded "A Meeting by the River" with Ry Cooder (won the 1994 Grammy Award).' },
      { year: '2002', event: 'Awarded the Padma Shri, followed by the Padma Bhushan in 2017.' },
      { year: '2004', event: 'Performed at Eric Clapton’s Crossroads Guitar Festival, bridging raga and blues slide traditions.' }
    ],
    styleHallmarks: [
      {
        term: 'Mohan Veena Architecture',
        desc: 'Fuses the vocal glides of a steel slide bar with the shimmering sympathetic resonance of sitar, sarod, and veena.'
      },
      {
        term: 'Tantrakari & Gayaki Synthesis',
        desc: 'Translates Maihar Gharana sitar strokes, Jhala cascades, and delicate vocal meends seamlessly onto slide guitar.'
      },
      {
        term: 'Global Roots Dialogues',
        desc: 'Pioneered acoustic meetings with blues, bluegrass, and desert musicians including Ry Cooder, Taj Mahal, and Béla Fleck.'
      }
    ],
    lineage: {
      roots: 'Maihar Gharana & Jaipur Bhatt Musical Lineage',
      guru: 'Pandit Ravi Shankar & Pandit Man Mohan Bhatt',
      gurubhais: ['Anoushka Shankar', 'Kartik Seshadri'],
      disciples: ['Salil Bhatt', 'Saurabh Bhatt', 'Pandit Krishna Mohan Bhatt']
    },
    signatureRaga: {
      name: 'Raga Desh',
      devanagari: 'राग देश',
      thaat: 'Khamaj Thaat',
      timeOfDay: 'Late Evening / Monsoon Season',
      mood: 'Romantic, patriotic, breezy, and luminous',
      aroha: ['S', 'R', 'm', 'P', 'N', "S'"],
      avaroha: ["S'", 'n', 'D', 'P', 'm', 'G', 'R', 'S'],
      pakad: ['R', 'm', 'P', 'N', "S'", 'R', 'n', 'D', 'P', 'm', 'G', 'R'],
      notesExplanation:
        'Uses Shuddha Ni in ascent and Komal Ni in descent, producing a nostalgic, rain-washed sweetness tailor-made for slide glides on the Mohan Veena.'
    },
    signatureTaal: TEENTAAL,
    listeningGuides: [
      {
        title: 'A Meeting by the River (1992) — with Ry Cooder',
        duration: '10:05',
        focus: 'Grammy-winning acoustic conversation where steel slide blues and Hindustani raga phrasing dissolve into one shared meditative river.',
        searchQuery: 'Vishwa Mohan Bhatt Ry Cooder A Meeting by the River'
      },
      {
        title: 'Raga Desh & Raga Maru Bihag — Solo Mohan Veena Recital',
        duration: '18:30',
        focus: 'Listen to the shimmering Tarab sympathetic strings ringing underneath crisp Chikari strokes during the climactic Jhala.',
        searchQuery: 'Pandit Vishwa Mohan Bhatt Raga Desh Mohan Veena'
      }
    ]
  },
  {
    id: 'amjad-ali-khan',
    name: 'Ustad Amjad Ali Khan',
    devanagari: 'उस्ताद अमजद अली खान',
    honorific: 'Padma Vibhushan • Sarod Samrat',
    lifespan: 'Born 1945',
    tradition: 'Hindustani',
    instrument: 'Sarod',
    instrumentFamily: 'Strings',
    gharana: 'Senia Bangash Gharana',
    timbre: 'sitar',
    accentColor: '#D4A349',
    secondaryColor: '#B45309',
    portraitSvgType: 'sarod',
    customImage: '/portraits/amjad-ali-khan.jpg',
    summary:
      'Sixth-generation custodian of the Senia Bangash lineage, renowned for singing through the fretless, steel-fingerboard Sarod with crystalline clarity and vocal grace.',
    biography: [
      'Born in Gwalior into a family that helped transform the Afghan folk Rabab into the modern concert Sarod, Amjad Ali Khan trained under his father, the legendary Ustad Hafiz Ali Khan.',
      'He gave his debut solo recital at age six and went on to redefine Sarod technique—producing clear, ringing single-note phrases without frets by sliding his fingernails across the polished steel plate.',
      'He has composed numerous new ragas dedicated to humanitarian figures and natural beauty, including Raga Priyadarshini and Raga Bapukauns.'
    ],
    milestones: [
      { year: '1951', event: 'Performed his debut solo Sarod recital at age six in Gwalior.' },
      { year: '1975', event: 'Awarded the Padma Shri, followed by Padma Bhushan (1991) and Padma Vibhushan (2001).' },
      { year: '2014', event: 'Performed at the Nobel Peace Prize Concert in Oslo.' }
    ],
    styleHallmarks: [
      {
        term: 'Ekahara Taan (Single-Stroke Runs)',
        desc: 'Executing rapid melodic runs with one plectrum stroke per note, mimicking the speed and clarity of vocal Khayal.'
      },
      {
        term: 'Fretless Precision',
        desc: 'Mastering microtonal glides on a smooth, fretless metal fingerboard using fingernails rather than fingertips.'
      },
      {
        term: 'Dhrupad & Khayal Balance',
        desc: 'Preserves the noble weight of ancestral Senia Dhrupad while embracing lyrical Khayal romanticism.'
      }
    ],
    lineage: {
      roots: 'Senia Bangash Gharana (Direct lineage from Tansen’s descendants)',
      guru: 'Ustad Hafiz Ali Khan',
      gurubhais: ['Rehmat Ali Khan', 'Mubarak Ali Khan'],
      disciples: ['Amaan Ali Bangash', 'Ayaan Ali Bangash', 'Biswajit Roy Chowdhury']
    },
    signatureRaga: {
      name: 'Raga Darbari Kanada',
      devanagari: 'राग दरबारी कान्हड़ा',
      thaat: 'Asavari Thaat',
      timeOfDay: 'Midnight (12 AM – 3 AM)',
      mood: 'Royal, solemn, meditative, deeply serious',
      aroha: ['S', 'R', 'g', 'm', 'P', 'd', 'n', "S'"],
      avaroha: ["S'", 'd', 'n', 'P', 'm', 'P', 'g', 'm', 'R', 'S'],
      pakad: ['g', 'm', 'R', 'S', 'd', 'n', 'S'],
      notesExplanation:
        'Attributed to Miyan Tansen in Emperor Akbar’s court; distinguished by a slow, oscillating Andolan (vibrato) on Komal Ga and Komal Dha.'
    },
    signatureTaal: TEENTAAL,
    listeningGuides: [
      {
        title: 'Raga Darbari Kanada — Alap & Gat',
        duration: '24:30',
        focus: 'Listen to the deep, resonant oscillation on Komal Gandhar in the lower register of the Sarod.',
        searchQuery: 'Ustad Amjad Ali Khan Raga Darbari Kanada'
      },
      {
        title: 'Raga Rageshree — Live Recital',
        duration: '19:15',
        focus: 'Hear the bright, joyful interplay between the main melody strings and rhythmic Chikari drone strings.',
        searchQuery: 'Ustad Amjad Ali Khan Raga Rageshree'
      }
    ]
  },
  {
    id: 'ms-subbulakshmi',
    name: 'M.S. Subbulakshmi',
    devanagari: 'एम. एस. सुब्बुलक्ष्मी',
    honorific: 'Bharat Ratna • Queen of Carnatic Music',
    lifespan: '1916 – 2004',
    tradition: 'Carnatic',
    instrument: 'Carnatic Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'Carnatic Tradition (Semmangudi Bani)',
    timbre: 'vocal',
    accentColor: '#E07A2B',
    secondaryColor: '#991B1B',
    portraitSvgType: 'vocal',
    customImage: '/portraits/ms-subbulakshmi.jpg',
    summary:
      'The first musician ever awarded the Bharat Ratna, revered across India and at the United Nations for her luminous soprano voice, impeccable diction, and spiritual radiance.',
    biography: [
      'Born in Madurai into a family of musicians—her mother Shanmukhavadivu Ammal was a distinguished Veena player—Subbulakshmi recorded her first disc at age ten.',
      'She honed her classical artistry under Semmangudi Srinivasa Iyer and Musiri Subramania Iyer, mastering complex Carnatic Ragam-Tanam-Pallavi structures alongside compositions of the Carnatic Trinity (Tyagaraja, Muthuswami Dikshitar, Syama Sastri).',
      'In 1966, she became the first Indian artist to perform at the United Nations General Assembly, captivating global audiences with her multilingual devotional repertoire.'
    ],
    milestones: [
      { year: '1926', event: 'Recorded her debut gramophone disc at age ten in Madras.' },
      { year: '1966', event: 'Became the first Indian musician to perform at the United Nations General Assembly.' },
      { year: '1974', event: 'First Indian musician to receive the Ramon Magsaysay Award.' },
      { year: '1998', event: 'First musician ever awarded the Bharat Ratna.' }
    ],
    styleHallmarks: [
      {
        term: 'Bhava & Sahitya Purity',
        desc: 'Crystal-clear pronunciation of Sanskrit, Tamil, Telugu, and Hindi lyrics so every word carries spiritual meaning.'
      },
      {
        term: 'Gamaka Precision',
        desc: 'Fluid, effortless Carnatic ornamentation that seamlessly links notes without harshness.'
      },
      {
        term: 'Ragam-Tanam-Pallavi Mastery',
        desc: 'Commanded the most demanding improvisational architecture in South Indian classical music.'
      }
    ],
    lineage: {
      roots: 'Saint Tyagaraja & Madurai Traditional Bani',
      guru: 'Semmangudi Srinivasa Iyer & Shanmukhavadivu Ammal',
      gurubhais: ['T.M. Thiagarajan', 'P.S. Narayanaswamy'],
      disciples: ['Radha Viswanathan', 'Gowri Ramnarayan']
    },
    signatureRaga: {
      name: 'Raga Shankarabharanam',
      devanagari: 'राग शंकराभरणम्',
      thaat: '29th Melakarta (Equivalent to Bilawal)',
      timeOfDay: 'All Times / Evening Auspicious Raga',
      mood: 'Majestic, auspicious, joyful, bright',
      aroha: ['S', 'R', 'G', 'm', 'P', 'D', 'N', "S'"],
      avaroha: ["S'", 'N', 'D', 'P', 'm', 'G', 'R', 'S'],
      pakad: ['P', 'D', 'N', "S'", 'R', 'G', 'm', 'P'],
      notesExplanation:
        'A foundational Melakarta raga of Carnatic music; while its notes match the major scale, Carnatic Gamakas give each note distinct curves.'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Kurai Onrum Illai (Ragamalika)',
        duration: '07:45',
        focus: 'Notice how seamlessly she transitions across multiple ragas (Sivaranjani, Kapi, Sindhubhairavi) as the emotional mood of the Tamil verse shifts.',
        searchQuery: 'MS Subbulakshmi Kurai Onrum Illai'
      },
      {
        title: 'Bhaja Govindam & Sri Venkateswara Suprabhatam',
        duration: '15:10',
        focus: 'Listen to the serene resonance and pure alignment with the Tanpura drone that became a daily morning ritual across millions of Indian homes.',
        searchQuery: 'MS Subbulakshmi Bhaja Govindam'
      }
    ]
  },
  {
    id: 'veena-dhanammal',
    name: 'Veena Dhanammal',
    devanagari: 'वीणा धनम्माल',
    honorific: 'Matriarch of the Dhanammal Bani • Saraswati Veena',
    lifespan: '1867 – 1938',
    tradition: 'Carnatic',
    instrument: 'Saraswati Veena',
    instrumentFamily: 'Strings',
    gharana: 'Veena Dhanammal Bani',
    timbre: 'sitar',
    accentColor: '#84CC16',
    secondaryColor: '#D4A349',
    portraitSvgType: 'veena',
    customImage: '/portraits/veena-dhanammal.jpg',
    summary:
      'The revered matriarch of Carnatic aesthetic refinement whose intimate Friday evening chambers in George Town, Madras drew the greatest vidwans of South India to absorb her unhurried, deeply lyrical Veena and Padam tradition.',
    biography: [
      'Born into a distinguished matrilineal Thanjavur court lineage of musicians and dancers, Dhanammal absorbed the compositions of Syama Sastri from her mother Sundarammal and grandmother Kamakshi, and mastered nearly 200 pristine Muthuswami Dikshitar kritis under Sathanur Panchanada Iyer.',
      'Rejecting loud concert halls and flamboyant virtuosity, she played the Saraswati Veena without metal plectrums—using her bare fingernails—creating an extraordinarily intimate, whisper-soft chamber aesthetic called the Dhanammal Bani.',
      'Even giants like Nadaswaram legend T.N. Rajarathnam Pillai hailed her as their final guru in musical refinement, and her descendants—including Bharatanatyam icon T. Balasaraswati, vocalists T. Brinda and T. Muktha, and flautist T. Viswanathan—carried her legacy worldwide.'
    ],
    milestones: [
      { year: '1880s', event: 'Trained in the direct Muthuswami Dikshitar lineage under Sathanur Panchanada Iyer.' },
      { year: '1900s', event: 'Her weekly Friday chamber recitals in Madras became a pilgrimage for Carnatic connoisseurs and maestros.' },
      { year: '1930s', event: 'Left behind precious archival gramophone recordings of Begada, Huseni, and classical Padams before losing her sight.' }
    ],
    styleHallmarks: [
      {
        term: 'Bare-Finger Veena Intimacy',
        desc: 'Played without metal meetus (picks), yielding velvety resonance and delicate microtonal gamakas that mirrored subtle human breath.'
      },
      {
        term: 'Custodian of Padams & Javalis',
        desc: 'Preserved an unmatched treasury of Kshetrayya Padams, Trinity Kritis, and Thanjavur Varnams in slow, meditative tempo.'
      },
      {
        term: 'Sangeeta Parampara',
        desc: 'Anchored a multi-generational family dynasty spanning Bharatanatyam (Balasaraswati), Vocal (Brinda–Muktha), and Flute (T. Viswanathan).'
      }
    ],
    lineage: {
      roots: 'Thanjavur Court Tradition & Muthuswami Dikshitar Lineage',
      guru: 'Sathanur Panchanada Iyer & Kamakshi Ammal',
      gurubhais: ['Tirukkodikaval Krishna Iyer', 'Tiruppamburam Natarajasundaram Pillai'],
      disciples: ['T. Balasaraswati', 'T. Brinda', 'T. Muktha', 'T. Viswanathan', 'T.N. Rajarathnam Pillai']
    },
    signatureRaga: {
      name: 'Raga Kambhoji',
      devanagari: 'राग कांभोजी',
      thaat: '28th Melakarta Janya (Harikambhoji)',
      timeOfDay: 'Evening / Majestic Concert Centerpiece',
      mood: 'Regal, deeply lyrical, serene, and auspicious',
      aroha: ['S', 'R', 'G', 'm', 'P', 'D', "S'"],
      avaroha: ["S'", 'n', 'D', 'P', 'm', 'G', 'R', 'S'],
      pakad: ['P', 'D', "S'", 'n', 'D', 'P', 'm', 'G', 'R', 'S'],
      notesExplanation:
        'Omits Ni in ascent while embracing Komal Ni in descent; celebrated for expansive, graceful glides on Gandhara and Dhaivata.'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Archival Veena Recordings — Raga Begada & Raga Kambhoji',
        duration: '09:30',
        focus: 'Listen through the vintage 1930s shellac warmth to hear the exquisite, unhurried phrasing and delicate gamakas of her bare-fingered Veena.',
        searchQuery: 'Veena Dhanammal archival recording Begada'
      },
      {
        title: 'Dhanammal Bani Legacy — T. Brinda & T. Muktha Padams',
        duration: '14:20',
        focus: 'Hear how her granddaughters preserved her chamber lyricism and signature slow-tempo emotional depth in vocal form.',
        searchQuery: 'Veena Dhanammal Bani T Brinda T Muktha'
      }
    ]
  },
  {
    id: 'gn-balasubramaniam',
    name: 'G.N. Balasubramaniam',
    devanagari: 'जी. एन. बालसुब्रमण्यम',
    honorific: 'Sangita Kalanidhi • Architect of the GNB Bani',
    lifespan: '1910 – 1965',
    tradition: 'Carnatic',
    instrument: 'Carnatic Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'GNB Bani (Carnatic)',
    timbre: 'vocal',
    accentColor: '#10B981',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/gn-balasubramaniam.jpg',
    summary:
      'Popularly known as GNB, the charismatic Carnatic revolutionary, English Literature scholar, and composer of over 250 kritis whose lightning Brigas and thrilling modern concert style birthed the GNB Bani.',
    biography: [
      'Born in Gudalur near Mayiladuthurai, GNB earned an honors degree in English Literature from Madras Christian College while immersing himself in Carnatic music under Tiger Varadachariar and adopting Ariyakudi Ramanuja Iyengar as his Manasika (mental) Guru.',
      'Making his debut at age eighteen in 1928, his vibrant, resonant voice, razor-sharp intellect, and electric stage presence transformed Carnatic concerts—introducing dazzling rapid vocal flourishes (Brigas) inspired by the Nadaswaram.',
      'He composed over 250 luminous kritis in Sanskrit, Telugu, and Tamil, mentored an extraordinary galaxy of disciples led by M.L. Vasanthakumari, and was awarded the coveted Sangita Kalanidhi in 1958.'
    ],
    milestones: [
      { year: '1928', event: 'Made a sensational debut concert at Kapaleeswarar Temple, Mylapore at age eighteen.' },
      { year: '1940', event: 'Starred opposite M.S. Subbulakshmi in the landmark Tamil musical film "Sakuntalai".' },
      { year: '1958', event: 'Conferred the Sangita Kalanidhi by the Madras Music Academy.' },
      { year: '1964', event: 'Appointed Principal of the Swathi Thirunal College of Music in Thiruvananthapuram.' }
    ],
    styleHallmarks: [
      {
        term: 'Dazzling Briga Precision',
        desc: 'Executed rapid, cascading note clusters with crystal clarity, injecting exhilarating kinetic energy into Carnatic alapanas.'
      },
      {
        term: 'Intellectual Kalpanaswara Architecture',
        desc: 'Crafted thrilling rhythmic patterns and off-beat Eduppu (take-off points) in brisk, gripping Madhyamakala tempos.'
      },
      {
        term: 'Prolific Vaggeyakara (Composer)',
        desc: 'Composed over 250 enduring kritis including "Ranjani Niranjani", "Saraswati Namostute", and "Vara Vallabha Ramana".'
      }
    ],
    lineage: {
      roots: 'Modern Madras Concert Tradition & Ariyakudi Inspiration',
      guru: 'Tiger Varadachariar & Ariyakudi Ramanuja Iyengar (Manasika Guru)',
      gurubhais: ['Madurai Mani Iyer (Contemporary)', 'Semmangudi Srinivasa Iyer (Contemporary)'],
      disciples: ['M.L. Vasanthakumari', 'S. Kalyanaraman', 'Trichur V. Ramachandran', 'T.R. Balasubramaniam', 'Radha–Jayalakshmi']
    },
    signatureRaga: {
      name: 'Raga Kalyani',
      devanagari: 'राग कल्याणी',
      thaat: '65th Melakarta (Equivalent to Yaman)',
      timeOfDay: 'Evening / Auspicious Main Concert Raga',
      mood: 'Radiant, jubilant, grand, and triumphant',
      aroha: ['S', 'R', 'G', 'M', 'P', 'D', 'N', "S'"],
      avaroha: ["S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
      pakad: ['G', 'M', 'D', 'N', "S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
      notesExplanation:
        'A grand 65th Melakarta raga using Prati Madhyamam (Tivra Ma); GNB was famous for sweeping, luminous Kalyani alapanas full of sparkling Brigas.'
    },
    signatureTaal: {
      name: 'Rupaka Taalam (6 Beats)',
      divisions: '2 + 4 (Drutam + Laghu Cycle)',
      bols: ['Ta', 'Ka', 'Dhi', 'Mi', 'Ta', 'Ka'],
      markers: ['Sam (X)', '2', 'Tali (2)', '4', '5', '6']
    },
    listeningGuides: [
      {
        title: 'Raga Kalyani — Alapana & Vasudevayani (with Palghat Mani Iyer)',
        duration: '19:45',
        focus: 'Listen to the electric interplay between GNB’s swift vocal brigas and Palghat Mani Iyer’s incisive mridangam anticipation.',
        searchQuery: 'GN Balasubramaniam Raga Kalyani Palghat Mani Iyer'
      },
      {
        title: 'Svaminatha Paripalaya (Raga Nattai) & Dikshitar Kritis',
        duration: '11:20',
        focus: 'Hear the authoritative, brisk Madhyamakala pacing that became the template for modern Carnatic performances of this masterpiece.',
        searchQuery: 'GN Balasubramaniam Svaminatha Paripalaya Nattai'
      }
    ]
  },
  {
    id: 'ml-vasanthakumari',
    name: 'M.L. Vasanthakumari',
    devanagari: 'एम. एल. वसंतकुमारी',
    honorific: 'Padma Bhushan • Sangita Kalanidhi • Female Trinity of Carnatic',
    lifespan: '1928 – 1990',
    tradition: 'Carnatic',
    instrument: 'Carnatic Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'GNB Bani (Carnatic)',
    timbre: 'vocal',
    accentColor: '#0EA5E9',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/ml-vasanthakumari.jpg',
    summary:
      'Revered alongside M.S. Subbulakshmi and D.K. Pattammal as the "Female Trinity of Carnatic Music," MLV was the prime torchbearer of the GNB Bani, famed for cerebral Ragam-Tanam-Pallavis and popularizing Purandaradasa’s compositions.',
    biography: [
      'Born Madras Lalithangi Vasanthakumari to musician parents Kuthanur Ayyaswami Iyer and Lalithangi, she initially planned to study medicine before her prodigious vocal talent drew the mentorship of G.N. Balasubramaniam.',
      'As GNB’s foremost disciple, she infused his electrifying Briga technique with soaring emotional warmth and intellectual rigor—becoming the youngest woman ever to receive the Madras Music Academy’s Sangita Kalanidhi at age forty-nine.',
      'Equally beloved for bringing rare classical ragas into Tamil cinema and championing the Kannada devotional compositions of Saint Purandaradasa, she left a vast teaching legacy led by Sudha Raghunathan and violinist A. Kanyakumari.'
    ],
    milestones: [
      { year: '1942', event: 'Began intensive training under G.N. Balasubramaniam and emerged as a leading concert star.' },
      { year: '1967', event: 'Honored with the Padma Bhushan by the Government of India.' },
      { year: '1970', event: 'Received the Sangeet Natak Akademi Award for Carnatic Vocal Music.' },
      { year: '1977', event: 'Conferred the Sangita Kalanidhi—the youngest woman ever to receive the honor.' }
    ],
    styleHallmarks: [
      {
        term: 'Cerebral Ragam-Tanam-Pallavi (RTP)',
        desc: 'Mastered complex mathematical Pallavis and intricate Ragamalika swara garlands with effortless spontaneity.'
      },
      {
        term: 'Haridasa & Purandaradasa Revival',
        desc: 'Transformed Kannada Devarnamas ("Venkatachala Nilayam", "Krishna Nee Begane Baro") into beloved concert staples.'
      },
      {
        term: 'GNB Briga & Raga Fluidity',
        desc: 'Combined lightning-swift vocal agility with luminous clarity across all three octaves.'
      }
    ],
    lineage: {
      roots: 'GNB Bani & Madras Classical Vocal Tradition',
      guru: 'G.N. Balasubramaniam & Lalithangi',
      gurubhais: ['S. Kalyanaraman', 'Trichur V. Ramachandran', 'Radha–Jayalakshmi'],
      disciples: ['Sudha Raghunathan', 'A. Kanyakumari', 'Charumathi Ramachandran', 'Srividya', 'Yogam Santhanam']
    },
    signatureRaga: {
      name: 'Raga Hindolam',
      devanagari: 'राग हिंदोलम्',
      thaat: '20th Melakarta Janya (Pentatonic / Equivalent to Malkauns)',
      timeOfDay: 'Evening / Night Concert Favorite',
      mood: 'Soulful, serene, devotional, and deeply resonant',
      aroha: ['S', 'g', 'm', 'd', 'n', "S'"],
      avaroha: ["S'", 'n', 'd', 'm', 'g', 'S'],
      pakad: ['g', 'm', 'd', 'n', 'd', 'm', 'g', 'S'],
      notesExplanation:
        'A haunting five-note raga omitting Rishabha (Re) and Panchama (Pa); MLV’s soaring renditions of Hindolam showcase both emotional depth and nimble brigas.'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Raga Hindolam — "Samajavaragamana" & Kalpanaswaras',
        duration: '12:30',
        focus: 'Notice the effortless elasticity of her voice as she glides across the pentatonic intervals and builds sparkling rhythmic swaras.',
        searchQuery: 'ML Vasanthakumari Hindolam Samajavaragamana'
      },
      {
        title: 'Purandaradasa Devarnama — "Venkatachala Nilayam" (Raga Sindhubhairavi)',
        duration: '08:15',
        focus: 'One of her signature devotional gems showcasing heartfelt Bhava and crystalline Kannada diction.',
        searchQuery: 'ML Vasanthakumari Venkatachala Nilayam'
      }
    ]
  },
  {
    id: 'chembai-vaidyanatha',
    name: 'Chembai Vaidyanatha Bhagavathar',
    devanagari: 'चेम्बई वैद्यनाथ भागवतर',
    honorific: 'Padma Bhushan • Gayana Gandharva • Sangita Kalanidhi',
    lifespan: '1896 – 1974',
    tradition: 'Carnatic',
    instrument: 'Carnatic Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'Chembai Bani (Palakkad Carnatic)',
    timbre: 'vocal',
    accentColor: '#38BDF8',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/chembai-vaidyanatha.jpg',
    summary:
      'A towering force of 20th-century Carnatic music revered for his booming, open-throated voice, unshakeable rhythmic command, and generous mentorship of legends from Palghat Mani Iyer to K.J. Yesudas.',
    biography: [
      'Born on Janmashtami in 1896 into a five-generation musical family from Chembai near Palakkad, Kerala, Vaidyanatha began learning Carnatic vocal music at age three from his father Anantha Bhagavathar and debuted publicly at age nine.',
      'Before the era of concert microphones, Chembai’s majestic, ringing baritone carried effortlessly across packed sabhas. He became synonymous with opening recitals with Muthuswami Dikshitar’s "Vatapi Ganapatim Bhaje" in Raga Hamsadhwani.',
      'More than a superstar vocalist, Chembai was Carnatic music’s greatest talent-spotter and patron—championing young accompanists like Palghat Mani Iyer, Lalgudi Jayaraman, and L. Subramaniam, and nurturing disciples like Dr. K.J. Yesudas and T.V. Gopalakrishnan.'
    ],
    milestones: [
      { year: '1904', event: 'Gave his debut public concert at age nine in Palakkad.' },
      { year: '1924', event: 'Introduced a 12-year-old Palghat Mani Iyer on the Madras concert stage, transforming Mridangam history.' },
      { year: '1951', event: 'Conferred the Sangita Kalanidhi by the Madras Music Academy.' },
      { year: '1973', event: 'Awarded the Padma Bhushan; honored annually by the Guruvayur Chembai Sangeetholsavam.' }
    ],
    styleHallmarks: [
      {
        term: 'Gaambhiryam (Majestic Open Voice)',
        desc: 'Full-throated, resonant voice production radiating joyous energy and unmistakable tonal authority.'
      },
      {
        term: 'Mastery of Kalapramana & Katri Swaras',
        desc: 'Rock-solid rhythmic anchor capable of launching fiery Niraval and Swaraprastara from any syllable in a kriti.'
      },
      {
        term: 'Mentor to Generations',
        desc: 'Personally groomed K.J. Yesudas and T.V. Gopalakrishnan while giving career-defining stage breaks to Carnatic’s greatest instrumentalists.'
      }
    ],
    lineage: {
      roots: 'Palakkad & Thanjavur Carnatic Vocal Lineage',
      guru: 'Anantha Bhagavathar (Father)',
      gurubhais: ['Chembai Subramania Bhagavathar'],
      disciples: ['Dr. K.J. Yesudas', 'T.V. Gopalakrishnan', 'P. Leela', 'Jaya–Vijayan', 'V.V. Subramaniam']
    },
    signatureRaga: {
      name: 'Raga Hamsadhwani',
      devanagari: 'राग हंसध्वनि',
      thaat: '29th Melakarta Janya (Pentatonic)',
      timeOfDay: 'Evening / Auspicious Concert Opener',
      mood: 'Jubilant, invigorating, devotional, and grand',
      aroha: ['S', 'R', 'G', 'P', 'N', "S'"],
      avaroha: ["S'", 'N', 'P', 'G', 'R', 'S'],
      pakad: ['G', 'P', 'N', "S'", 'R', 'N', 'P', 'G', 'R', 'S'],
      notesExplanation:
        'A radiant five-note raga created by Ramaswami Dikshitar; Chembai’s thunderous rendition of "Vatapi Ganapatim Bhaje" in Hamsadhwani became his immortal concert signature.'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Vatapi Ganapatim Bhaje (Raga Hamsadhwani) — with Palghat Mani Iyer',
        duration: '14:10',
        focus: 'Hear his exuberant vocal power, razor-sharp rhythmic swaras, and warm onstage rapport with Palghat Mani Iyer.',
        searchQuery: 'Chembai Vaidyanatha Bhagavathar Vatapi Ganapatim'
      },
      {
        title: 'Rakshamam Sharanagatam (Raga Nattakurinji) & Pavana Guru',
        duration: '12:40',
        focus: 'Compositions he immortalized through decades of heartfelt Guruvayur Temple devotion.',
        searchQuery: 'Chembai Vaidyanatha Bhagavathar Rakshamam Pavana Guru'
      }
    ]
  },
  {
    id: 'palghat-mani-iyer',
    name: 'Palghat Mani Iyer',
    devanagari: 'पालघाट मणि अय्यर',
    honorific: 'Padma Bhushan • Sangita Kalanidhi • Mridangam Legend',
    lifespan: '1912 – 1981',
    tradition: 'Carnatic',
    instrument: 'Mridangam',
    instrumentFamily: 'Percussion',
    gharana: 'Palghat & Thanjavur Mridangam Bani',
    timbre: 'percussion',
    accentColor: '#3B82F6',
    secondaryColor: '#D4A349',
    portraitSvgType: 'mridangam',
    customImage: '/portraits/palghat-mani-iyer.jpg',
    summary:
      'The first percussionist ever honored with the Sangita Kalanidhi and Padma Bhushan, who revolutionized Carnatic Mridangam accompaniment into an expressive melodic partner to the soloist.',
    biography: [
      'Born in Pazhayannur near Palghat, Kerala, Mani Iyer began learning mridangam from Chathapuram Subba Iyer before entering deep gurukula training under the legendary Thanjavur Vaidyanatha Iyer.',
      'At age twelve, Chembai Vaidyanatha Bhagavathar invited him to perform in Madras—igniting a meteoric career in which Mani Iyer elevated the mridangam from a time-keeping backdrop into an equal conversational force alongside Ariyakudi, GNB, Chembai, and M.S. Subbulakshmi.',
      'An expert craftsman who also refined the physical construction and tuning of the mridangam, he is revered alongside Palani Subramaniam Pillai and C.S. Murugabhoopathy as the "Holy Trinity of Mridangam".'
    ],
    milestones: [
      { year: '1924', event: 'Made his breakthrough Madras debut at age twelve accompanying Chembai Vaidyanatha Bhagavathar.' },
      { year: '1956', event: 'Received the Sangeet Natak Akademi Award for Mridangam.' },
      { year: '1966', event: 'Became the first mridangist in history conferred the Sangita Kalanidhi.' },
      { year: '1971', event: 'First mridangam maestro awarded the Padma Bhushan.' }
    ],
    styleHallmarks: [
      {
        term: 'Sarvalaghu & Melodic Mirroring',
        desc: 'Matched every melodic stress, pause, and gamaka of the vocalist rather than playing mechanical patterns.'
      },
      {
        term: 'Sculpted Tani Avartanam (Percussion Solo)',
        desc: 'Elevated the solo percussion interlude into a thrilling architectural climax of mathematical Korvais and tonal shading.'
      },
      {
        term: 'Acoustic Drum Craftsmanship',
        desc: 'Perfected the layered black syahi (karanai) and leather tensioning to produce a rich, singing pitch aligned to the tonic Sa.'
      }
    ],
    lineage: {
      roots: 'Thanjavur & Palghat Mridangam Parampara',
      guru: 'Thanjavur Vaidyanatha Iyer & Chathapuram Subba Iyer',
      gurubhais: ['T.K. Murthy'],
      disciples: ['Palghat R. Raghu', 'Umayalpuram K. Sivaraman', 'T.R. Rajamani', 'Kamalakar Rao']
    },
    signatureRaga: {
      name: 'Raga Kalyani',
      devanagari: 'राग कल्याणी',
      thaat: '65th Melakarta (Carnatic Concert Pillar)',
      timeOfDay: 'Evening Concert Main Piece',
      mood: 'Auspicious, vibrant, and architecturally grand',
      aroha: ['S', 'R', 'G', 'M', 'P', 'D', 'N', "S'"],
      avaroha: ["S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
      pakad: ['G', 'M', 'D', 'N', "S'", 'D', 'P', 'M', 'G', 'R', 'S'],
      notesExplanation:
        'A favorite concert centerpiece for Mani Iyer’s grand Tani Avartanam solos; the Mridangam’s right head is tuned precisely to the tonic Sa of the ensemble.'
    },
    signatureTaal: {
      name: 'Misra Chapu (7 Beats)',
      divisions: '3 + 2 + 2 (Asymmetric Carnatic Cycle)',
      bols: ['Ta', 'Ki', 'Ta', 'Ta', 'Ka', 'Dhi', 'Mi'],
      markers: ['Sam (X)', '2', '3', 'Tali (2)', '5', 'Tali (3)', '7']
    },
    listeningGuides: [
      {
        title: 'Layavinyasam — Solo Mridangam Tani Avartanam',
        duration: '15:25',
        focus: 'Hear his uncanny sense of space, silence, and thunderous bass-head Gumki accents resolving crisply on the eduppu.',
        searchQuery: 'Palghat Mani Iyer mridangam solo Tani Avartanam'
      },
      {
        title: 'Live Accompaniment with Chembai & G.N. Balasubramaniam',
        duration: '18:00',
        focus: 'Listen to how his strokes shadow every lyrical phrase of the singer like a second musical voice.',
        searchQuery: 'Palghat Mani Iyer Chembai GNB live'
      }
    ]
  },
  {
    id: 'tr-mahalingam',
    name: 'T.R. Mahalingam ("Flute Mali")',
    devanagari: 'टी. आर. महालिंगम (माली)',
    honorific: 'Child Prodigy • Architect of the Modern Carnatic Flute',
    lifespan: '1926 – 1986',
    tradition: 'Carnatic',
    instrument: 'Venu (Carnatic Flute)',
    instrumentFamily: 'Wind',
    gharana: 'Mali Bani (Carnatic Flute)',
    timbre: 'bansuri',
    accentColor: '#06B6D4',
    secondaryColor: '#D4A349',
    portraitSvgType: 'bansuri',
    customImage: '/portraits/tr-mahalingam.jpg',
    summary:
      'The maverick child prodigy affectionately called "Flute Mali" who redesigned the Carnatic bamboo flute and invented the vocal-like cross-fingering technique that every South Indian flautist follows today.',
    biography: [
      'Born in Thiruvidaimarudur in Thanjavur district, five-year-old Mahalingam secretly picked up a bamboo flute against his father’s wishes and taught himself to play the formidable Bhairavi Varnam "Viriboni" in three speeds entirely by ear.',
      'Before Mali, Carnatic flute playing was crisp and staccato; critics doubted bamboo could express deep vocal Gamakas. Mali engineered thicker-walled flutes with smaller holes and an eighth finger hole, combining subtle head tilts and half-hole fingering to make bamboo sing like a voice.',
      'Fiercely independent and disdainful of accolades—he famously declined the Padma Bhushan in 1986—he transformed Carnatic wind music forever, passing his techniques to prime disciple N. Ramani and generations of flautists.'
    ],
    milestones: [
      { year: '1933', event: 'Amazed Madras vidwans with his debut concert at age seven, performing complex ragas effortlessly.' },
      { year: '1940s', event: 'Pioneered the thicker-walled 8-hole Carnatic Venu and vocal "Parur/Mali" blowing technique.' },
      { year: '1961', event: 'Delivered a legendary, deeply meditative Raga Todi Ragam-Tanam-Pallavi at the Madras Music Academy.' },
      { year: '1986', event: 'Offered the Padma Bhushan shortly before his passing, which the fiercely independent artist declined.' }
    ],
    styleHallmarks: [
      {
        term: 'Vocal-Style Gamakas on Bamboo',
        desc: 'Used microtonal half-holing and subtle embouchure head angles to seamlessly bend notes across the ga–ma break.'
      },
      {
        term: '8-Hole Venu Redesign',
        desc: 'Adopted thicker bamboo and smaller finger holes to achieve a warm, deeply resonant lower-octave tone.'
      },
      {
        term: 'Unpredictable Genius & Pauses',
        desc: 'Wove dramatic silences and startling rhythmic phrasing into deeply meditative alapanas.'
      }
    ],
    lineage: {
      roots: 'Thanjavur Carnatic Tradition (Revolutionized Sarabha Sastri Lineage)',
      guru: 'Self-Taught Flute Prodigy (Early Vocal from Gopala Iyer)',
      gurubhais: ['Independent Pioneer'],
      disciples: ['N. Ramani', 'T.S. Sankaran', 'B.N. Suresh', 'Dindigul S.P. Natarajan', 'N. Kesi']
    },
    signatureRaga: {
      name: 'Raga Kharaharapriya',
      devanagari: 'राग खरहरप्रिया',
      thaat: '22nd Melakarta (Equivalent to Kafi)',
      timeOfDay: 'Evening / Deep Concert Alapana',
      mood: 'Compassionate, rich, soulful, and expansive',
      aroha: ['S', 'R', 'g', 'm', 'P', 'D', 'n', "S'"],
      avaroha: ["S'", 'n', 'D', 'P', 'm', 'g', 'R', 'S'],
      pakad: ['R', 'g', 'm', 'P', 'D', 'n', 'D', 'P', 'm', 'g', 'R', 'S'],
      notesExplanation:
        'A deeply expressive 22nd Melakarta raga brimming with subtle microtonal curves on Komal Ga and Komal Ni—showcasing Mali’s unmatched breath and half-hole control.'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: '1961 Music Academy Concert — Raga Todi Ragam-Tanam-Pallavi',
        duration: '24:00',
        focus: 'A treasured archival concert displaying Mali’s deeply meditative alapana and astonishing breath phrasing.',
        searchQuery: 'TR Mahalingam Flute Mali Music Academy 1961 Todi'
      },
      {
        title: '1959 AIR Concert — Raga Kapi & Raga Kharaharapriya',
        duration: '19:15',
        focus: 'Hear the warm, velvety timbre of his redesigned thicker-walled Carnatic flute gliding effortlessly like a human voice.',
        searchQuery: 'TR Mahalingam 1959 AIR concert flute'
      }
    ]
  },
  {
    id: 'm-balamuralikrishna',
    name: 'Dr. M. Balamuralikrishna',
    devanagari: 'डॉ. एम. बालमुरलीकृष्ण',
    honorific: 'Padma Vibhushan • Sangita Kalanidhi • Vaggeyakara',
    lifespan: '1930 – 2016',
    tradition: 'Carnatic',
    instrument: 'Carnatic Vocal & Composer',
    instrumentFamily: 'Vocal',
    gharana: 'Saint Tyagaraja Shishya Parampara',
    timbre: 'vocal',
    accentColor: '#F43F5E',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/m-balamuralikrishna.jpg',
    summary:
      'A Renaissance genius of Carnatic music who debuted at age eight, composed over 400 works across all 72 Melakarta ragas, invented three- and four-note ragas, and mastered voice, viola, violin, and mridangam.',
    biography: [
      'Born in Sankaraguptam, Andhra Pradesh, Muralikrishna studied under Parupalli Ramakrishnayya Pantulu—a direct fourth-generation disciple of Saint Tyagaraja. After his astonishing debut concert at age eight, Harikatha exponent Musunuri Suryanarayana Murty gave him the prefix "Bala" (child).',
      'By age fifteen he had composed original kritis in all 72 fundamental Melakarta ragas ("Janaka Raga Manjari"). Refusing to accept the old rule that a raga requires at least five notes, he invented haunting four-note ragas like Mahati and Lavangi and three-note ragas like Sarvasri.',
      'A brilliant multi-instrumentalist who introduced the Western viola to Carnatic concerts, he also pioneered the "Mukhi" tala system, composed for cinema (including the first Sanskrit film "Adi Shankaracharya"), and received the Padma Vibhushan and France’s Ordre des Arts et des Lettres.'
    ],
    milestones: [
      { year: '1938', event: 'Gave his debut full-length Carnatic concert at age eight at Vijayawada.' },
      { year: '1945', event: 'Completed original kritis in all 72 Melakarta ragas by age fifteen.' },
      { year: '1978', event: 'Conferred the Sangita Kalanidhi by the Madras Music Academy.' },
      { year: '1991', event: 'Awarded the Padma Vibhushan, followed by France’s Chevalier des Arts et des Lettres (2005).' }
    ],
    styleHallmarks: [
      {
        term: 'Inventor of 3- & 4-Note Ragas',
        desc: 'Created iconic minimalist ragas including Raga Mahati (S–G–P–N), Raga Lavangi, and Raga Ganapati.'
      },
      {
        term: 'Luminous Baritone & Multi-Instrumentalist',
        desc: 'Possessed an effortlessly smooth, velvety voice across octaves while also performing solo on viola, violin, and kanjira.'
      },
      {
        term: 'Mukhi Tala System & 400+ Compositions',
        desc: 'Authored beloved Tillanas, Varnams, and Kritis alongside a novel rhythmic system using gati-bhedam.'
      }
    ],
    lineage: {
      roots: 'Direct Shishya Parampara of Saint Tyagaraja',
      guru: 'Parupalli Ramakrishnayya Pantulu',
      gurubhais: ['Annavarapu Ramaswamy'],
      disciples: ['Prince Rama Varma', 'S. Varalakshmi', 'D.V. Mohana Krishna', 'K.S. Chithra']
    },
    signatureRaga: {
      name: 'Raga Mahati (Self-Created 4-Note Raga)',
      devanagari: 'राग महती',
      thaat: '28th Melakarta Janya (Chatuswara / 4-Note Creation)',
      timeOfDay: 'All Times / Evening Concert Highlight',
      mood: 'Luminous, serene, open, and deeply original',
      aroha: ['S', 'G', 'P', 'N', "S'"],
      avaroha: ["S'", 'N', 'P', 'G', 'S'],
      pakad: ['G', 'P', 'N', "S'", 'N', 'P', 'G', 'S'],
      notesExplanation:
        'Balamuralikrishna’s celebrated four-note creation named after Sage Narada’s veena—proving that just Sa, Shuddha Ga, Pa, and Shuddha Ni can conjure a complete, shimmering raga universe.'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Raga Mahati — "Mahaneeya Madhura Murte" (Own Creation)',
        duration: '09:40',
        focus: 'Marvel at how he spins rich melodic improvisation and sparkling kalpanaswaras using only four notes.',
        searchQuery: 'M Balamuralikrishna Raga Mahati Mahaneeya'
      },
      {
        title: 'Tillana in Raga Brindavani & "Pibare Rama Rasam"',
        duration: '11:50',
        focus: 'Listen to his silky vocal control, playful rhythmic symmetry, and unmistakable joyous artistry.',
        searchQuery: 'M Balamuralikrishna Brindavani Tillana'
      }
    ]
  },
  {
    id: 'l-subramaniam',
    name: 'Dr. L. Subramaniam',
    devanagari: 'डॉ. एल. सुब्रमण्यम',
    honorific: 'Padma Vibhushan • Global Violinist & Orchestral Composer',
    lifespan: 'Born 1947',
    tradition: 'Carnatic',
    instrument: 'Carnatic Violin',
    instrumentFamily: 'Strings',
    gharana: 'Lakshminarayana Global Violin Bani',
    timbre: 'sitar',
    accentColor: '#38BDF8',
    secondaryColor: '#D4A349',
    portraitSvgType: 'violin',
    customImage: '/portraits/l-subramaniam.jpg',
    summary:
      'Virtuoso Carnatic violinist, physician, and symphonic composer who pioneered Indian-Western global fusion alongside Stéphane Grappelli and Yehudi Menuhin while founding the Lakshminarayana Global Music Festival.',
    biography: [
      'Born in Madras to the visionary violin teacher V. Lakshminarayana and vocalist Seethalakshmi, Subramaniam grew up alongside brothers L. Vaidyanathan and L. Shankar in an intensely musical household—giving his first solo concert at age six.',
      'After qualifying as a medical doctor in Madras, he earned a Master’s in Western Classical Music at CalArts, mastering both Carnatic gamaka virtuosity and Western orchestral composition.',
      'He went on to record iconic collaborations with jazz legend Stéphane Grappelli ("Conversations", 1984), Yehudi Menuhin, and Ustad Ali Akbar Khan, compose orchestral concertos for the New York Philharmonic, and receive the Padma Vibhushan in 2025.'
    ],
    milestones: [
      { year: '1953', event: 'Performed his debut solo Carnatic violin concert at age six.' },
      { year: '1984', event: 'Recorded the acclaimed jazz-Carnatic violin album "Conversations" with Stéphane Grappelli.' },
      { year: '1992', event: 'Founded the Lakshminarayana Global Music Festival in memory of his father and guru.' },
      { year: '2025', event: 'Conferred the Padma Vibhushan (following the Padma Bhushan in 2001).' }
    ],
    styleHallmarks: [
      {
        term: 'Double-Stop & Multi-Octave Violin Virtuosity',
        desc: 'Blends razor-sharp Carnatic gamaka slides with breathtaking bow speed and Western harmonic richness.'
      },
      {
        term: 'Global Fusion & Symphonic Bridges',
        desc: 'Composed "Fantasy on Vedic Chants" and "Global Symphony", uniting Carnatic ragas with Western symphony orchestras and jazz.'
      },
      {
        term: 'Solo & Jugalbandi Mastery',
        desc: 'Elevated solo Carnatic violin internationally alongside memorable duets with Ali Akbar Khan and Yehudi Menuhin.'
      }
    ],
    lineage: {
      roots: 'Lakshminarayana Carnatic Violin Tradition',
      guru: 'Professor V. Lakshminarayana (Father)',
      gurubhais: ['L. Vaidyanathan', 'L. Shankar'],
      disciples: ['Ambi Subramaniam', 'Bindu Subramaniam']
    },
    signatureRaga: {
      name: 'Raga Hemavati',
      devanagari: 'राग हेमावती',
      thaat: '58th Melakarta (Carnatic Prati Madhyama)',
      timeOfDay: 'Evening / Contemplative Solo Violin',
      mood: 'Introspective, intense, lyrical, and luminous',
      aroha: ['S', 'R', 'g', 'M', 'P', 'D', 'n', "S'"],
      avaroha: ["S'", 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
      pakad: ['g', 'M', 'P', 'D', 'n', 'D', 'P', 'M', 'g', 'R', 'S'],
      notesExplanation:
        'A gripping 58th Melakarta pairing Komal Ga and Komal Ni with sharp Prati Madhyamam (Tivra Ma)—featured on Dr. Subramaniam’s landmark solo violin album "Raga Hemavati".'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Conversations (1984) — with Stéphane Grappelli',
        duration: '05:15',
        focus: 'Two distinct violin worlds—French gypsy swing and Carnatic raga slides—dancing together in joyful mutual respect.',
        searchQuery: 'Dr L Subramaniam Stephane Grappelli Conversations 1984'
      },
      {
        title: 'Raga Hemavati — Solo Carnatic Violin Recital',
        duration: '22:00',
        focus: 'Hear his soaring upper-register precision and fiery rhythmic bowing in a pure traditional Carnatic concert setting.',
        searchQuery: 'Dr L Subramaniam Raga Hemavati violin'
      }
    ]
  },
  {
    id: 'u-srinivas',
    name: 'Mandolin U. Srinivas',
    devanagari: 'मैंडोलिन यू. श्रीनिवास',
    honorific: 'Padma Shri • Child Prodigy • Carnatic Electric Mandolin',
    lifespan: '1969 – 2014',
    tradition: 'Carnatic',
    instrument: 'Carnatic Electric Mandolin',
    instrumentFamily: 'Strings',
    gharana: 'Modern Carnatic Instrumental Tradition',
    timbre: 'sitar',
    accentColor: '#14B8A6',
    secondaryColor: '#D4A349',
    portraitSvgType: 'mandolin',
    customImage: '/portraits/u-srinivas.jpg',
    summary:
      'The beloved child prodigy who single-handedly adapted the Western five-string electric mandolin into a celebrated Carnatic concert instrument and toured globally with Remember Shakti and Michael Brook.',
    biography: [
      'Born Uppalapu Srinivas in Palakollu, Andhra Pradesh, he picked up his father U. Satyanarayana’s mandolin at age six and began playing Carnatic kritis immediately by ear, later studying classical repertoire deeply under guru Rudraraju Subbaraju.',
      'To coax sustained South Indian gamakas from a short-necked plucked Western instrument, Srinivas innovated a custom five-string solid-body electric mandolin tuned to Carnatic intervals—allowing singing sustain and dazzling speed.',
      'Making a sensational Madras debut at age twelve, he became a global phenomenon through his solo recitals, his ambient-classical album "Dream" (1995) with Michael Brook, and over a decade touring alongside John McLaughlin and Zakir Hussain in Remember Shakti.'
    ],
    milestones: [
      { year: '1978', event: 'Gave his debut public Carnatic mandolin concert at age nine in Gudivada.' },
      { year: '1983', event: 'Stole the show at the Berlin Jazz Festival at age fourteen with a standing ovation.' },
      { year: '1995', event: 'Released the visionary cross-genre album "Dream" with Canadian guitarist Michael Brook.' },
      { year: '1998', event: 'Awarded the Padma Shri at age twenty-nine, followed by the Sangeet Natak Akademi Award in 2009.' }
    ],
    styleHallmarks: [
      {
        term: 'Custom 5-String Electric Mandolin',
        desc: 'Replaced paired acoustic strings with five single amplified strings so sustained slides and Carnatic gamakas ring effortlessly.'
      },
      {
        term: 'Joyous, Lightning-Swift Phrasing',
        desc: 'Delivered crystalline kalpanaswaras and rapid tanam passages with effortless poise and radiant warmth.'
      },
      {
        term: 'Remember Shakti & Ambient Fusion',
        desc: 'Brought Carnatic mandolin to world music audiences alongside Zakir Hussain, John McLaughlin, and Michael Brook.'
      }
    ],
    lineage: {
      roots: 'Andhra Carnatic Instrumental Tradition',
      guru: 'U. Satyanarayana (Father) & Rudraraju Subbaraju',
      gurubhais: ['U. Rajesh (Brother & Collaborator)'],
      disciples: ['U. Rajesh', 'Aravind Bhargav', 'Mandolin Sisters (Sreeusha & Sireesha)']
    },
    signatureRaga: {
      name: 'Raga Charukesi',
      devanagari: 'राग चारुकेशी',
      thaat: '26th Melakarta (Carnatic)',
      timeOfDay: 'Evening / Expressive Concert Piece',
      mood: 'Bittersweet, poignant, romantic, and deeply moving',
      aroha: ['S', 'R', 'G', 'm', 'P', 'd', 'n', "S'"],
      avaroha: ["S'", 'n', 'd', 'P', 'm', 'G', 'R', 'S'],
      pakad: ['P', 'd', 'n', 'd', 'P', 'm', 'G', 'R', 'S'],
      notesExplanation:
        'Pairs a bright major lower half (S–R–G–m–P) with a tender minor upper half (P–d–n–S’), creating poignant emotional magic on Srinivas’s singing electric mandolin.'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Dream (1995) — with Michael Brook',
        duration: '12:15',
        focus: 'Four immersive soundscapes ("Dance", "Think", "Run", "Dream") blending crystalline Carnatic mandolin with atmospheric textures.',
        searchQuery: 'Mandolin U Srinivas Michael Brook Dream 1995'
      },
      {
        title: 'Raga Valaji & Remember Shakti Live — with Zakir Hussain',
        duration: '16:40',
        focus: 'Hear his electric mandolin trade dazzling rhythmic phrases with Zakir Hussain’s tabla and John McLaughlin’s guitar.',
        searchQuery: 'Mandolin U Srinivas Remember Shakti live'
      }
    ]
  },
  {
    id: 'kj-yesudas',
    name: 'Dr. K.J. Yesudas',
    devanagari: 'डॉ. के. जे. येशुदास',
    honorific: 'Padma Vibhushan • Gaanagandharvan',
    lifespan: 'Born 1940',
    tradition: 'Carnatic',
    instrument: 'Carnatic Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'Chembai Bani (Carnatic)',
    timbre: 'vocal',
    accentColor: '#FB7185',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/kj-yesudas.jpg',
    summary:
      'Revered across India as "Gaanagandharvan" (Celestial Singer), the Padma Vibhushan laureate and prime disciple of Chembai Vaidyanatha Bhagavathar whose honeyed baritone bridges timeless Carnatic concert halls and beloved devotional classics.',
    biography: [
      'Born Kattassery Joseph Yesudas in Fort Kochi, Kerala to classical musician and stage actor Augustine Joseph, he trained formally at the RLV College of Music and Swathi Thirunal College before coming under the transformative tutelage of Chembai Vaidyanatha Bhagavathar.',
      'Chembai cherished Yesudas deeply—putting him onstage beside him and passing on his resonant, clear-diction style. Yesudas also honed his classical repertoire with Semmangudi Srinivasa Iyer and became one of South India’s most revered Carnatic kutcheri vocalists.',
      'Honored with all three Padma awards (Padma Shri, Padma Bhushan, and Padma Vibhushan) and a record eight National Film Awards, his iconic devotional rendition of "Harivarasanam" in Raga Madhyamavati is played nightly as a lullaby at the Sabarimala Temple.'
    ],
    milestones: [
      { year: '1961', event: 'Began his professional recording career while advancing his Carnatic vocal training in Kerala.' },
      { year: '1970s', event: 'Studied deeply under Chembai Vaidyanatha Bhagavathar, becoming his most celebrated disciple.' },
      { year: '1992', event: 'Received the Sangeet Natak Akademi Award for Carnatic Vocal Music.' },
      { year: '2017', event: 'Awarded the Padma Vibhushan, completing India’s Padma hat-trick (1975, 2002, 2017).' }
    ],
    styleHallmarks: [
      {
        term: 'Velvety, Pitch-Perfect Baritone',
        desc: 'Extraordinary Shruti alignment and effortless tonal warmth that makes complex Carnatic phrases sound serene and luminous.'
      },
      {
        term: 'Chembai Bani Clarity',
        desc: 'Maintains crisp sahitya (lyric) articulation and steady kalapramana across Sanskrit, Malayalam, Tamil, Telugu, and Hindi.'
      },
      {
        term: 'Classical-to-Devotional Bridge',
        desc: 'Introduced millions of listeners to classical ragas through both traditional sabha concerts and iconic devotional hymns.'
      }
    ],
    lineage: {
      roots: 'Chembai Bani & Kerala Carnatic Tradition',
      guru: 'Chembai Vaidyanatha Bhagavathar & Augustine Joseph',
      gurubhais: ['T.V. Gopalakrishnan', 'P. Leela', 'Jaya–Vijayan'],
      disciples: ['Vijay Yesudas']
    },
    signatureRaga: {
      name: 'Raga Madhyamavati',
      devanagari: 'राग मध्यमावती',
      thaat: '22nd Melakarta Janya (Pentatonic)',
      timeOfDay: 'Noon / Auspicious Concert Finale',
      mood: 'Tranquil, sacred, auspicious, and soothing',
      aroha: ['S', 'R', 'm', 'P', 'n', "S'"],
      avaroha: ["S'", 'n', 'P', 'm', 'R', 'S'],
      pakad: ['R', 'm', 'P', 'n', 'P', 'm', 'R', 'S'],
      notesExplanation:
        'A serene five-note raga omitting Ga and Dha, traditionally sung at the close of Carnatic recitals to invoke peace—immortalized by Yesudas’s rendition of "Harivarasanam".'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Harivarasanam (Raga Madhyamavati) — Sabarimala Evening Hymn',
        duration: '04:45',
        focus: 'Hear the meditative stillness, crystalline Sanskrit diction, and pitch purity that made this rendition a daily sacred ritual.',
        searchQuery: 'KJ Yesudas Harivarasanam Madhyamavati'
      },
      {
        title: 'Live Carnatic Kutcheri — Vatapi Ganapatim & Raga Kalyani',
        duration: '20:30',
        focus: 'Listen for his unmistakable tribute to his Guru Chembai’s open-throated phrasing and buoyant swaraprastara.',
        searchQuery: 'KJ Yesudas live Carnatic concert Vatapi Ganapatim'
      }
    ]
  },
  {
    id: 'hariprasad-chaurasia',
    name: 'Pandit Hariprasad Chaurasia',
    devanagari: 'पंडित हरिप्रसाद चौरसिया',
    honorific: 'Padma Vibhushan • Bansuri Maestro',
    lifespan: 'Born 1938',
    tradition: 'Hindustani',
    instrument: 'Bansuri (Bamboo Flute)',
    instrumentFamily: 'Wind',
    gharana: 'Maihar Gharana',
    timbre: 'bansuri',
    accentColor: '#1F6E6C',
    secondaryColor: '#D4A349',
    portraitSvgType: 'bansuri',
    customImage: null,
    summary:
      'Transformed the humble bamboo Bansuri—traditionally associated with folk music—into a premier classical concert instrument capable of executing profound Dhrupad Alap and intricate Khayal.',
    biography: [
      'Born in Prayagraj (Allahabad) to a traditional wrestler father who wanted him to become a pehlwan, Hariprasad practiced music secretly at a friend’s house before joining All India Radio as a staff artist.',
      'Seeking deeper classical rigor, he became a disciple of the reclusive genius Annapurna Devi (daughter of Ustad Allauddin Khan), who insisted he relearn the flute left-handed to start completely fresh without old habits.',
      'He developed a longer, wider-bore bass Bansuri capable of producing rich lower-octave resonance and fluid half-hole microtones.'
    ],
    milestones: [
      { year: '1957', event: 'Joined All India Radio in Cuttack as a staff performer and composer.' },
      { year: '1960s', event: 'Began intensive training under Annapurna Devi in Mumbai, switching to left-handed playing.' },
      { year: '2000', event: 'Awarded the Padma Vibhushan for elevating the Bansuri to global classical stature.' }
    ],
    styleHallmarks: [
      {
        term: 'Dhrupad-Style Alap on Wind',
        desc: 'Sustained breath control allowing slow, meditative glides across intervals previously thought impossible on bamboo.'
      },
      {
        term: 'Half-Hole Microtonal Control',
        desc: 'Subtle finger rolling over open bamboo holes to articulate delicate Shrutis (microtones).'
      },
      {
        term: 'Lyrical Folk-Classical Fusion',
        desc: 'Infuses classical rigor with the pastoral warmth of North Indian folk melodies.'
      }
    ],
    lineage: {
      roots: 'Maihar Gharana (Senia-Beenkar Tradition)',
      guru: 'Annapurna Devi & Pandit Bholanath Prasanna',
      gurubhais: ['Pandit Nikhil Banerjee', 'Pandit Nityanand Haldipur'],
      disciples: ['Rakesh Chaurasia', 'Rupak Kulkarni', 'Ronkini Gupta']
    },
    signatureRaga: {
      name: 'Raga Hansadhwani',
      devanagari: 'राग हंसध्वनि',
      thaat: 'Bilawal Thaat (Pentatonic / Audav)',
      timeOfDay: 'Evening (6 PM – 9 PM)',
      mood: 'Auspicious, uplifting, joyful, bright',
      aroha: ['S', 'R', 'G', 'P', 'N', "S'"],
      avaroha: ["S'", 'N', 'P', 'G', 'R', 'S'],
      pakad: ['G', 'P', 'N', 'P', 'G', 'R', 'S'],
      notesExplanation:
        'Originally a Carnatic raga adopted into Hindustani music; omits Ma and Dha, creating a radiant, open pentatonic sound ideal for the Bansuri.'
    },
    signatureTaal: {
      name: 'Rupak Taal (7 Beats)',
      divisions: '3 + 2 + 2',
      bols: ['Tin', 'Tin', 'Na', 'Dhin', 'Na', 'Dhin', 'Na'],
      markers: ['Sam / Khali (X/0)', '2', '3', 'Tali (2)', '5', 'Tali (3)', '7']
    },
    listeningGuides: [
      {
        title: 'Raga Pahadi — Folk-Classical Masterpiece',
        duration: '16:50',
        focus: 'Hear the pastoral evocation of the Himalayan foothills using subtle breath dynamics and gentle ornamentation.',
        searchQuery: 'Pandit Hariprasad Chaurasia Raga Pahadi'
      },
      {
        title: 'Raga Hansadhwani — Live Concert',
        duration: '21:05',
        focus: 'Notice the crisp tonguing techniques and buoyant 7-beat Rupak Taal improvisation.',
        searchQuery: 'Pandit Hariprasad Chaurasia Raga Hansadhwani'
      }
    ]
  },
  {
    id: 'shivkumar-sharma',
    name: 'Pandit Shivkumar Sharma',
    devanagari: 'पंडित शिवकुमार शर्मा',
    honorific: 'Padma Vibhushan • Santoor Pioneer',
    lifespan: '1938 – 2022',
    tradition: 'Hindustani',
    instrument: 'Santoor',
    instrumentFamily: 'Strings',
    gharana: 'Benares & Kashmiri Sufi-Classical Tradition',
    timbre: 'santoor',
    accentColor: '#2563EB',
    secondaryColor: '#D4A349',
    portraitSvgType: 'santoor',
    customImage: '/portraits/shivkumar-sharma.jpg',
    summary:
      'Single-handedly elevated the 100-string Kashmiri folk Santoor into a revered classical solo instrument by inventing new mallets, tuning systems, and resonant stroke techniques.',
    biography: [
      'Born in Jammu to vocalist and tabla player Pandit Uma Dutt Sharma, Shivkumar initially trained in vocal music and tabla before his father entrusted him with a mission: adapt the Kashmiri Sufiana Mausiqi Santoor for Indian classical ragas.',
      'Because a hammered dulcimer naturally produces staccato notes rather than vocal glides (Meend), purists doubted it could play classical ragas. Sharma redesigned the instrument’s bridge placement, string gauge, and walnut mallets (Kalam) to sustain notes.',
      'His 1967 landmark album "Call of the Valley" with Hariprasad Chaurasia and Brij Bhushan Kabra remains one of the best-selling Indian classical albums in history.'
    ],
    milestones: [
      { year: '1955', event: 'Gave his first public classical Santoor recital in Mumbai.' },
      { year: '1967', event: 'Recorded the iconic concept album "Call of the Valley".' },
      { year: '2001', event: 'Conferred the Padma Vibhushan for pioneering classical Santoor.' }
    ],
    styleHallmarks: [
      {
        term: 'Trikala & Roll Sustenance',
        desc: 'Rapid alternating mallet rolls that create the illusion of continuous vocal sustain on struck strings.'
      },
      {
        term: 'Structural Redesign',
        desc: 'Modified the 100-string layout to support chromatic modulation and deep bass resonance.'
      },
      {
        term: 'Rhythmic Precision',
        desc: 'His early tabla training gave his Jhala passages extraordinary rhythmic drive and clarity.'
      }
    ],
    lineage: {
      roots: 'Kashmiri Sufiana Tradition & Benares Vocal Lineage',
      guru: 'Pandit Uma Dutt Sharma',
      gurubhais: ['Pandit Hariprasad Chaurasia'],
      disciples: ['Rahul Sharma', 'Satish Vyas', 'Tarun Bhattacharya', 'Bhajan Sopori']
    },
    signatureRaga: {
      name: 'Raga Shivaranjani',
      devanagari: 'राग शिवरंजनी',
      thaat: 'Kafi Thaat (Pentatonic / Audav)',
      timeOfDay: 'Late Night (12 AM – 3 AM)',
      mood: 'Wistful, contemplative, deeply emotional',
      aroha: ['S', 'R', 'g', 'P', 'D', "S'"],
      avaroha: ["S'", 'D', 'P', 'g', 'R', 'S'],
      pakad: ['g', 'P', 'D', 'P', 'g', 'R', 'S'],
      notesExplanation:
        'A pentatonic raga differing from Raga Bhupali by just one note—replacing Shuddha Ga with Komal Ga—instantly shifting the mood from serene joy to poignant longing.'
    },
    signatureTaal: TEENTAAL,
    listeningGuides: [
      {
        title: 'Call of the Valley — Raga Bhupali & Pahadi',
        duration: '18:30',
        focus: 'Shimmering waterfall-like arpeggios on the Santoor painting the changing seasons of the Kashmir Valley.',
        searchQuery: 'Pandit Shivkumar Sharma Call of the Valley'
      },
      {
        title: 'Raga Shivaranjani — Solo Recital',
        duration: '22:10',
        focus: 'Notice how his mallet control makes the Komal Gandhar sing with poignant tenderness.',
        searchQuery: 'Pandit Shivkumar Sharma Raga Shivaranjani'
      }
    ]
  },
  {
    id: 'lalgudi-jayaraman',
    name: 'Lalgudi Jayaraman',
    devanagari: 'लालगुडी जयरामन',
    honorific: 'Padma Bhushan • Architect of the Lalgudi Bani',
    lifespan: '1930 – 2013',
    tradition: 'Carnatic',
    instrument: 'Carnatic Violin',
    instrumentFamily: 'Strings',
    gharana: 'Lalgudi Bani (Saint Tyagaraja Shishya Parampara)',
    timbre: 'sitar',
    accentColor: '#9333EA',
    secondaryColor: '#D4A349',
    portraitSvgType: 'violin',
    customImage: null,
    summary:
      'Visionary Carnatic violinist, vocalist, and composer who revolutionized South Indian violin playing with his vocal-mimicking "Lalgudi Bani" and timeless Tillana compositions.',
    biography: [
      'Born in Lalgudi, Tamil Nadu, into a direct disciple lineage of Saint Tyagaraja, Jayaraman was trained rigorously by his father V.R. Gopala Iyer, who forbade him from listening to other violinists early on so he would develop an original voice.',
      'At a time when the violin was primarily viewed as an accompaniment instrument in Carnatic concerts, Jayaraman elevated solo violin recitals to unprecedented heights and introduced violin-venu-veena trios.',
      'He composed over 40 renowned Tillanas, Varnams, and Kritis that remain core repertoire for both Carnatic musicians and Bharatanatyam dancers worldwide.'
    ],
    milestones: [
      { year: '1942', event: 'Made his concert debut as an accompanying violinist at age twelve.' },
      { year: '1966', event: 'Pioneered the Violin-Venu-Veena instrumental ensemble format.' },
      { year: '2001', event: 'Awarded the Padma Bhushan for his transformative Carnatic violin legacy.' }
    ],
    styleHallmarks: [
      {
        term: 'Gayaki Violin Style (Lalgudi Bani)',
        desc: 'Bowing phrases that mirror the exact breath, syllable breaks, and emotional diction of Carnatic vocalists.'
      },
      {
        term: 'Tillana & Varnam Compositions',
        desc: 'Composed rhythmic gems in ragas like Revati, Desh, and Behag full of mathematical symmetry and grace.'
      },
      {
        term: 'Seamless Bowing Technique',
        desc: 'Invisible bow changes that sustain long, unbroken Carnatic Gamakas.'
      }
    ],
    lineage: {
      roots: 'Saint Tyagaraja Shishya Parampara',
      guru: 'Lalgudi V.R. Gopala Iyer',
      gurubhais: ['Lalgudi Srimathi Brahmanandam'],
      disciples: ['Lalgudi G.J.R. Krishnan', 'Lalgudi Vijayalakshmi', 'Bombay Jayashri', 'Saketharaman']
    },
    signatureRaga: {
      name: 'Raga Mohanam',
      devanagari: 'राग मोहनम्',
      thaat: '28th Melakarta Janya (Pentatonic)',
      timeOfDay: 'Evening / Auspicious Occasions',
      mood: 'Joyful, radiant, serene, uplifting',
      aroha: ['S', 'R', 'G', 'P', 'D', "S'"],
      avaroha: ["S'", 'D', 'P', 'G', 'R', 'S'],
      pakad: ['G', 'P', 'D', "S'", 'D', 'P', 'G', 'R', 'S'],
      notesExplanation:
        'The Carnatic counterpart to Raga Bhupali; features delicate oscillating Gamakas on Rishabha and Dhaivata that give it unmistakable South Indian warmth.'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Raga Mohanam — Alapana & Kriti',
        duration: '15:40',
        focus: 'Listen to how the violin bow breathes like a human voice, articulating every Carnatic syllable with precision.',
        searchQuery: 'Lalgudi Jayaraman Raga Mohanam violin'
      },
      {
        title: 'Tillana in Raga Revati / Raga Desh',
        duration: '06:20',
        focus: 'His own celebrated rhythmic composition blending brisk Sollukattu (dance syllables) with lyrical violin passages.',
        searchQuery: 'Lalgudi Jayaraman Tillana Revati'
      }
    ]
  },
  {
    id: 'lata-mangeshkar',
    name: 'Lata Mangeshkar',
    devanagari: 'लता मंगेशकर',
    honorific: 'Bharat Ratna • Nightingale of India',
    lifespan: '1929 – 2022',
    tradition: 'Film & Stage',
    instrument: 'Playback & Classical-Rooted Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'Bhendibazaar Gharana & Mangeshkar Parampara',
    timbre: 'vocal',
    accentColor: '#DB2777',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/lata-mangeshkar.jpg',
    summary:
      'India’s most beloved playback voice across eight decades—an artist trained in pure Hindustani classical singing whose crystalline pitch defined the sound of Indian cinema and devotional song.',
    biography: [
      'Born in Indore to theatre legend and classical vocalist Pandit Deenanath Mangeshkar, Lata began classical vocal training at age five before stepping into films as a teenager to support her family after her father’s untimely passing in 1942.',
      'She deepened her Hindustani command under Ustad Aman Ali Khan of the Bhendibazaar Gharana, mastering razor-sharp intonation, effortless upper-octave brilliance, and delicate classical murkis that made composers from Naushad and S.D. Burman to Madan Mohan write their finest raga-based melodies for her voice.',
      'Recording tens of thousands of songs across over thirty-six Indian languages—from timeless film classics and Marathi abhangs to patriotic anthems—she became only the second vocalist after M.S. Subbulakshmi to receive the Bharat Ratna.'
    ],
    milestones: [
      { year: '1949', event: 'Breakthrough recording of "Aayega Aanewala" in Mahal launched an unmatched playback era.' },
      { year: '1963', event: 'Moved the nation to tears singing "Ae Mere Watan Ke Logon" in New Delhi.' },
      { year: '1989', event: 'Conferred the Dadasaheb Phalke Award, Indian cinema’s highest lifetime honor.' },
      { year: '2001', event: 'Awarded the Bharat Ratna, India’s highest civilian distinction.' }
    ],
    styleHallmarks: [
      {
        term: 'Crystalline Sur (Pitch Purity)',
        desc: 'Legendary adherence to shruti even in stratospheric upper octaves without vibrato wobble.'
      },
      {
        term: 'Classical Murki & Meend',
        desc: 'Subtle Bhendibazaar vocal glides and micro-ornaments folded naturally into three-minute film songs.'
      },
      {
        term: 'Emotional & Linguistic Range',
        desc: 'Adapted diction and bhava effortlessly across Hindi, Marathi, Bengali, Tamil, and devotional Sanskrit.'
      }
    ],
    lineage: {
      roots: 'Bhendibazaar Gharana & Goa–Maharashtra Mangeshkar Tradition',
      guru: 'Pandit Deenanath Mangeshkar & Ustad Aman Ali Khan',
      gurubhais: ['Asha Bhosle', 'Hridaynath Mangeshkar', 'Madan Mohan', 'Naushad'],
      disciples: ['Shreya Ghoshal (Inspired)', 'Kavita Krishnamurthy (Inspired)', 'Sadhana Sargam']
    },
    signatureRaga: {
      name: 'Raga Yaman',
      devanagari: 'राग यमन',
      thaat: 'Kalyan Thaat',
      timeOfDay: 'Early Evening (Pratham Prahar)',
      mood: 'Serene, devotional, and luminous',
      aroha: ['S', 'R', 'G', 'M', 'P', 'D', 'N', "S'"],
      avaroha: ["S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
      pakad: ['N', 'R', 'G', 'M', 'P', 'R', 'S'],
      notesExplanation:
        'Uses Tivra Ma (M, sharp fourth) with all other Shuddha notes—the bedrock of many of Lata’s most iconic classical-rooted film masterpieces.'
    },
    signatureTaal: TEENTAAL,
    listeningGuides: [
      {
        title: 'Lag Ja Gale (Composed by Madan Mohan • Woh Kaun Thi, 1964)',
        duration: '04:18',
        focus: 'Notice the whisper-soft breath control and tender Pahadi-inflected glides that convey longing without melodrama.',
        searchQuery: 'Lata Mangeshkar Lag Ja Gale Madan Mohan'
      },
      {
        title: 'Mohe Panghat Pe (Composed by Naushad • Mughal-e-Azam, 1960)',
        duration: '04:05',
        focus: 'A shimmering Raga Gara dadra showcasing effortless classical taans and playful lyrical phrasing.',
        searchQuery: 'Lata Mangeshkar Mohe Panghat Pe Mughal e Azam'
      }
    ]
  },
  {
    id: 'naushad',
    name: 'Naushad',
    devanagari: 'नौशाद',
    honorific: 'Padma Bhushan • Dadasaheb Phalke Award • Moseeqar-e-Azam',
    lifespan: '1919 – 2006',
    tradition: 'Film & Stage',
    instrument: 'Hindustani-Rooted Film Composition',
    instrumentFamily: 'Composer',
    gharana: 'Lucknow Hindustani Classical & Golden-Era Film Orchestration',
    timbre: 'sitar',
    accentColor: '#16A34A',
    secondaryColor: '#D4A349',
    portraitSvgType: 'composer',
    customImage: '/portraits/naushad.jpg',
    summary:
      'The architect of classical-rooted Hindi film music who anchored cinema scores in pure Hindustani ragas and brought maestros like Ustad Amir Khan and Ustad Bade Ghulam Ali Khan to the silver screen.',
    biography: [
      'Born in Lucknow, Naushad Ali grew up repairing harmoniums and accompanying silent films in local theatres while absorbing North Indian classical music from Ustad Ghurbat Ali, Ustad Yusuf Ali, and Ustad Babban Saheb.',
      'Arriving in Bombay in 1937 and sleeping on footpaths outside studios, he rose to transform Indian film orchestration—introducing sound-mixing innovations, grand hundred-piece ensembles, and folk percussion while never losing the soul of pure Raga grammar.',
      'In landmarks like Baiju Bawra (1952), Mother India (1957), and Mughal-e-Azam (1960), he demonstrated that authentic ragas such as Malkauns, Darbari Kanada, and Sohini could captivate millions of moviegoers.'
    ],
    milestones: [
      { year: '1944', event: 'Rattan became a runaway musical phenomenon, establishing Naushad at the pinnacle of Bombay cinema.' },
      { year: '1954', event: 'Won the very first Filmfare Best Music Director Award for the raga-drenched Baiju Bawra.' },
      { year: '1960', event: 'Scored Mughal-e-Azam, persuading Ustad Bade Ghulam Ali Khan to sing "Prem Jogan Ban Ke".' },
      { year: '1981', event: 'Honored with the Dadasaheb Phalke Award, followed by the Padma Bhushan in 1992.' }
    ],
    styleHallmarks: [
      {
        term: 'Pure Raga Architecture',
        desc: 'Crafted entire film soundtracks around classical ragas like Malkauns, Yaman, Bhairavi, and Megh Malhar.'
      },
      {
        term: 'Folk-Classical Fusion',
        desc: 'Interwove Uttar Pradesh dholak grooves and rustic folk idioms with stately courtly orchestration.'
      },
      {
        term: 'Acoustic Pioneers',
        desc: 'Pioneered separate voice and orchestra recording tracks and expressive use of accordion, mandolin, and sitar.'
      }
    ],
    lineage: {
      roots: 'Lucknow Classical Court Heritage & Bombay Golden-Era Cinema',
      guru: 'Ustad Ghurbat Ali, Ustad Yusuf Ali & Ustad Babban Saheb',
      gurubhais: ['K.L. Saigal', 'Lata Mangeshkar', 'S.D. Burman'],
      disciples: ['Mohammed Rafi (Collaborator)', 'Ghulam Mohammed (Assistant)', 'Uttam Singh (Inspired)']
    },
    signatureRaga: {
      name: 'Raga Malkauns',
      devanagari: 'राग मालकौंस',
      thaat: 'Bhairavi Thaat',
      timeOfDay: 'Midnight (Madhya Ratri)',
      mood: 'Profound, devotional, and solemn',
      aroha: ['S', 'g', 'm', 'd', 'n', "S'"],
      avaroha: ["S'", 'n', 'd', 'm', 'g', 'S'],
      pakad: ['g', 'm', 'd', 'n', 'd', 'm', 'g', 'S'],
      notesExplanation:
        'A pentatonic night raga omitting Re and Pa, immortalized for popular audiences by Naushad in "Man Tarpat Hari Darshan Ko Aaj" (Baiju Bawra).'
    },
    signatureTaal: TEENTAAL,
    listeningGuides: [
      {
        title: 'Man Tarpat Hari Darshan Ko Aaj (Baiju Bawra, 1952)',
        duration: '05:00',
        focus: 'Sung by Mohammed Rafi in pure Raga Malkauns—notice the seamless blend of bhajan devotion and classical taan patterns.',
        searchQuery: 'Naushad Man Tarpat Hari Darshan Ko Aaj Baiju Bawra'
      },
      {
        title: 'Pyar Kiya To Darna Kya (Mughal-e-Azam, 1960)',
        duration: '06:21',
        focus: 'Hear Naushad’s inventive echo-chamber vocal acoustics paired with regal tabla and Kathak-ready orchestration.',
        searchQuery: 'Naushad Pyar Kiya To Darna Kya Mughal e Azam'
      }
    ]
  },
  {
    id: 'sd-burman',
    name: 'S.D. Burman',
    devanagari: 'सचिन देव बर्मन',
    honorific: 'Padma Shri • Sangeet Natak Akademi Award • "Sachin Karta"',
    lifespan: '1906 – 1975',
    tradition: 'Film & Stage',
    instrument: 'Folk-Classical Composition & Vocal',
    instrumentFamily: 'Composer',
    gharana: 'Tripura–Bengal Bhatiyali Folk & Maihar Classical Synthesis',
    timbre: 'bansuri',
    accentColor: '#0EA5E9',
    secondaryColor: '#D4A349',
    portraitSvgType: 'composer',
    customImage: '/portraits/sd-burman.jpg',
    summary:
      'Born into the royal family of Tripura, "Sachin Karta" married the riverine soul of Bengali Bhatiyali folk songs with deep Hindustani classical training under Baba Allauddin Khan.',
    biography: [
      'Born Prince Sachin Dev Burman in Comilla (then part of Tripura), he grew up listening to boatmen’s Bhatiyali songs along the Gomti river while studying classical sitar and vocal music under K.C. Dey, Khalifa Badal Khan, and Maihar Gharana patriarch Ustad Allauddin Khan.',
      'After enchanting Bengal as a folk-classical singer and radio artiste, he moved to Bombay in 1944 and crafted some of Indian cinema’s most enduring scores—including Pyaasa, Bandini, Guide, Aradhana, and Abhimaan.',
      'Rarely honored among film composers with the Sangeet Natak Akademi Award in 1958, Burman’s own haunting, earthy singing voice on classics like "Wahan Kaun Hai Tera" and "Sun Mere Bandhu Re" remains a touchstone of poetic restraint.'
    ],
    milestones: [
      { year: '1932', event: 'Cut his first recordings for Hindustan Musical Products in Calcutta, blending folk idioms with classical polish.' },
      { year: '1958', event: 'Received the prestigious Sangeet Natak Akademi Award for Film Music Composition.' },
      { year: '1965', event: 'Composed the landmark score for Guide, weaving Rajasthan folk, Raga Bhairavi, and his own soulful vocals.' },
      { year: '1969', event: 'Conferred the Padma Shri and won his first National Film Award for Aradhana.' }
    ],
    styleHallmarks: [
      {
        term: 'Bhatiyali Riverine Phrasing',
        desc: 'Long, sweeping folk contours drawn from East Bengali boatmen’s songs that breathe with open-air longing.'
      },
      {
        term: 'Minimalist Orchestral Elegance',
        desc: 'Preferred uncluttered textures—bamboo flute, dotara, sitar, and subtle strings—so melody always leads.'
      },
      {
        term: 'Maihar Classical Depth',
        desc: 'Rooted his film compositions in authentic raga frameworks learned directly from Baba Allauddin Khan.'
      }
    ],
    lineage: {
      roots: 'Tripura Royal Court, Bengal Folk & Maihar Classical Lineage',
      guru: 'Ustad Allauddin Khan ("Baba"), Khalifa Badal Khan & K.C. Dey',
      gurubhais: ['Pandit Ravi Shankar', 'Ustad Ali Akbar Khan', 'Lata Mangeshkar'],
      disciples: ['R.D. Burman (Son & Collaborator)', 'Madan Mohan (Assisted Him)', 'Jaidev (Assistant)']
    },
    signatureRaga: {
      name: 'Raga Pahadi',
      devanagari: 'राग पहाड़ी',
      thaat: 'Bilawal Thaat',
      timeOfDay: 'Evening & Any Romantic Hour',
      mood: 'Nostalgic, pastoral, and bittersweet',
      aroha: ['S', 'R', 'G', 'P', 'D', "S'"],
      avaroha: ["S'", 'N', 'D', 'P', 'm', 'G', 'R', 'S'],
      pakad: ['S', 'R', 'G', 'P', 'D', 'P', 'G', 'R', 'S'],
      notesExplanation:
        'A folk-born pentatonic ascent with gentle touches of Ma and Ni in descent—central to S.D. Burman’s timeless mountain and river melodies.'
    },
    signatureTaal: DADRA,
    listeningGuides: [
      {
        title: 'Wahan Kaun Hai Tera (Guide, 1965)',
        duration: '04:22',
        focus: 'Burman’s own unadorned voice carries philosophical solitude over sparse percussion and evocative bansuri echoes.',
        searchQuery: 'SD Burman Wahan Kaun Hai Tera Guide'
      },
      {
        title: 'Sun Mere Bandhu Re (Sujata, 1959)',
        duration: '03:20',
        focus: 'Pure Bhatiyali folk poetry transported to cinema, anchored by a lilting 6-beat Dadra sway.',
        searchQuery: 'SD Burman Sun Mere Bandhu Re Sujata'
      }
    ]
  },
  {
    id: 'madan-mohan',
    name: 'Madan Mohan',
    devanagari: 'मदन मोहन',
    honorific: 'National Film Award Winner • Uncrowned King of Ghazals',
    lifespan: '1924 – 1975',
    tradition: 'Film & Stage',
    instrument: 'Film & Ghazal Composition',
    instrumentFamily: 'Composer',
    gharana: 'Classical-Raga Film Ghazal Tradition',
    timbre: 'vocal',
    accentColor: '#DC2626',
    secondaryColor: '#D4A349',
    portraitSvgType: 'composer',
    customImage: '/portraits/madan-mohan.jpg',
    summary:
      'A master melodist of exquisite refinement whose raga-infused ghazals—most famously voiced by Lata Mangeshkar—elevated Hindi film poetry to high chamber art.',
    biography: [
      'Born in Baghdad and raised in Punjab and Bombay, Madan Mohan Kohli briefly served as a Second Lieutenant in the Indian Army before joining All India Radio in Lucknow, where daily proximity to legends like Begum Akhtar and Ustad Faiyaz Khan shaped his musical aesthetic.',
      'After assisting S.D. Burman and Shyam Sundar in Bombay, he debuted as an independent composer with Aankhen (1950) and forged one of Indian music’s greatest creative partnerships with Lata Mangeshkar.',
      'Celebrated for delicate ghazals in Woh Kaun Thi, Anpadh, Mera Saaya, and Dastak (which won him the National Film Award), his unheard archival melodies were lovingly resurrected nearly three decades after his passing for the 2004 film Veer-Zaara.'
    ],
    milestones: [
      { year: '1946', event: 'Joined All India Radio Lucknow, absorbing classical khayal, thumri, and ghazal artistry firsthand.' },
      { year: '1964', event: 'Composed Woh Kaun Thi, featuring the immortal "Lag Ja Gale" and "Naina Barse".' },
      { year: '1971', event: 'Won the National Film Award for Best Music Direction for Dastak ("Baiyan Na Dharo").' },
      { year: '2004', event: 'Archived compositions were orchestrated posthumously for Veer-Zaara, captivating a new generation.' }
    ],
    styleHallmarks: [
      {
        term: 'Ghazal Prosody & Intimacy',
        desc: 'Set Urdu verse so every syllable breathes naturally, balancing classical nuance with emotional immediacy.'
      },
      {
        term: 'Rare Raga Exploration',
        desc: 'Wove delicate ragas like Charukesi, Bageshri, Nand, and Pahadi into lush, haunting string preludes.'
      },
      {
        term: 'Chamber-Style Strings & Sitars',
        desc: 'Used weeping violin counter-melodies and understated tabla rhythms to frame the human voice like a jewel.'
      }
    ],
    lineage: {
      roots: 'Lucknow Ghazal–Thumri Aesthetics & Golden-Era Film Composition',
      guru: 'S.D. Burman (Early Mentor) & Lucknow Classical Circle (Begum Akhtar, Ustad Faiyaz Khan)',
      gurubhais: ['Lata Mangeshkar', 'Ustad Faiyaz Khan', 'Naushad'],
      disciples: ['Sanjeev Kohli (Son & Archivist)', 'Ghazal Composers of Modern Hindi Cinema']
    },
    signatureRaga: {
      name: 'Raga Bageshri',
      devanagari: 'राग बागेश्री',
      thaat: 'Kafi Thaat',
      timeOfDay: 'Late Night (Dwitiya Prahar)',
      mood: 'Romantic, wistful, and deeply contemplative',
      aroha: ['S', 'g', 'm', 'D', 'n', "S'"],
      avaroha: ["S'", 'n', 'D', 'm', 'P', 'D', 'g', 'm', 'R', 'S'],
      pakad: ['n', 'S', 'g', 'm', 'D', 'n', 'D', 'm', 'g', 'R', 'S'],
      notesExplanation:
        'Features Komal Ga (g) and Komal Ni (n) with a tender resting focus on Shuddha Ma (m)—ideal for Madan Mohan’s nocturnal ghazal mood.'
    },
    signatureTaal: DADRA,
    listeningGuides: [
      {
        title: 'Baiyan Na Dharo (Dastak, 1970 • Raga Charukesi)',
        duration: '04:08',
        focus: 'Listen to how Madan Mohan adapts the South Indian–derived Raga Charukesi into an intimate, aching Hindustani mujra.',
        searchQuery: 'Madan Mohan Baiyan Na Dharo Dastak Lata Mangeshkar'
      },
      {
        title: 'Aap Ki Nazron Ne Samjha (Anpadh, 1962)',
        duration: '03:56',
        focus: 'Notice the shimmering sitar interlude and poise of the poetic meter—an emblem of his ghazal mastery.',
        searchQuery: 'Madan Mohan Aap Ki Nazron Ne Samjha Anpadh'
      }
    ]
  },
  {
    id: 'kalyanji-anandji',
    name: 'Kalyanji–Anandji',
    devanagari: 'कल्याणजी–आनंदजी',
    honorific: 'Padma Shri • Legendary Composer Duo',
    lifespan: 'Kalyanji (1928 – 2000) & Anandji (b. 1933)',
    tradition: 'Film & Stage',
    instrument: 'Film Composition & Clavioline',
    instrumentFamily: 'Composer',
    gharana: 'Kutchi–Gujarati Folk & Hindi Film Orchestration',
    timbre: 'santoor',
    accentColor: '#65A30D',
    secondaryColor: '#D4A349',
    portraitSvgType: 'composer',
    customImage: '/portraits/kalyanji-anandji.jpg',
    summary:
      'Trailblazing brothers who scored over 250 films, introduced electronic keyboards like the Clavioline to Indian cinema, and bridged classical poetry with joyous folk-pop energy.',
    biography: [
      'Born to a Kutchi Jain family in Gujarat and raised in Bombay, Kalyanji Virji Shah and his younger brother Anandji Virji Shah began by learning music from a traditional teacher before entering film orchestras as instrumentalists—most famously Kalyanji playing the iconic Clavioline "been" solo in Nagin (1954).',
      'Joining forces formally in 1959 with Satta Bazaar, the duo proved remarkably versatile: crafting classical-poetry masterpieces like Saraswatichandra, patriotic anthems like Upkar ("Mere Desh Ki Dharti"), and unforgettable rhythmic showstoppers in Don, Muqaddar Ka Sikandar, and Qurbani.',
      'Generous mentors as well as hitmakers, they nurtured future luminaries including composer duo Laxmikant–Pyarelal, composer Viju Shah, and vocalists Alka Yagnik, Sadhana Sargam, and Sapna Mukherjee.'
    ],
    milestones: [
      { year: '1954', event: 'Kalyanji played the pioneering electronic Clavioline snake-charmer melody in Hemant Kumar’s Nagin.' },
      { year: '1968', event: 'Won the National Film Award for Best Music Direction for Saraswatichandra.' },
      { year: '1975', event: 'Awarded the Filmfare Best Music Director trophy for Kora Kagaz.' },
      { year: '1992', event: 'Both brothers were honored with the Padma Shri for their contribution to Indian music.' }
    ],
    styleHallmarks: [
      {
        term: 'Instrumental Innovation',
        desc: 'Early champions of the Clavioline, electric guitars, and vibrant percussion layered over Indian melodic phrasing.'
      },
      {
        term: 'Poetic-to-Festive Versatility',
        desc: 'Equally at ease with raga-steeped pathos ("Chandan Sa Badan") and buoyant folk dance ("Khaike Paan Banaraswala").'
      },
      {
        term: 'Generational Mentorship',
        desc: 'Trained arrangers and singers who carried Hindi cinema’s orchestral craft through the 1980s and 1990s.'
      }
    ],
    lineage: {
      roots: 'Kutchi–Gujarati Musical Heritage & Bombay Studio Orchestras',
      guru: 'Traditional Classical Training & Early Studio Collaborations with Hemant Kumar',
      gurubhais: ['Lata Mangeshkar', 'Mukesh', 'Naushad'],
      disciples: ['Laxmikant–Pyarelal (Former Assistants)', 'Viju Shah', 'Alka Yagnik', 'Sadhana Sargam']
    },
    signatureRaga: {
      name: 'Raga Yaman Kalyan',
      devanagari: 'राग यमन कल्याण',
      thaat: 'Kalyan Thaat',
      timeOfDay: 'Evening (Sandhya)',
      mood: 'Lyrical, warm, and romantic',
      aroha: ['S', 'R', 'G', 'M', 'P', 'D', 'N', "S'"],
      avaroha: ["S'", 'N', 'D', 'P', 'M', 'G', 'm', 'G', 'R', 'S'],
      pakad: ['N', 'R', 'G', 'm', 'G', 'R', 'S'],
      notesExplanation:
        'Blends Yaman’s luminous Tivra Ma (M) with gentle touches of Shuddha Ma (m) in descent—heard in their timeless classic "Chandan Sa Badan".'
    },
    signatureTaal: KEHERWA,
    listeningGuides: [
      {
        title: 'Chandan Sa Badan (Saraswatichandra, 1968 • Sung by Mukesh)',
        duration: '03:25',
        focus: 'A tender Raga Yaman Kalyan gem pairing serene strings with Mukesh’s heartfelt simplicity.',
        searchQuery: 'Kalyanji Anandji Chandan Sa Badan Saraswatichandra'
      },
      {
        title: 'Pal Pal Dil Ke Paas (Blackmail, 1973) & Khaike Paan Banaraswala (Don, 1978)',
        duration: '05:25',
        focus: 'Contrast the intimate accordion-and-guitar lyricism of Blackmail with the irrepressible Banarasi Keherwa folk bounce of Don.',
        searchQuery: 'Kalyanji Anandji Pal Pal Dil Ke Paas Blackmail'
      }
    ]
  },
  {
    id: 'kl-saigal',
    name: 'K.L. Saigal',
    devanagari: 'के. एल. सहगल',
    honorific: 'First Superstar of Indian Cinema • Pioneer of Film Vocalism',
    lifespan: '1904 – 1947',
    tradition: 'Film & Stage',
    instrument: 'Film, Ghazal & Thumri Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'New Theatres Calcutta & Sufi–Classical Vocal Tradition',
    timbre: 'vocal',
    accentColor: '#0284C7',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/kl-saigal.jpg',
    summary:
      'The magnetic singer-actor whose deeply expressive, unhurried baritone-tenor laid the very blueprint for Hindi film singing and inspired Mukesh, Lata Mangeshkar, and Kishore Kumar.',
    biography: [
      'Born Kundan Lal Saigal in Jammu, he absorbed folk songs, Ramlila bhajans, and Sufi mysticism under Jammu saint Salman Yussuf before working briefly as a railway timekeeper and typewriter salesman in Calcutta.',
      'Discovered by B.N. Sircar’s New Theatres and paired with composers R.C. Boral and Pankaj Mullick, Saigal became India’s first singing superstar through Devdas (1935/1936), Street Singer (1938), and later Bombay triumphs like Tansen (1943) and Shahjehan (1946) with Naushad.',
      'Before modern playback overdubbing became standard, Saigal famously sang live on camera, bringing the quiet intimacy of the microphone and the soul of classical Bhairavi and Mirza Ghalib ghazals directly to Indian audiences.'
    ],
    milestones: [
      { year: '1932', event: 'Signed with New Theatres Calcutta, pioneering microphone-intimate vocalism in Indian talkies.' },
      { year: '1936', event: 'Starred and sang in Devdas, making "Balam Aaye Baso More Man Mein" an instant classic.' },
      { year: '1938', event: 'Recorded the iconic Raga Bhairavi thumri "Babul Mora Naihar Chhooto Hi Jaye" live on set in Street Singer.' },
      { year: '1946', event: 'Collaborated with Naushad in Shahjehan, delivering the haunting masterpiece "Jab Dil Hi Toot Gaya".' }
    ],
    styleHallmarks: [
      {
        term: 'Microphone Intimacy',
        desc: 'Shifted Indian cinema away from theatrical shouting toward conversational, deeply personal crooning.'
      },
      {
        term: 'Raga Bhairavi & Ghazal Diction',
        desc: 'Infused Mirza Ghalib’s Urdu couplets and classical thumris with poignant nasal resonance and crystalline diction.'
      },
      {
        term: 'Foundational Influence',
        desc: 'Served as the direct musical touchstone for Mukesh, Kishore Kumar, Mohammed Rafi, and Lata Mangeshkar.'
      }
    ],
    lineage: {
      roots: 'Jammu Sufi Devotional Tradition & New Theatres Calcutta',
      guru: 'Sufi Saint Salman Yussuf (Early Inspiration) & R.C. Boral / Pankaj Mullick',
      gurubhais: ['Naushad', 'Ustad Faiyaz Khan (Admired Contemporary)'],
      disciples: ['Mukesh (Manasika Shishya)', 'Lata Mangeshkar (Deeply Inspired)', 'Kishore Kumar (Inspired)']
    },
    signatureRaga: {
      name: 'Raga Bhairavi',
      devanagari: 'राग भैरवी',
      thaat: 'Bhairavi Thaat',
      timeOfDay: 'Morning & Concert Finale',
      mood: 'Compassionate, devotional, and bittersweet',
      aroha: ['S', 'r', 'g', 'm', 'P', 'd', 'n', "S'"],
      avaroha: ["S'", 'n', 'd', 'P', 'm', 'g', 'r', 'S'],
      pakad: ['g', 'm', 'd', 'P', 'g', 'm', 'r', 'S'],
      notesExplanation:
        'Uses Komal Re, Ga, Dha, and Ni—the timeless scale of Wajid Ali Shah’s thumri "Babul Mora" that Saigal immortalized in Street Singer.'
    },
    signatureTaal: KEHERWA,
    listeningGuides: [
      {
        title: 'Babul Mora Naihar Chhooto Hi Jaye (Street Singer, 1938)',
        duration: '03:20',
        focus: 'Sung live while walking on set—listen to how every Komal swar of Raga Bhairavi carries understated pathos.',
        searchQuery: 'KL Saigal Babul Mora Naihar Chhooto Hi Jaye'
      },
      {
        title: 'Jab Dil Hi Toot Gaya (Shahjehan, 1946 • Composed by Naushad)',
        duration: '03:24',
        focus: 'Saigal’s swan song with Naushad—famed for its mournful poise and effortless vocal control.',
        searchQuery: 'KL Saigal Jab Dil Hi Toot Gaya Shahjehan Naushad'
      }
    ]
  },
  {
    id: 'mukesh',
    name: 'Mukesh',
    devanagari: 'मुकेश',
    honorific: 'National Film Award Winner • Voice of Pathos',
    lifespan: '1923 – 1976',
    tradition: 'Film & Stage',
    instrument: 'Playback Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'Golden-Era Hindi Playback (K.L. Saigal Lineage)',
    timbre: 'vocal',
    accentColor: '#64748B',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/mukesh.jpg',
    summary:
      'One of Hindi cinema’s immortal playback pillars—a warm, unvarnished voice of human vulnerability forever linked with Raj Kapoor and beloved for timeless ballads and the Tulsi Ramayana.',
    biography: [
      'Born Mukesh Chand Mathur in Delhi, he grew up idolizing K.L. Saigal and trained in vocal fundamentals under Pandit Jagannath Prasad before actor Motilal spotted him singing at a sister’s wedding and brought him to Bombay.',
      'His 1945 breakthrough "Dil Jalta Hai To Jalne De" sounded so remarkably close to his idol that Saigal himself reportedly exclaimed he didn’t remember recording it—yet Mukesh soon forged a tender, unmistakable voice of his own under Naushad, Shankar–Jaikishan, Salil Chowdhury, and Kalyanji–Anandji.',
      'Forever celebrated as the musical soul of Raj Kapoor ("Awaara Hoon", "Jeena Yahan Marna Yahan") and winner of the National Film Award for "Kai Baar Yunhi Dekha Hai" (Rajnigandha), Mukesh also left behind an adored devotional rendition of the Ramcharitmanas.'
    ],
    milestones: [
      { year: '1945', event: 'Scored his first hit "Dil Jalta Hai To Jalne De" in Pehli Nazar, composed by Anil Biswas.' },
      { year: '1951', event: 'Sang "Awaara Hoon" for Raj Kapoor’s Awaara, becoming an international cultural phenomenon across Asia and the USSR.' },
      { year: '1974', event: 'Won the National Film Award for Best Male Playback Singer for "Kai Baar Yunhi Dekha Hai" (Rajnigandha).' },
      { year: '1976', event: 'Earned his fourth Filmfare Award for "Kabhi Kabhie Mere Dil Mein" in his final year.' }
    ],
    styleHallmarks: [
      {
        term: 'Unadorned Emotional Honesty',
        desc: 'Shunned vocal pyrotechnics in favor of heartfelt simplicity that made listeners feel he was singing directly to them.'
      },
      {
        term: 'Velvet Mid-Range & Pathos',
        desc: 'Unmatched warmth in the middle register, ideally suited to melancholy reflection, hope, and devotion.'
      },
      {
        term: 'Global Cultural Resonance',
        desc: 'Carried Hindi film song to Russia, Central Asia, and the Middle East through iconic Raj Kapoor anthems.'
      }
    ],
    lineage: {
      roots: 'Delhi Musical Tradition & K.L. Saigal Vocal Inspiration',
      guru: 'K.L. Saigal (Manasika Guru) & Pandit Jagannath Prasad',
      gurubhais: ['Lata Mangeshkar', 'Naushad', 'Kalyanji–Anandji'],
      disciples: ['Nitin Mukesh (Son & Playback Singer)', 'Neil Nitin Mukesh (Grandson)']
    },
    signatureRaga: {
      name: 'Raga Bhairavi',
      devanagari: 'राग भैरवी',
      thaat: 'Bhairavi Thaat',
      timeOfDay: 'Morning & Reflective Hours',
      mood: 'Tender, soulful, and deeply empathetic',
      aroha: ['S', 'r', 'g', 'm', 'P', 'd', 'n', "S'"],
      avaroha: ["S'", 'n', 'd', 'P', 'm', 'g', 'r', 'S'],
      pakad: ['m', 'g', 'r', 'S', 'd', 'n', 'S'],
      notesExplanation:
        'Bhairavi’s gentle flat notes underlie many of Mukesh’s most poignant melodies, including "Dost Dost Na Raha" and "Jeena Yahan Marna Yahan".'
    },
    signatureTaal: DADRA,
    listeningGuides: [
      {
        title: 'Kahin Door Jab Din Dhal Jaye (Anand, 1971 • Salil Chowdhury)',
        duration: '03:24',
        focus: 'Listen to the serene phrasing and quiet dusk-hour reflection that epitomize Mukesh’s mature artistry.',
        searchQuery: 'Mukesh Kahin Door Jab Din Dhal Jaye Anand'
      },
      {
        title: 'Kabhi Kabhie Mere Dil Mein (Kabhi Kabhie, 1976 • Khayyam)',
        duration: '04:55',
        focus: 'A tender poetic recital where Mukesh floats effortlessly over delicate santoor and string accompaniment.',
        searchQuery: 'Mukesh Kabhi Kabhie Mere Dil Mein'
      }
    ]
  },
  {
    id: 'ghantasala',
    name: 'Ghantasala',
    devanagari: 'घंटसाला',
    honorific: 'Padma Shri • Gaana Gandharva',
    lifespan: '1922 – 1974',
    tradition: 'Film & Stage',
    instrument: 'Playback & Carnatic Vocal / Composer',
    instrumentFamily: 'Vocal',
    gharana: 'Andhra Carnatic & Telugu Film Tradition',
    timbre: 'vocal',
    accentColor: '#4D7C0F',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/ghantasala.jpg',
    summary:
      'Known across South India as "Gaana Gandharva," Ghantasala Venkateswara Rao brought rigorous Vizianagaram Carnatic mastery to over 10,000 songs, over 100 film scores, and the beloved Telugu Bhagavad Gita.',
    biography: [
      'Born in Chowtapalli in Andhra Pradesh, Ghantasala inherited devotional music from his father Ghantasala Soorayya and walked barefoot to Vizianagaram to graduate with top honors in Carnatic music under Patrayani Sitarama Sastry at Maharaja’s Music College.',
      'A fervent patriot imprisoned for eighteen months during the 1942 Quit India Movement, he went on to shape the golden era of Telugu and South Indian cinema as both composer and premier playback singer—creating classics for Mayabazar, Lava Kusa, Devadasu, and Patala Bhairavi.',
      'His towering, resonant voice could glide from demanding Hindustani-Carnatic showpieces like "Shiva Shankari" (Raga Darbari Kanada) to intimate folk ballads and his immortal, universally revered musical rendering of the Bhagavad Gita.'
    ],
    milestones: [
      { year: '1941', event: 'Graduated as Vidwan in Carnatic music from Maharaja’s Government College of Music, Vizianagaram.' },
      { year: '1942', event: 'Participated in the Quit India Movement and was imprisoned in Alipore Jail.' },
      { year: '1957', event: 'Composed and sang for the cinematic landmark Mayabazar, cementing his legendary status.' },
      { year: '1970', event: 'Awarded the Padma Shri by the Government of India; later recorded his iconic Telugu Bhagavad Gita.' }
    ],
    styleHallmarks: [
      {
        term: 'Vizianagaram Classical Command',
        desc: 'Sang complex Carnatic and Hindustani ragas with thunderous resonance and crystal-clear Telugu and Sanskrit diction.'
      },
      {
        term: 'Padya Natakam & Devotional Drama',
        desc: 'Mastered dramatic Telugu mythological verse (padyam) and philosophical scripture with deep emotional gravity.'
      },
      {
        term: 'Composer–Singer Synergy',
        desc: 'Scored more than a hundred films, seamlessly uniting temple melodies, folk percussion, and cinematic orchestration.'
      }
    ],
    lineage: {
      roots: 'Vizianagaram Carnatic College & Andhra Padya Natakam Heritage',
      guru: 'Ghantasala Soorayya (Father) & Patrayani Sitarama Sastry',
      gurubhais: ['Adibhatla Narayana Das (Vizianagaram Tradition)', 'Dr. M. Balamuralikrishna'],
      disciples: ['S.P. Balasubrahmanyam (Mentored & Inspired)', 'Ghantasala Ratnakumar']
    },
    signatureRaga: {
      name: 'Raga Darbari Kanada (Film Classical Showcase)',
      devanagari: 'राग दरबारी कानड़ा',
      thaat: 'Asavari Thaat',
      timeOfDay: 'Late Night',
      mood: 'Majestic, intense, and awe-inspiring',
      aroha: ['S', 'R', 'g', 'm', 'P', 'd', 'n', "S'"],
      avaroha: ["S'", 'd', 'n', 'P', 'm', 'P', 'g', 'm', 'R', 'S'],
      pakad: ['g', 'm', 'R', 'S', 'd', 'n', 'S'],
      notesExplanation:
        'Showcases dramatic oscillation (andolan) on Komal Ga and Komal Dha—famously conquered by Ghantasala in the tour-de-force "Shiva Shankari".'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Shiva Shankari (Jagadeka Veeruni Katha, 1961 • Raga Darbari Kanada)',
        duration: '06:08',
        focus: 'One of Indian cinema’s most demanding classical vocal feats—listen for the rapid taans and majestic breath control.',
        searchQuery: 'Ghantasala Shiva Shankari Jagadeka Veeruni Katha'
      },
      {
        title: 'Bhagavad Gita (Complete Telugu Musical Rendering)',
        duration: '45:00',
        focus: 'Experience Ghantasala’s serene Sanskrit shloka chanting paired with lyrical Telugu poetic exposition.',
        searchQuery: 'Ghantasala Bhagavad Gita Telugu'
      }
    ]
  },
  {
    id: 'bal-gandharva',
    name: 'Bal Gandharva',
    devanagari: 'बाल गंधर्व',
    honorific: 'Padma Bhushan • Nat Samrat • Marathi Natya Sangeet Icon',
    lifespan: '1888 – 1967',
    tradition: 'Film & Stage',
    instrument: 'Natya Sangeet & Classical Stage Vocal',
    instrumentFamily: 'Vocal',
    gharana: 'Gwalior–Agra–Jaipur Synthesis (Bhaskarbuwa Bakhale Lineage)',
    timbre: 'vocal',
    accentColor: '#65A30D',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/bal-gandharva.jpg',
    summary:
      'Born Narayan Shripad Rajhans, Bal Gandharva was the sovereign of Marathi Sangeet Natak (musical theatre), bringing refined Hindustani classical ragas to vibrant public stages across Maharashtra.',
    biography: [
      'Born in Nagthane in Satara district, young Narayan sang with such celestial grace that freedom leader Lokmanya Bal Gangadhar Tilak christened him "Bal Gandharva" (child celestial singer) in 1898.',
      'Joining the Kirloskar Natak Mandali and later founding his own Gandharva Natak Mandali in 1913, he trained under the legendary Pandit Bhaskarbuwa Bakhale—master of the Gwalior, Agra, and Jaipur-Atrauli styles—and collaborated with composers Govindrao Tembe and Master Krishnarao.',
      'Playing iconic female heroines on stage during an era when women rarely acted in public theatre, Bal Gandharva starred in twenty-seven classic musical dramas including Sangeet Manapman, Swayamwar, and Ekach Pyala, shaping fashion, speech, and classical musical taste for generations.'
    ],
    milestones: [
      { year: '1898', event: 'Given the immortal title "Bal Gandharva" by Lokmanya Bal Gangadhar Tilak after hearing him sing.' },
      { year: '1913', event: 'Founded Gandharva Natak Mandali, elevating Marathi Sangeet Natak to lavish artistic heights.' },
      { year: '1955', event: 'Honored with the Sangeet Natak Akademi President’s Award.' },
      { year: '1964', event: 'Conferred the Padma Bhushan by the Government of India.' }
    ],
    styleHallmarks: [
      {
        term: 'Natya Sangeet Classicism',
        desc: 'Distilled full Hindustani khayal, thumri, and tappas into dramatic stage songs (Natyageet) without sacrificing raga purity.'
      },
      {
        term: 'Expressive Abhinaya & Grace',
        desc: 'Fused subtle theatrical gesture with effortless tanas and luminous upper-register phrasing.'
      },
      {
        term: 'Triveni Gharana Training',
        desc: 'Absorbed Gwalior, Agra, and Jaipur-Atrauli aesthetics directly from his guru Pandit Bhaskarbuwa Bakhale.'
      }
    ],
    lineage: {
      roots: 'Maharashtra Sangeet Natak & Pandit Bhaskarbuwa Bakhale Parampara',
      guru: 'Pandit Bhaskarbuwa Bakhale & Mehboob Khan',
      gurubhais: ['Master Krishnarao', 'Govindrao Tembe', 'Pandit Deenanath Mangeshkar'],
      disciples: ['Vasantrao Deshpande (Inspired)', 'Jaymala Shiledar', 'Sudhir Phadke (Inspired)']
    },
    signatureRaga: {
      name: 'Raga Bhimpalasi',
      devanagari: 'राग भीमपलासी',
      thaat: 'Kafi Thaat',
      timeOfDay: 'Late Afternoon',
      mood: 'Tender, yearning, and deeply expressive',
      aroha: ['n', 'S', 'g', 'm', 'P', 'n', "S'"],
      avaroha: ["S'", 'n', 'D', 'P', 'm', 'g', 'R', 'S'],
      pakad: ['n', 'S', 'm', 'g', 'P', 'm', 'g', 'R', 'S'],
      notesExplanation:
        'Omits Re and Dha in ascent and dwells tenderly on Shuddha Ma (m)—a cornerstone raga of classic Marathi Natya Sangeet.'
    },
    signatureTaal: TEENTAAL,
    listeningGuides: [
      {
        title: 'Nahi Me Bolat Natha & Shura Mi Vandile (Sangeet Manapman)',
        duration: '06:30',
        focus: 'Hear how Bal Gandharva turns classical bandishes into sparkling theatrical dialogue with crystalline clarity.',
        searchQuery: 'Bal Gandharva Nahi Me Bolat Natha Sangeet Manapman'
      },
      {
        title: 'Natha Ha Majha (Sangeet Swayamwar)',
        duration: '04:15',
        focus: 'Archival 78 RPM stage classic showcasing his poised Bhimpalasi–Kafi sensibility and unmistakable sweetness.',
        searchQuery: 'Bal Gandharva Natha Ha Majha Swayamwar'
      }
    ]
  },
  {
    id: 'sudhir-phadke',
    name: 'Sudhir Phadke ("Babuji")',
    devanagari: 'सुधीर फडके ("बाबूजी")',
    honorific: 'Swaragandharva • Creator of Geet Ramayan',
    lifespan: '1919 – 2002',
    tradition: 'Film & Stage',
    instrument: 'Sugam Sangeet Vocal & Composer',
    instrumentFamily: 'Vocal',
    gharana: 'Kolhapur Hindustani Classical & Marathi Sugam Sangeet',
    timbre: 'vocal',
    accentColor: '#E11D48',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/sudhir-phadke.jpg',
    summary:
      'Affectionately called "Babuji," Sudhir Phadke defined Marathi Sugam Sangeet (light classical song) and composed the monumental 56-song epic Geet Ramayan, cherished across generations.',
    biography: [
      'Born Ram Phadke in Kolhapur, he trained in Hindustani classical vocal music under Pandit Wamanrao Padhye before joining Prabhat Film Company in Pune in 1946, where his melodious sensitivity quickly set a new benchmark for Marathi and Hindi film scores.',
      'Between 1955 and 1956, in historic collaboration with poet G.D. Madgulkar ("GaDiMa") for All India Radio Pune, Phadke composed and premiered one song every week for a full year—creating the fifty-six-song masterpiece Geet Ramayan, which remains a cultural pillar of Maharashtra.',
      'Across more than a hundred Marathi and Hindi films—including the timeless Raga Bhupali gem "Jyoti Kalash Chhalke" (Bhabhi Ki Chudiyan)—Phadke’s golden baritone and disciplined classical sense bridged temple devotion, poetry, and modern cinema.'
    ],
    milestones: [
      { year: '1946', event: 'Joined Pune’s famed Prabhat Film Company as music director, launching a five-decade career.' },
      { year: '1955', event: 'Began broadcasting Geet Ramayan weekly on AIR Pune with poet G.D. Madgulkar (56 songs in total).' },
      { year: '1963', event: 'Won the National Film Award for Haa Maza Marg Ekala.' },
      { year: '1991', event: 'Honored with the Sangeet Natak Akademi Award for Creative and Sugam Sangeet.' }
    ],
    styleHallmarks: [
      {
        term: 'Bhavgeet & Poetic Fidelity',
        desc: 'Crafted melodies that illuminate every nuance of Marathi and Hindi poetry without overpowering the verse.'
      },
      {
        term: 'Geet Ramayan Raga Tapestry',
        desc: 'Set fifty-six narrative episodes of the Ramayana across diverse ragas tailored to each dramatic mood.'
      },
      {
        term: 'Dignified Classical Restraint',
        desc: 'Balanced Kolhapur classical discipline with accessible, unforgettable phrasing in both solo vocals and film scores.'
      }
    ],
    lineage: {
      roots: 'Kolhapur Hindustani Classical & Pune Prabhat Musical Heritage',
      guru: 'Pandit Wamanrao Padhye',
      gurubhais: ['Lata Mangeshkar', 'Asha Bhosle', 'Bal Gandharva (Marathi Stage Predecessor)'],
      disciples: ['Shridhar Phadke (Son & Composer)', 'Marathi Sugam Sangeet Tradition']
    },
    signatureRaga: {
      name: 'Raga Bhupali',
      devanagari: 'राग भूपाली',
      thaat: 'Kalyan Thaat',
      timeOfDay: 'Early Evening (Pratham Prahar)',
      mood: 'Auspicious, serene, and radiant',
      aroha: ['S', 'R', 'G', 'P', 'D', "S'"],
      avaroha: ["S'", 'D', 'P', 'G', 'R', 'S'],
      pakad: ['G', 'R', 'S', 'D', 'S', 'R', 'G', 'P', 'G', 'R', 'S'],
      notesExplanation:
        'A pure five-note pentatonic scale (omitting Ma and Ni), glowing with morning-lamp clarity in Phadke’s beloved "Jyoti Kalash Chhalke".'
    },
    signatureTaal: KEHERWA,
    listeningGuides: [
      {
        title: 'Geet Ramayan — "Swaraleela" & "Paradheen Aahe Jagati"',
        duration: '08:15',
        focus: 'Listen to Babuji’s warm, storytelling baritone turning epic philosophy into intimate household melody.',
        searchQuery: 'Sudhir Phadke Geet Ramayan Paradheen Aahe Jagati'
      },
      {
        title: 'Jyoti Kalash Chhalke (Bhabhi Ki Chudiyan, 1961 • Sung by Lata Mangeshkar)',
        duration: '03:32',
        focus: 'One of Indian cinema’s purest Raga Bhupali compositions, radiant with dawn imagery and gentle rhythm.',
        searchQuery: 'Sudhir Phadke Jyoti Kalash Chhalke Lata Mangeshkar'
      }
    ]
  },
  {
    id: 'jafar-husain-khan',
    name: 'Ustad Jafar Husain Khan',
    devanagari: 'उस्ताद ज़फ़र हुसैन खान',
    honorific: 'Badauni Qawwali & Classical Sufi Maestro',
    lifespan: '1931 – 1998',
    tradition: 'Folk & Devotional',
    instrument: 'Qawwali Vocal & Harmonium',
    instrumentFamily: 'Vocal',
    gharana: 'Badaun Qawwali & Rampur–Sahaswan Lineage',
    timbre: 'vocal',
    accentColor: '#0284C7',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/jafar-husain-khan.jpg',
    summary:
      'A revered guardian of classical North Indian Qawwali from Badaun whose rigorous khayal training under Rampur–Sahaswan masters elevated Sufi devotional gatherings to scholarly majesty.',
    biography: [
      'Born in Badaun in Uttar Pradesh—a historic center of Sufi scholarship and Hindustani music—Ustad Jafar Husain Khan received rare dual grounding in both classical music and traditional Qawwali.',
      'He learned raga craft from Padma Bhushan Ustad Mushtaq Hussain Khan of the Rampur–Sahaswan Gharana, sitar from Ustad Wahid Khan, and sacred Sufi repertoire from Qawwali elders Ustad Ghulam Ahmad and Ustad Bande Hussain.',
      'Performing across India’s famed dargahs, classical festivals, and acclaimed Music Today recordings, he preserved centuries-old Persian and Hindavi verses of Amir Khusrau—including "Man Kunto Maula" and "Chhap Tilak Sab Chhini Re"—with crystalline raga purity and electrifying ensemble hand-clapping.'
    ],
    milestones: [
      { year: '1940s', event: 'Trained in Hindustani raga under Rampur–Sahaswan doyen Ustad Mushtaq Hussain Khan.' },
      { year: '1960s', event: 'Became a leading custodian of traditional classical Qawwali from Badaun across North India.' },
      { year: '1990s', event: 'Recorded landmark classical Qawwali albums preserving Amir Khusrau’s sacred Persian and Braj compositions.' }
    ],
    styleHallmarks: [
      {
        term: 'Classical Khayal–Qawwali Fusion',
        desc: 'Anchored ecstatic Sufi singing in authentic Rampur–Sahaswan raga grammar, sparkling sargam, and crisp taans.'
      },
      {
        term: 'Amir Khusrau Heritage',
        desc: 'Preserved traditional qaul, qalbana, and rang compositions in Persian, Urdu, and Braj Bhasha.'
      },
      {
        term: 'Ensemble Call-and-Response',
        desc: 'Built hypnotic devotional momentum through driving Keherwa hand-claps, harmonium surges, and choral refrains.'
      }
    ],
    lineage: {
      roots: 'Badaun Sufi Dargah Tradition & Rampur–Sahaswan Gharana',
      guru: 'Ustad Mushtaq Hussain Khan, Ustad Wahid Khan, Ustad Ghulam Ahmad & Ustad Bande Hussain',
      gurubhais: ['Rampur–Sahaswan & Traditional Qawwali Custodians'],
      disciples: ['Wajahat Hussain Khan', 'Badauni Qawwali Ensemble']
    },
    signatureRaga: {
      name: 'Raga Khamaj',
      devanagari: 'राग खमाज',
      thaat: 'Khamaj Thaat',
      timeOfDay: 'Late Evening',
      mood: 'Ecstatic, graceful, and devotional',
      aroha: ['S', 'G', 'm', 'P', 'D', 'N', "S'"],
      avaroha: ["S'", 'n', 'D', 'P', 'm', 'G', 'R', 'S'],
      pakad: ['G', 'm', 'P', 'D', 'n', 'D', 'P', 'm', 'G'],
      notesExplanation:
        'Uses Shuddha Ni (N) in ascent and Komal Ni (n) in descent—a beloved vehicle for Sufi Qawwali classics like "Chhap Tilak Sab Chhini Re".'
    },
    signatureTaal: KEHERWA,
    listeningGuides: [
      {
        title: 'Chhap Tilak Sab Chhini Re (Amir Khusrau Classic)',
        duration: '14:20',
        focus: 'Listen to how Ustad Jafar Husain Khan weaves classical sargam improvisations seamlessly into ecstatic choral claps.',
        searchQuery: 'Ustad Jafar Husain Khan Chhap Tilak Sab Chhini'
      },
      {
        title: 'Man Kunto Maula & Nami Danam Che Manzil Bood',
        duration: '12:45',
        focus: 'Traditional opening Sufi Qaul showcasing deep Persian pronunciation, harmonium interplay, and soaring vocal authority.',
        searchQuery: 'Ustad Jafar Husain Khan Man Kunto Maula Qawwali'
      }
    ]
  },
  {
    id: 'bindhyabasini-devi',
    name: 'Bindhyabasini Devi',
    devanagari: 'विंध्यवासिनी देवी',
    honorific: 'Padma Shri • Sangeet Natak Akademi Fellow • Bihar Kokila',
    lifespan: '1920 – 2006',
    tradition: 'Folk & Devotional',
    instrument: 'Folk Vocal (Maithili, Bhojpuri & Magahi)',
    instrumentFamily: 'Vocal',
    gharana: 'Vindhya Kala Mandir & Mithila–Bhojpuri Folk Parampara',
    timbre: 'vocal',
    accentColor: '#DB2777',
    secondaryColor: '#D4A349',
    portraitSvgType: 'vocal',
    customImage: '/portraits/bindhyabasini-devi.jpg',
    summary:
      'Revered as the "Bihar Kokila" (Nightingale of Bihar), Bindhyabasini Devi dedicated her life to documenting, teaching, and immortalizing Maithili, Bhojpuri, and Magahi folk songs on national stages.',
    biography: [
      'Born in Muzaffarpur in Bihar, Bindhyabasini Devi grew up steeped in the rich seasonal and ceremonial song traditions of eastern India—vivah geet (wedding songs), sohar (birth songs), kajri (monsoon), chaiti (spring), and bhajans.',
      'To preserve these oral treasures for future generations, she founded Vindhya Kala Mandir in Patna—an academy affiliated with Bhatkhande Music University in Lucknow that trained hundreds of young vocalists in both classical foundations and Bihar’s regional folk arts.',
      'Honored with the Padma Shri in 1974, the Sangeet Natak Akademi Award in 1991, and the Akademi’s highest Fellowship in 2006, she also brought authentic Bihari folk melody to classic Indian cinema with "Chhote Dulha Ke" in Chhath Maiya and Bhojpuri recordings.'
    ],
    milestones: [
      { year: '1950s', event: 'Founded Vindhya Kala Mandir in Patna to preserve and teach Bihar’s folk and classical vocal heritage.' },
      { year: '1974', event: 'Conferred the Padma Shri by the Government of India for pioneering folk music preservation.' },
      { year: '1991', event: 'Received the Sangeet Natak Akademi Award for Folk Music of Bihar.' },
      { year: '2006', event: 'Elected a Fellow of the Sangeet Natak Akademi (Akademi Ratna) in recognition of lifetime mastery.' }
    ],
    styleHallmarks: [
      {
        term: 'Seasonal Folk Cycles (Kajri & Chaiti)',
        desc: 'Evoked the monsoons, spring harvests, and family rituals of Mithila and Bhojpur with authentic dialect and cadence.'
      },
      {
        term: 'Oral Archive Preservation',
        desc: 'Collected and notated hundreds of rural women’s ceremonial songs before they could fade from memory.'
      },
      {
        term: 'Classical–Folk Pedagogy',
        desc: 'Bridged village oral repertoire with structured institutional training at Vindhya Kala Mandir.'
      }
    ],
    lineage: {
      roots: 'Maithili, Bhojpuri & Magahi Oral Folk Traditions of Bihar',
      guru: 'Traditional Mithila–Bhojpuri Oral Custodians & Bhatkhande Classical Tradition',
      gurubhais: ['Sharda Sinha (Fellow Bihar Folk Torchbearer)'],
      disciples: ['Shobha Sinha (Daughter-in-Law & Director)', 'Vindhya Kala Mandir Vocalists']
    },
    signatureRaga: {
      name: 'Raga Pahadi / Chaiti–Kajri Folk Mode',
      devanagari: 'चैती–कजरी लोक राग',
      thaat: 'Khamaj / Bilawal Folk Synthesis',
      timeOfDay: 'Spring (Chaitra) & Monsoon Evenings',
      mood: 'Festive, earthy, and deeply affectionate',
      aroha: ['S', 'R', 'G', 'P', 'D', "S'"],
      avaroha: ["S'", 'n', 'D', 'P', 'm', 'G', 'R', 'S'],
      pakad: ['G', 'P', 'D', 'P', 'm', 'G', 'R', 'S'],
      notesExplanation:
        'Reflects the open pentatonic lift and gentle Komal Ni (n) inflection characteristic of eastern Indian Chaiti, Kajri, and Vivah Geet.'
    },
    signatureTaal: DADRA,
    listeningGuides: [
      {
        title: 'Chhote Dulha Ke (Traditional Vivah Geet)',
        duration: '04:10',
        focus: 'Listen for the joyful 6-beat Dadra lilt, dholak cadence, and unmistakable warmth of Bihari wedding folklore.',
        searchQuery: 'Bindhyabasini Devi Chhote Dulha Ke'
      },
      {
        title: 'Maithili & Bhojpuri Folk Classics (Sangeet Natak Akademi Archives)',
        duration: '08:30',
        focus: 'Notice the seamless storytelling phrasing and rhythmic interplay with harmonium and folk percussion.',
        searchQuery: 'Bindhyabasini Devi Maithili Bhojpuri folk songs'
      }
    ]
  },
  {
    id: 'ram-dayal-munda',
    name: 'Dr. Ram Dayal Munda',
    devanagari: 'डॉ. राम दयाल मुंडा',
    honorific: 'Padma Shri • Custodian of Jharkhand Adivasi Music & Dance',
    lifespan: '1939 – 2011',
    tradition: 'Folk & Devotional',
    instrument: 'Mandar, Nagara, Bansuri & Tribal Vocal',
    instrumentFamily: 'Percussion',
    gharana: 'Jharkhand Akhra Tribal Music & Dance Tradition',
    timbre: 'percussion',
    accentColor: '#0EA5E9',
    secondaryColor: '#D4A349',
    portraitSvgType: 'mridangam',
    customImage: '/portraits/ram-dayal-munda.jpg',
    summary:
      'Scholar, linguist, university vice-chancellor, Member of Parliament, and exuberant folk percussionist-flautist who revived Jharkhand’s village akharas with his rallying motto: "Dance to survive!"',
    biography: [
      'Born in Diuri village near Ranchi in Jharkhand, Ram Dayal Munda grew up inside the communal music-and-dance circles (akharas) of the Munda people before earning a PhD in Linguistics from the University of Chicago and teaching at the University of Minnesota.',
      'Returning home to establish Ranchi University’s Department of Tribal and Regional Languages—and later serving as its Vice-Chancellor and as a nominated Member of Parliament in the Rajya Sabha—he championed indigenous music, language, and ecological wisdom worldwide.',
      'Equally at home playing the double-headed clay mandar drum, bamboo bansuri, and singing Mundari and Sadri songs, he led India’s cultural troupe to the Festival of India in the USSR (1987) and earned both the Sangeet Natak Akademi Award (2007) and the Padma Shri (2010).'
    ],
    milestones: [
      { year: '1975', event: 'Earned his PhD in Linguistics from the University of Chicago and championed indigenous cultural studies.' },
      { year: '1986', event: 'Became Vice-Chancellor of Ranchi University and spearheaded the revival of village akharas across Jharkhand.' },
      { year: '1987', event: 'Led India’s tribal music and dance delegation to the Festival of India in the Soviet Union.' },
      { year: '2010', event: 'Awarded the Padma Shri and nominated to the Rajya Sabha in recognition of his cultural leadership.' }
    ],
    styleHallmarks: [
      {
        term: 'Akhara Communal Circle',
        desc: 'Celebrated music as participatory democracy—where singers, mandar drummers, and dancers move as one living organism.'
      },
      {
        term: 'Seasonal Adivasi Rhythms',
        desc: 'Preserved Sarhul (spring), Karma (harvest), and Jadur rhythmic cycles anchored by mandar, nagara, and bansuri.'
      },
      {
        term: 'Scholar–Performer Bridge',
        desc: 'Paired world-class linguistic scholarship with grassroots performance to protect Mundari, Nagpuri, and Sadri heritage.'
      }
    ],
    lineage: {
      roots: 'Chotanagpur Plateau Munda, Oraon & Ho Akhra Traditions',
      guru: 'Village Akhra Elders of Diuri (Ranchi) & Chotanagpur Folk Masters',
      gurubhais: ['Mukund Nayak', 'Jharkhand Adivasi Cultural Movement'],
      disciples: ['Ranchi University Department of Tribal & Regional Languages', 'Jharkhand Akhra Ensembles']
    },
    signatureRaga: {
      name: 'Jharkhand Pentatonic Folk Mode (Jadur / Sarhul)',
      devanagari: 'जदुर / सरहुल लोक स्वर',
      thaat: 'Indigenous Pentatonic Folk Scale',
      timeOfDay: 'Spring & Harvest Moonlit Akharas',
      mood: 'Joyous, communal, and earth-rooted',
      aroha: ['S', 'R', 'G', 'P', 'D', "S'"],
      avaroha: ["S'", 'D', 'P', 'G', 'R', 'S'],
      pakad: ['S', 'G', 'P', 'D', 'P', 'G', 'R', 'S'],
      notesExplanation:
        'An open, resonant five-note folk scale heard across Chotanagpur bamboo flute melodies and antiphonal village chorus singing.'
    },
    signatureTaal: KEHERWA,
    listeningGuides: [
      {
        title: 'Naachi Se Baanchi ("Those Who Dance Will Survive" • Documentary & Songs)',
        duration: '10:00',
        focus: 'Hear Dr. Munda’s infectious bansuri melodies, mandar rhythms, and philosophy of music as cultural survival.',
        searchQuery: 'Ram Dayal Munda Naachi Se Baanchi music'
      },
      {
        title: 'Mundari & Nagpuri Akhra Folk Performances',
        duration: '07:45',
        focus: 'Listen to the call-and-response chorus interlocking with the crisp bass-treble bounce of the mandar drum.',
        searchQuery: 'Ram Dayal Munda Mundari folk song mandar'
      }
    ]
  },
  {
    id: 'adibhatla-narayana-das',
    name: 'Adibhatla Narayana Das',
    devanagari: 'आदिभट्ल नारायण दास',
    honorific: 'Harikatha Pitamaha • Laya Brahma',
    lifespan: '1864 – 1945',
    tradition: 'Folk & Devotional',
    instrument: 'Harikatha Vocal, Veena & Storytelling',
    instrumentFamily: 'Vocal',
    gharana: 'Andhra Harikatha & Vizianagaram Classical Tradition',
    timbre: 'vocal',
    accentColor: '#4D7C0F',
    secondaryColor: '#D4A349',
    portraitSvgType: 'veena',
    customImage: '/portraits/adibhatla-narayana-das.jpg',
    summary:
      'Hailed as "Harikatha Pitamaha" (Grandfather of Harikatha) and "Laya Brahma," this polyglot poet, Veena virtuoso, and performer forged Telugu Harikatha into a dazzling synthesis of Carnatic music, dance, and philosophy.',
    biography: [
      'Born Ajjada Adibhatla Narayana Dasu in Vizianagaram district of Andhra Pradesh, he mastered Sanskrit, Telugu, Persian, Arabic, and English alongside classical Carnatic vocalism, Saraswati Veena, dance, and the formidable literary art of Ashtavadhanam.',
      'Transforming devotional storytelling into a grand solo concert art, he pioneered modern Telugu Harikatha—wearing ankle bells (ghungroos) and weaving classical ragas, intricate talas, poetry, humor, and epic philosophy into mesmerizing all-night recitals.',
      'Appointed the first Principal of Sri Vijayarama Gana Pathashala (Maharaja’s Music College, Vizianagaram) in 1919, he stunned connoisseurs by demonstrating five simultaneous rhythmic cycles (earning the title "Panchamukhi Parameshwara" and "Laya Brahma") and even translated Omar Khayyam’s Rubaiyat directly from Persian into Sanskrit and pure Telugu.'
    ],
    milestones: [
      { year: '1883', event: 'Gave landmark early Harikatha recitals in Vizianagaram, establishing the modern Telugu Harikatha concert format.' },
      { year: '1919', event: 'Appointed founding Principal of Maharaja’s Government College of Music and Dance, Vizianagaram.' },
      { year: '1932', event: 'Published his celebrated direct translations of Omar Khayyam’s Rubaiyat into Sanskrit and pure Telugu.' },
      { year: '1936', event: 'Honored across South India as "Harikatha Pitamaha" and "Laya Brahma" for unmatched rhythmic mastery.' }
    ],
    styleHallmarks: [
      {
        term: 'Harikatha Total Theatre',
        desc: 'Unified Carnatic kriti singing, rhythmic ankle-bell footwork, mime, wit, and epic scripture into a single solo performance.'
      },
      {
        term: 'Laya Brahma Poly-Rhythm',
        desc: 'Renowned for keeping five distinct talas concurrently across hands, feet, and voice with mathematical composure.'
      },
      {
        term: 'Polyglot Literary Genius',
        desc: 'Composed dozens of Harikatha texts, kavyas, and Persian-to-Telugu translations in pristine literary style.'
      }
    ],
    lineage: {
      roots: 'Vizianagaram Royal Patronage & Andhra Devotional Storytelling',
      guru: 'Traditional Vizianagaram Sanskrit, Veena & Carnatic Scholars',
      gurubhais: ['Vizianagaram Classical Court Scholars'],
      disciples: ['Dwaram Venkataswamy Naidu (Vizianagaram College Colleague)', 'Ghantasala (College Alumnus)', 'Andhra Harikatha Parampara']
    },
    signatureRaga: {
      name: 'Raga Sankarabharanam (Bilawal)',
      devanagari: 'राग शंकराभरणम्',
      thaat: '29th Melakarta (Bilawal Thaat)',
      timeOfDay: 'Auspicious Morning & Evening Recitals',
      mood: 'Regal, lucid, and philosophically uplifting',
      aroha: ['S', 'R', 'G', 'm', 'P', 'D', 'N', "S'"],
      avaroha: ["S'", 'N', 'D', 'P', 'm', 'G', 'R', 'S'],
      pakad: ['S', 'R', 'G', 'm', 'P', 'D', 'N', "S'"],
      notesExplanation:
        'A foundational all-Shuddha Carnatic Melakarta raga favored in Telugu Harikatha for grand narrative openings and joyous devotional exposition.'
    },
    signatureTaal: ADI_TAALAM,
    listeningGuides: [
      {
        title: 'Tributes & Classical Telugu Harikatha Discourses (Adibhatla Tradition)',
        duration: '18:00',
        focus: 'Notice how rhythmic prose storytelling suddenly blossoms into full-throated Carnatic kritis and brisk tala patterns.',
        searchQuery: 'Adibhatla Narayana Das Harikatha Telugu'
      },
      {
        title: 'Vizianagaram Harikatha & Carnatic Legacy Documentary',
        duration: '12:15',
        focus: 'Explore the legacy of Maharaja’s Music College in Vizianagaram, which Adibhatla shaped as founding principal.',
        searchQuery: 'Adibhatla Narayana Das Vizianagaram Harikatha Pitamaha'
      }
    ]
  }
];

export const GHARANA_ATLAS: GharanaEntry[] = [
  {
    name: 'Maihar Gharana',
    origin: 'Madhya Pradesh • Ustad Allauddin Khan',
    hallmark:
      'Synthesizes Dhrupad structural depth with Khayal lyricism across Sitar, Sarod, Bansuri, Mohan Veena, and even S.D. Burman’s classical film scores.',
    artists: [
      'Pandit Ravi Shankar',
      'Ustad Ali Akbar Khan',
      'Pandit Hariprasad Chaurasia',
      'Pandit Vishwa Mohan Bhatt',
      'S.D. Burman'
    ]
  },
  {
    name: 'Punjab Gharana',
    origin: 'Punjab • Pakhawaj-rooted Tabla Lineage',
    hallmark:
      'Celebrated for resonant open-hand strokes, mastery of odd rhythmic cycles (Matta Taal), and global percussion dialogue.',
    artists: ['Ustad Alla Rakha', 'Ustad Zakir Hussain']
  },
  {
    name: 'Agra Gharana (Rangila)',
    origin: 'Agra & Baroda • Nayak Gopal & Khuda Baksh Lineage',
    hallmark:
      'Bridges commanding Dhrupad Nom-Tom Alap and vigorous Bol-Bant rhythmic play with tender Khayal and Thumri.',
    artists: ['Ustad Faiyaz Khan']
  },
  {
    name: 'Kirana Gharana',
    origin: 'Uttar Pradesh • Ustad Abdul Karim Khan',
    hallmark:
      'Obsessed with pure intonation (Sur) and slow, note-by-note unfolding of Raga in Vilambit tempo.',
    artists: ['Pandit Bhimsen Joshi']
  },
  {
    name: 'Benares & Kashmiri Traditions',
    origin: 'Varanasi & Jammu-Kashmir',
    hallmark:
      'Elevated both the temple double-reed Shehnai and the 100-string Kashmiri Santoor onto the grand classical stage.',
    artists: ['Ustad Bismillah Khan', 'Pandit Shivkumar Sharma']
  },
  {
    name: 'Senia Bangash Gharana',
    origin: 'Gwalior • Descendants of Tansen & Rabab Masters',
    hallmark:
      'Transformed the Afghan Rabab into the modern steel-fingerboard Sarod with crisp single-stroke Ekahara runs.',
    artists: ['Ustad Amjad Ali Khan']
  },
  {
    name: 'Veena Dhanammal Bani',
    origin: 'Thanjavur & George Town, Madras',
    hallmark:
      'Intimate bare-finger Saraswati Veena chamber music and an unmatched treasury of Muthuswami Dikshitar kritis and Padams.',
    artists: ['Veena Dhanammal']
  },
  {
    name: 'GNB Bani (Carnatic)',
    origin: 'Tamil Nadu • G.N. Balasubramaniam',
    hallmark:
      'Electrified Carnatic vocal concerts with lightning Brigas, crisp Madhyamakala pacing, and cerebral Pallavis.',
    artists: ['G.N. Balasubramaniam', 'M.L. Vasanthakumari']
  },
  {
    name: 'Chembai & Palghat Parampara',
    origin: 'Palakkad, Kerala & Madras',
    hallmark:
      'Unites majestic open-throated vocal Gaambhiryam with conversational, melody-mirroring Mridangam accompaniment.',
    artists: ['Chembai Vaidyanatha Bhagavathar', 'Palghat Mani Iyer', 'Dr. K.J. Yesudas']
  },
  {
    name: 'Saint Tyagaraja & Madurai Lineages',
    origin: 'Tiruvaiyaru, Andhra Pradesh & Madurai',
    hallmark:
      'Direct disciple lineages of Saint Tyagaraja spanning vocal radiance, 72-Melakarta innovation, and Gayaki violin.',
    artists: ['M.S. Subbulakshmi', 'Dr. M. Balamuralikrishna', 'Lalgudi Jayaraman']
  },
  {
    name: 'Modern Carnatic Instrumental Pioneers',
    origin: 'Tamil Nadu & Andhra Pradesh',
    hallmark:
      'Reimagined bamboo flute (8-hole Venu), solo global violin, and the 5-string electric mandolin for Carnatic gamakas.',
    artists: ['T.R. Mahalingam ("Flute Mali")', 'Dr. L. Subramaniam', 'Mandolin U. Srinivas']
  },
  {
    name: 'Golden-Era Film Composers',
    origin: 'Bombay, Lucknow, Tripura & Gujarat',
    hallmark:
      'Carried pure Hindustani ragas, ghazal refinement, riverine folk songs, and pioneering orchestration into the heart of Indian cinema.',
    artists: ['Naushad', 'S.D. Burman', 'Madan Mohan', 'Kalyanji–Anandji']
  },
  {
    name: 'Immortal Voices of Indian Cinema',
    origin: 'Calcutta, Bombay, Delhi & Andhra Pradesh',
    hallmark:
      'Pioneered microphone-intimate vocalism, Bhendibazaar classical precision, emotional pathos, and Carnatic-rooted South Indian playback.',
    artists: ['K.L. Saigal', 'Lata Mangeshkar', 'Mukesh', 'Ghantasala']
  },
  {
    name: 'Marathi Natya Sangeet & Sugam Sangeet',
    origin: 'Maharashtra • Satara, Kolhapur & Pune',
    hallmark:
      'Transformed Hindustani classical ragas into luminous musical theatre (Sangeet Natak) and beloved poetic epics like Geet Ramayan.',
    artists: ['Bal Gandharva', 'Sudhir Phadke ("Babuji")']
  },
  {
    name: 'Qawwali, Folk, Tribal & Harikatha Traditions',
    origin: 'Badaun, Bihar, Jharkhand & Andhra Pradesh',
    hallmark:
      'Celebrates India’s living devotional and community roots—from Sufi Qawwali and Maithili-Bhojpuri folklore to Adivasi akharas and Telugu Harikatha.',
    artists: [
      'Ustad Jafar Husain Khan',
      'Bindhyabasini Devi',
      'Dr. Ram Dayal Munda',
      'Adibhatla Narayana Das'
    ]
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    question:
      'Which legendary Guru of the Maihar Gharana trained Pandit Ravi Shankar, Ustad Ali Akbar Khan, Annapurna Devi, and film composer S.D. Burman?',
    options: [
      'Ustad Allauddin Khan ("Baba")',
      'Pandit Sawai Gandharva',
      'Semmangudi Srinivasa Iyer',
      'Ustad Alla Rakha'
    ],
    correct: 0,
    explanation:
      'Ustad Allauddin Khan established the Maihar Gharana and mentored a golden generation of instrumentalists including Ali Akbar Khan and Ravi Shankar, as well as composer S.D. Burman.'
  },
  {
    question:
      'Which Bharat Ratna laureate played Raga Kafi on the Shehnai at Delhi’s Red Fort on August 15, 1947 to herald India’s Independence?',
    options: [
      'Ustad Faiyaz Khan',
      'Ustad Bismillah Khan',
      'Pandit Hariprasad Chaurasia',
      'T.R. Mahalingam'
    ],
    correct: 1,
    explanation:
      'Ustad Bismillah Khan elevated the ceremonial Shehnai to the classical concert stage and performed Raga Kafi from the Red Fort on India’s first Independence Day.'
  },
  {
    question:
      'Who was the first Mridangam artist in history to receive both the Sangita Kalanidhi (1966) and the Padma Bhushan (1971)?',
    options: [
      'Ustad Alla Rakha',
      'Palghat Mani Iyer',
      'Chembai Vaidyanatha Bhagavathar',
      'Mandolin U. Srinivas'
    ],
    correct: 1,
    explanation:
      'Palghat Mani Iyer revolutionized Carnatic percussion by making the Mridangam mirror the melodic contours and gamakas of the soloist.'
  },
  {
    question:
      'Which Maihar Gharana disciple of Pandit Ravi Shankar invented the 20-string Mohan Veena and won a Grammy for "A Meeting by the River" with Ry Cooder?',
    options: [
      'Ustad Ali Akbar Khan',
      'Pandit Shivkumar Sharma',
      'Pandit Vishwa Mohan Bhatt',
      'Dr. L. Subramaniam'
    ],
    correct: 2,
    explanation:
      'Pandit Vishwa Mohan Bhatt Indianized the archtop slide guitar with sympathetic and drone strings, creating the Mohan Veena.'
  },
  {
    question:
      'Which Carnatic vocal genius composed kritis in all 72 Melakarta ragas by age 15 and created four-note ragas like Raga Mahati?',
    options: [
      'Dr. M. Balamuralikrishna',
      'G.N. Balasubramaniam',
      'Dr. K.J. Yesudas',
      'Lalgudi Jayaraman'
    ],
    correct: 0,
    explanation:
      'Dr. M. Balamuralikrishna challenged convention by creating complete three- and four-note ragas such as Mahati (S–G–P–N) and Lavangi.'
  },
  {
    question:
      'How did T.R. Mahalingam ("Flute Mali") revolutionize Carnatic bamboo flute playing?',
    options: [
      'He switched to a metallic concert flute',
      'He used thicker bamboo with an eighth hole and cross-fingering to express full vocal Gamakas',
      'He played only pentatonic ragas without percussion',
      'He attached sympathetic strings to the flute'
    ],
    correct: 1,
    explanation:
      'Mali redesigned the Carnatic Venu and pioneered half-hole microtonal blowing techniques that made the flute sing like a human voice.'
  },
  {
    question:
      'Which Carnatic vocalist—a disciple of G.N. Balasubramaniam—is hailed alongside M.S. Subbulakshmi and D.K. Pattammal as the "Female Trinity of Carnatic Music"?',
    options: [
      'Veena Dhanammal',
      'M.L. Vasanthakumari',
      'Annapurna Devi',
      'Sudha Raghunathan'
    ],
    correct: 1,
    explanation:
      'M.L. Vasanthakumari (MLV) carried forward the GNB Bani, popularized Purandaradasa’s compositions, and became the youngest woman awarded the Sangita Kalanidhi.'
  },
  {
    question:
      'Ustad Faiyaz Khan of the Agra Gharana—crowned "Aftab-e-Mausiqi" (Sun of Music)—was celebrated for prefacing Khayal with which Dhrupad technique?',
    options: [
      'Konnakol solkattu',
      'Nom-Tom Alap',
      'Tani Avartanam',
      'Katri Swaras'
    ],
    correct: 1,
    explanation:
      'The Agra Gharana bridges Dhrupad and Khayal, using deep, resonant Nom-Tom Alap and bold Bol-Bant rhythmic interplay.'
  },
  {
    question:
      'Which percussion legend recorded the 1968 East-West album "Rich à la Rakha" with jazz drummer Buddy Rich and mentored his son Ustad Zakir Hussain?',
    options: [
      'Palghat Mani Iyer',
      'Ustad Alla Rakha',
      'Ustad Allauddin Khan',
      'Pandit Uma Dutt Sharma'
    ],
    correct: 1,
    explanation:
      'Ustad Alla Rakha of the Punjab Gharana toured globally with Pandit Ravi Shankar for three decades and collaborated with Buddy Rich in 1968.'
  },
  {
    question:
      'Whose intimate bare-fingered Saraswati Veena recitals in Madras established a legendary Bani carried forward by T. Balasaraswati and T. Brinda?',
    options: [
      'M.S. Subbulakshmi',
      'M.L. Vasanthakumari',
      'Veena Dhanammal',
      'D.K. Pattammal'
    ],
    correct: 2,
    explanation:
      'Veena Dhanammal (1867–1938) played without metal picks and preserved an extraordinary chamber repertoire of Dikshitar kritis and Padams.'
  },
  {
    question:
      'Which pioneering Hindi film composer won the very first Filmfare Best Music Director Award for the raga-drenched Baiju Bawra (featuring Raga Malkauns in "Man Tarpat Hari Darshan Ko Aaj")?',
    options: [
      'S.D. Burman',
      'Naushad',
      'Madan Mohan',
      'Kalyanji–Anandji'
    ],
    correct: 1,
    explanation:
      'Naushad championed pure Hindustani ragas in Indian cinema and invited classical titans like Ustad Amir Khan, Pandit D.V. Paluskar, and Ustad Bade Ghulam Ali Khan to sing for films.'
  },
  {
    question:
      'Which Marathi Sangeet Natak icon—christened by Lokmanya Bal Gangadhar Tilak—trained under Pandit Bhaskarbuwa Bakhale and starred in classics like Sangeet Manapman?',
    options: [
      'Sudhir Phadke',
      'Bal Gandharva',
      'K.L. Saigal',
      'Ghantasala'
    ],
    correct: 1,
    explanation:
      'Bal Gandharva (Narayan Shripad Rajhans) brought the Gwalior, Agra, and Jaipur classical aesthetics to Maharashtra’s musical theatre stage.'
  },
  {
    question:
      'Who earned the titles "Harikatha Pitamaha" and "Laya Brahma" for transforming Telugu Harikatha into a classical art form and keeping five simultaneous talas?',
    options: [
      'Ghantasala',
      'Adibhatla Narayana Das',
      'Dr. M. Balamuralikrishna',
      'Chembai Vaidyanatha Bhagavathar'
    ],
    correct: 1,
    explanation:
      'Adibhatla Narayana Das (1864–1945) was a polyglot scholar, Veena player, and founding Principal of Vizianagaram’s Maharaja’s Music College.'
  },
  {
    question:
      'Which Padma Shri scholar, linguist, and mandar-bansuri artist revived Jharkhand’s village akhara music-and-dance circles with the motto "Dance to survive!"?',
    options: [
      'Ustad Jafar Husain Khan',
      'Dr. Ram Dayal Munda',
      'Bindhyabasini Devi',
      'Sudhir Phadke'
    ],
    correct: 1,
    explanation:
      'Dr. Ram Dayal Munda combined a University of Chicago linguistics PhD with grassroots devotion to Mundari, Nagpuri, and Sadri Adivasi music and dance.'
  },
  {
    question:
      'Which beloved Marathi composer and singer—"Babuji"—created the 56-song musical epic Geet Ramayan with poet G.D. Madgulkar for All India Radio Pune?',
    options: [
      'Bal Gandharva',
      'Madan Mohan',
      'Sudhir Phadke ("Babuji")',
      'Mukesh'
    ],
    correct: 2,
    explanation:
      'Sudhir Phadke broadcast one new Geet Ramayan song every week for a full year (1955–56), creating a timeless masterpiece of Marathi Sugam Sangeet.'
  }
];
