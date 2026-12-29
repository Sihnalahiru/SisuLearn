import type { UnitLessonData } from './types';

export const ENGLISH_UNITS: UnitLessonData[] = [
  {
    unitId: 'eng_t1_1',
    subjectId: 'english',
    term: 1,
    pageRange: '1–12',
    titleSi: 'ඒකකය 01: People (මිනිසුන් හඳුනාගැනීම හා වර්ණනා)',
    subtitleEn: 'Unit 01: People — Appearance, Qualities & Reported Speech',
    languageMode: 'bilingual',
    storyIntro: 'Uncle Angelo shaved off his beard and introduced his boss Mr. Ravi Rajan (about 180 cm tall, fair, middle-aged, well-built, pointed nose, sharp eyes). මිනිසුන්ගේ බාහිර පෙනුම සහ ගුණාංග වර්ණනා කිරීමත්, Reported Speech (වක්‍ර කථනය) භාවිතයත් මෙහිදී ඉගෙන ගනිමු.',
    keyPoints: [
      'Physical appearance categories (p.4): Age (young, middle-aged, early/mid/late 30s), Face (round, long, oval, square, clean-shaven), Complexion (fair, tan, pale, dark-skinned), Build (small/medium/well-built/slim), Height (tall, short, 5\'5", 180 cm).',
      'Notices & announcements (pp.7–8): Missing dog Nik (Labrador cross, red collar, license D5498, call 1122432432); Found brown wallet with two credit cards near Children\'s Park, Park Street, Colombo 05; Carnival mystery man (5\'10", birthmark on left cheek).',
      'Reported Speech (p.8): Direct Simple Present → Simple Past ("It looks very nice" → Uncle Angelo said that it looked very nice); Simple Past → Past Perfect ("I decided to shave it off" → he had decided to shave it off).',
      'Qualities dialogue (p.9): Rasuni is outgoing yet oversensitive; Venura is optimistic, kind, helpful, and generous. Also includes Venura\'s essay on Vishmika (p.11) and Daniel Bell\'s 8-line autobiographical poem (p.12).'
    ],
    formulas: [
      'Simple Present → Simple Past (e.g., "I am busy" → She said she was busy.)',
      'Simple Past → Past Perfect (e.g., "They played well" → He said they had played well.)'
    ],
    memoryTrick: 'A-F-C-B-H-O = Age, Face, Complexion, Build, Height, Other features. පිළිවෙලට වර්ණනා කරන්න!',
    modelAnswerTitle: 'Reported Speech & Appearance Description Model (p.8, p.11)',
    modelAnswerBody: 'Direct: Rakith said, "We are happy." → Reported: Rakith said that they were happy. Direct: Niki said, "I was hungry." → Reported: Niki said that she had been hungry. Describing Mr. Ravi Rajan: He is a tall, middle-aged, well-built gentleman about 180 cm in height with a fair complexion, thick black hair, a beard, a pointed nose, and sharp eyes.',
    examTip: 'O/L Paper I & II හිදී notice ලිවීමේදී What, When, Where, Special features, Contact යන කරුණු 5 අනිවාර්යයෙන් ඇතුළත් කරන්න. Reported Speech හිදී pronoun සහ tense දෙකම වෙනස් කරන්න.',
    flashcards: [
      { front: 'Direct: "He is my new boss." → Reported?', back: 'Uncle Angelo said that he was his new boss. (සරල වර්තමාන → සරල අතීත)' },
      { front: 'Positive vs negative qualities (p.10)', back: 'Positive: helpful, loyal, honest, truthful, friendly. Negative: stingy, careless, untidy, wasteful, hot-tempered.' },
      { front: 'What is "absent-minded" / "optimistic"?', back: 'Absent-minded = සිහිය අඩු / අමතක වන. Optimistic = සුබවාදී (good side of everything දකින).' }
    ],
    mcqs: [
      {
        prompt: 'In Unit 01, Mr. Ravi Rajan is described as being approximately how tall?',
        subPromptEn: 'Check Uncle Angelo\'s role play on page 1.',
        options: ['165 cm', '172 cm', '180 cm', '190 cm'],
        correctIndex: 2,
        explanationSi: 'පිටුව 1 රෝල් ප්ලේ එකේ "about 180 centimetres in height" ලෙස සඳහන් වේ.'
      },
      {
        prompt: 'Choose the correct reported speech: They said, "We lived here for 10 years."',
        subPromptEn: 'Apply the simple past → past perfect rule (p.8).',
        options: [
          'They said that they live there for 10 years.',
          'They said that they had lived there for 10 years.',
          'They said that we lived here for 10 years.',
          'They said that they were living there for 10 years.'
        ],
        correctIndex: 1,
        explanationSi: 'Simple Past (lived) → Past Perfect (had lived) සහ here → there, we → they ලෙස වෙනස් වේ.'
      }
    ]
  },
  {
    unitId: 'eng_t1_2',
    subjectId: 'english',
    term: 1,
    pageRange: '13–20',
    titleSi: 'ඒකකය 02: On Your Way (මඟ පෙන්වීම හා Collective Nouns)',
    subtitleEn: 'Unit 02: On Your Way — Directions, China & Collective Nouns',
    languageMode: 'bilingual',
    storyIntro: 'Arjun asks Bhanuka the way to Leaf Cafe on First Cross Street (between the pharmacy and communication centre). ඊළඟට Moscow සම්මේලනයේදී Vageesa සහ Yoga චීනය ගැන ඉදිරිපත් කිරීමක් කියවා Bandarawela ගොවිපළෙන් Collective Nouns ඉගෙන ගනිමු.',
    keyPoints: [
      'Giving directions & landmarks (pp.13–15): walk along Main Street, turn left to First Cross Street, pass the National Bank and theatre on your right; prepositions: behind, in, on the left, in front of, next to, on the right.',
      'China data sheet (pp.16–17): Ming & Yong present China — land area 9,706,961 km², capital Beijing, official language Mandarin Chinese, currency Renminbi, thank you "xiè xiè", Great Wall, Forbidden City, giant pandas, inventions (compass, gunpowder, paper-making, block printing).',
      'Collective Nouns (pp.18–19): a herd of cattle/goats, a bunch of ducks/bananas/grapes, a brood of chicken, a drove of pigs, a kit of pigeons, a swarm of bees, a chain of islands, a galaxy of stars, a panel of experts, a fleet of ships, a shelf of books.',
      'Poem "My Hometown" by Ray Hansell (p.20): describes growing up in Jersey City — tough streets, cold winters, and mixed feelings about leaving vs staying.'
    ],
    formulas: [
      'Collective Noun Pattern: a + [group word] + of + [plural noun] (e.g., a fleet of ships, a swarm of bees)',
      'Direction frame: Walk along [road] → Turn left/right into [street] → It is between [A] and [B].'
    ],
    memoryTrick: 'D-P-B-C-P-S = Ducks (bunch), Pigs (drove), Bees (swarm), Cattle/Goats (herd), Pigeons (kit), Ships (fleet).',
    modelAnswerTitle: 'Directions & Collective Nouns Sample (pp.13–19)',
    modelAnswerBody: 'To reach Leaf Cafe from Main Street, walk straight along Main Street passing the National Bank and the theatre on your right. Turn left onto First Cross Street. Leaf Cafe is the second building on your left, right between the pharmacy and the communication centre.',
    examTip: 'Map description ප්‍රශ්නවලදී next to, opposite, between, in front of, behind වැනි prepositions නිවැරදිව භාවිත කරන්න. Collective noun හිදී ක්‍රියාපදය සාමාන්‍යයෙන් ඒකවචන (singular) වේ.',
    flashcards: [
      { front: 'A ____ of pigs / pigeons / bees?', back: 'a drove of pigs, a kit of pigeons, a swarm of bees (p.18–19).' },
      { front: 'China: Capital, Language, Currency (pp.16–17)?', back: 'Beijing, Mandarin Chinese, Renminbi. Greeting: Ni Hao (bow/shake hands).' },
      { front: 'Poem "My Hometown" — poet & city?', back: 'Ray Hansell; Jersey City (p.20).' }
    ],
    mcqs: [
      {
        prompt: 'Which collective noun is used on page 19 for pigeons?',
        subPromptEn: 'Recall the Bandarawela farm diary entry.',
        options: ['a drove of pigeons', 'a kit of pigeons', 'a swarm of pigeons', 'a brood of pigeons'],
        correctIndex: 1,
        explanationSi: 'පිටුව 19 හි "A kit of pigeons flew into the compound" ලෙස සඳහන් වේ.'
      },
      {
        prompt: 'What is the official currency of China according to Ming and Yong\'s presentation?',
        subPromptEn: 'From the Moscow International Students\' Conference reading.',
        options: ['Yen', 'Won', 'Renminbi', 'Ringgit'],
        correctIndex: 2,
        explanationSi: 'පිටුව 16 හි Yong පවසන්නේ "Renminbi is the currency of China" ලෙසයි.'
      }
    ]
  },
  {
    unitId: 'eng_t1_3',
    subjectId: 'english',
    term: 1,
    pageRange: '21–33',
    titleSi: 'ඒකකය 03: Travel (ගමනාගමනය, Passive & Affixes)',
    subtitleEn: 'Unit 03: Travel — Present Continuous Passive, Wheel & "ch" Sounds',
    languageMode: 'bilingual',
    storyIntro: 'Sethun, Shakthi, and Ravindi talk about monorails, trams, the Wright brothers, and space shuttles. "At a hotel" දෙබසෙන් Present Continuous Passive, රෝදයේ ඉතිහාසය, Kataragama චාරිකාවෙන් Affixes සහ "ch" ශබ්ද 3 ඉගෙන ගනිමු.',
    keyPoints: [
      'Transport modes (pp.21–23): monorail (single rail), tram (electric rail on roads), hovercraft, cable car, canoe, ferry, space shuttle. Song: "Happy Wanderer" (p.24).',
      'Present Continuous Passive (pp.25–27): is/are + being + past participle (V3). E.g., "The register is being checked." "The goods are being unloaded from a lorry." Questions: "Is the hall being decorated?"',
      'History of the wheel (p.28): Sanskrit "chakra"; 3500 BC Mesopotamia chariots; 2000 BC Egyptians added spokes (Greeks: cross-bar/H-type); 1802 G.F. Bauer wire tension spoke patent; 1845 R.W. Thompson tire; 1888 John Dunlop improved tire.',
      'Affixes (pp.30–31): Kataragama trip (Menik Ganga, Kiri Vehera). Prefixes (unhappy, untie, unload) change meaning; Suffixes (-ly, -ness, -ment, -tion/-sion, -some, -ous, -ful, -less) often change word class. "ch" sounds (p.33): /tʃ/ chair, chocolate, chore; /ʃ/ chef, parachute, chauffeur, brochure, machine, sachet; /k/ character, cholera, chameleon, headache, choir, chaos.'
    ],
    formulas: [
      'Present Continuous Passive: Subject + is/are + being + V3 (+ by agent)',
      'Question form: Is/Are + Subject + being + V3 ...?'
    ],
    memoryTrick: '"ch" 3 sounds: CHair (/tʃ/ normal), CHef (/ʃ/ French words), CHoir (/k/ Greek/medical words).',
    modelAnswerTitle: 'Present Continuous Passive Conversion (pp.26–27)',
    modelAnswerBody: 'Active: Someone is polishing the floor. → Passive: The floor is being polished. Prompt: "hall - decorate" → The hall is being decorated. Question prompt: "gift packs - distribute" → Are the gift packs being distributed?',
    examTip: 'O/L Grammar වල "being" අමතක කළොත් Tense වැරදියි (Simple Present Passive වෙයි). "being + V3" රටාව හොඳින් මතක තබා ගන්න.',
    flashcards: [
      { front: 'Who patented the wire tension spoke (1802) & improved the tire (1888)?', back: 'G.F. Bauer (1802) wire tension spoke; John Dunlop (1888) improved R.W. Thompson\'s 1845 tire.' },
      { front: 'How is "ch" pronounced in brochure, machine, chaos?', back: 'brochure /ʃ/, machine /ʃ/, chaos /k/ (p.33).' },
      { front: 'Form a noun/adjective from: ready, advertise, mystery', back: 'readiness (-ness), advertisement (-ment), mysterious (-ous).' }
    ],
    mcqs: [
      {
        prompt: 'In which word does "ch" make the /k/ sound as in "character"?',
        subPromptEn: 'Check Activity 12 pronunciation chart (p.33).',
        options: ['parachute', 'brochure', 'chore', 'chameleon'],
        correctIndex: 3,
        explanationSi: 'chameleon /kəˈmiːliən/ හි "ch" ශබ්දය /k/ වේ; parachute හා brochure හි /ʃ/ සහ chore හි /tʃ/ වේ.'
      },
      {
        prompt: 'Choose the correct Present Continuous Passive question for: "water - pump - into the pool".',
        subPromptEn: 'Follow Activity 07 (p.27).',
        options: [
          'Is water pumped into the pool?',
          'Is water being pumped into the pool?',
          'Was water being pumped into the pool?',
          'Has water been pumped into the pool?'
        ],
        correctIndex: 1,
        explanationSi: 'Present Continuous Passive ප්‍රශ්න රටාව Is/Are + Subject + being + V3 වේ.'
      }
    ]
  },
  {
    unitId: 'eng_t1_4',
    subjectId: 'english',
    term: 1,
    pageRange: '34–41',
    titleSi: 'ඒකකය 04: Let\'s Talk (සම්මුඛ පරීක්ෂණ, Idioms & Future Perfect)',
    subtitleEn: 'Unit 04: Let\'s Talk — Interviews, Ellipsis, Idioms & Silent Letters',
    languageMode: 'bilingual',
    storyIntro: 'Sivakumaran Muralitharan from Galle calls ABC Company HR to apply for Assistant Accountant (BCom, University of Ruhuna). සම්මුඛ පරීක්ෂණ දෙබස්, Ellipsis, ඉංග්‍රීසි Idioms, Future Perfect Tense සහ Silent Letters මෙම ඒකකයේ අඩංගුය.',
    keyPoints: [
      'Telephone job enquiry (pp.37–38): Sivakumaran Muralitharan (076-2223346, murali@tmail.com, 34/5 Lake View, Galle) applying for Assistant Accountant; holds Advanced Certificate in Accounting Step 2 (Step 1: 2 distinctions, 1 credit).',
      'Ellipsis (p.38): short responses avoiding repetition — "So do I." (I love to play cricket, too), "I didn\'t." (No, I didn\'t watch it), "So am I." (I am happy, too), "I haven\'t." (No, I haven\'t done it).',
      'Idioms (p.39): cost an arm and a leg (very expensive), let the cat out of the bag (reveal a secret), once in a blue moon (very rarely), see eye to eye (agree), sit on the fence (avoid taking a side), cock and bull story (unbelievable tale), head over heels (completely in love).',
      'Future Perfect Tense (pp.39–40): will have + V3 ("By June, we will have finished it."). Silent letters (p.41): castle, bright, soften, walk, could, solemn, pneumonia, cupboard, receipt, honour, knot, knowledge, knife, foreign, campaign, guard.'
    ],
    formulas: [
      'Future Perfect: Subject + will have + V3 (+ by [future time])',
      'Positive agreement ellipsis: So + auxiliary + I (e.g., So do I / So am I).'
    ],
    memoryTrick: 'Future Perfect = "BY + future time → will have + V3". Secret idiom = "let the cat out of the bag"!',
    modelAnswerTitle: 'Idioms & Future Perfect Examples (pp.39–40)',
    modelAnswerBody: 'Idiom: My brother comes home once in a blue moon (= very rarely). Future Perfect: I will have sat the O/L examination by the end of December next year. By 5 p.m., they will have built the wall.',
    examTip: 'Silent letter ප්‍රශ්නවලදී receipt (p), pneumonia (p), solemn (n), honour (h), foreign (g), castle (t) වැනි වචන නිතර විභාගයට එයි.',
    flashcards: [
      { front: 'Meaning of "sit on the fence" & "see eye to eye"?', back: 'Sit on the fence = තීරණයක් නොගෙන සිටීම. See eye to eye = එකඟ වීම (p.39).' },
      { front: 'Which letters are silent in: receipt, solemn, foreign, castle?', back: 'p (receipt), n (solemn), g (foreign), t (castle) (p.41).' },
      { front: 'Expand: "So am I." / "I haven\'t."', back: 'So am I = I am happy, too. I haven\'t = No, I haven\'t done the homework (p.38).' }
    ],
    mcqs: [
      {
        prompt: 'What does the idiom "cost an arm and a leg" mean (p.39)?',
        subPromptEn: 'From Shakthi\'s dialogue about buying a camera.',
        options: ['It caused an injury', 'It was very expensive', 'It was a free gift', 'It broke easily'],
        correctIndex: 1,
        explanationSi: 'Shakthi ගේ කැමරාව ගැන කියන "cost me an arm and a leg" යන්නේ තේරුම "very expensive" (ඉතා මිල අධික) යන්නයි.'
      },
      {
        prompt: 'In which word is the letter "p" silent (Activity 14, p.41)?',
        subPromptEn: 'Pick the word with an unpronounced "p".',
        options: ['couple', 'hypnotise', 'pneumonia', 'important'],
        correctIndex: 2,
        explanationSi: 'pneumonia (/njuːˈməʊniə/) හි මුල් "p" අකුර silent වේ; එසේම cupboard සහ receipt හිද "p" silent වේ.'
      }
    ]
  },
  {
    unitId: 'eng_t1_5',
    subjectId: 'english',
    term: 1,
    pageRange: '42–50',
    titleSi: 'ඒකකය 05: Best Practices (විධාන, රාජකාරි ලිපි, දැන්වීම් හා Adverbs)',
    subtitleEn: 'Unit 05: Best Practices — Imperatives, Formal Letters, Notice & Adverbs',
    languageMode: 'bilingual',
    storyIntro: 'Mrs. Fernando\'s family travels to Kandy on the Podi Menike Express using imperatives ("Hurry up!", "Don\'t put your head out!"). ඉන්පසු formal complaint letter එකක්, Shramadana notice එකක්, `!` ලකුණ, Adverbs සහ Charlie Chaplin ගේ ප්‍රකාශය ඉගෙන ගනිමු.',
    keyPoints: [
      'Imperatives (pp.42–43): base verb for instructions/warnings ("Sit down and wait", "Watch your hand", "Don\'t walk on other platforms").',
      'Formal Letter correct order (p.43): B (sender\'s address top-left) → G (date) → D (recipient\'s designation & address) → A (salutation) → F (underlined subject) → E (body) → C (closing). Complaint model: F.J. Peiris to Mayor, Danpitiya Municipal Council about garbage at tank bund (p.44).',
      'Shramadana Notice (p.45): 30th May 2015, 7.30 a.m. to 1.30 p.m., cleaning Danpitiya Tank bund & Children\'s Park, refreshments & cap provided, issued 18.05.2015.',
      'Exclamation mark (!) uses (p.46): greetings ("Good morning!"), surprise ("Really? Shramadana!"), positive feelings ("Wonderful!"), negative feelings ("No way!"). Adverbs (pp.47–48): -ly forms (honestly, happily, carefully, patiently, annually, colourfully). Quote: "A day without laughter is a day wasted." — Charlie Chaplin (p.48). Riddles (p.50): SMILES (mile between first & last letter), egg (broken before use), "C" (sea), river (two banks), robot snack (computer chips).'
    ],
    formulas: [
      'Formal Letter Order: B-G-D-A-F-E-C (Sender → Date → Recipient → Salutation → Subject → Body → Closing)',
      'Adverb rule: Adjective + -ly (happy → happily, careful → carefully, patient → patiently)'
    ],
    memoryTrick: 'Formal Letter: "Big Green Dogs Always Find Easy Chairs" = B-G-D-A-F-E-C!',
    modelAnswerTitle: 'Shramadana Notice & Adverb Practice (pp.45–48)',
    modelAnswerBody: 'Notice key items: Heading (NOTICE), Event (Shramadana Campaign), Date & Time (30th May 2015, 7.30 a.m.–1.30 p.m.), Venue & Purpose (clean Danpitiya Tank bund and Children\'s Park), Date issued (18.05.2015), Authority (Municipal Council, Danpitiya). Adverb sentences: The old lady crossed the road carefully. We hold the competition annually.',
    examTip: 'Formal complaint letter එකක් අවසන් කිරීමේදී "Dear Sir," ට අනුරූපව "Yours faithfully," යොදන්න. Notice එකක් කොටුවක් (box) තුළ කෙටියෙන් සහ පැහැදිලිව ලියන්න.',
    flashcards: [
      { front: 'Correct sequence of a formal letter (Activity 04, p.43)?', back: 'B → G → D → A → F → E → C (Sender\'s address, Date, Recipient, Salutation, Subject, Body, Closing).' },
      { front: 'Adverbs from: happy, impatient, careful, annual', back: 'happily, impatiently, carefully, annually (pp.47–48).' },
      { front: 'Riddle: What is the longest word in English & why? (p.50)', back: 'SMILES — because there is a "mile" between the first letter (S) and the last (S).' }
    ],
    mcqs: [
      {
        prompt: 'In Activity 04 (p.43), what comes directly after the date in a formal letter?',
        subPromptEn: 'Check the formal letter layout B-G-D-A-F-E-C.',
        options: ['The underlined subject', 'The recipient\'s designation and address', 'The salutation (Dear Sir)', 'The sender\'s signature'],
        correctIndex: 1,
        explanationSi: 'B (Sender) → G (Date) → D (Recipient\'s designation and address) → A (Salutation) පිළිවෙල වේ.'
      },
      {
        prompt: 'Complete with the correct adverb: "The man waited for the bus ________." (impatient)',
        subPromptEn: 'From Activity 11 on page 48.',
        options: ['impatient', 'impatience', 'impatiently', 'patiently'],
        correctIndex: 2,
        explanationSi: 'ක්‍රියාව (waited) විස්තර කරන adverb රූපය impatiently වේ.'
      }
    ]
  },
  {
    unitId: 'eng_t2_1',
    subjectId: 'english',
    term: 2,
    pageRange: '51–63',
    titleSi: 'ඒකකය 06: Information (තොරතුරු මූලාශ්‍ර, Present Perfect Passive & Prepositions)',
    subtitleEn: 'Unit 06: Information — Sources, Dictionary, Internet & Passive Voice',
    languageMode: 'bilingual',
    storyIntro: 'We explore six sources of information (magazines, newspapers, books, encyclopaedias, websites, online library catalogues), dictionary skills (p.58), and "Internet: a boon or a bane?" අන්තර්ජාලයේ හොඳ නරක සමඟ Present Perfect Passive සහ Prepositions (1) ඉගෙන ගනිමු.',
    keyPoints: [
      'Six sources of information (pp.51–53): A=Magazines, B=Newspapers, C=Books, D=Encyclopaedias (general & subject), E=Websites (speed + sound/image/video), F=Online Library Catalogues.',
      'Books & Dictionary (pp.56–58): The Adventures of Tom Sawyer by Mark Twain (Tom, Aunt Polly, Huckleberry Finn); Oliver Twist by Charles Dickens; dictionary page 91 (guide words: devote – difference) gives spelling, pronunciation, word class, meaning, examples, word forms, and plurals.',
      'Internet: boon or bane? (pp.59–60): Positive (quick retrieval, email/chat/Skype, online business, research & e-books); Negative (misinformation/bogus sites, addiction, sedentary health issues, weaker family ties, cyber bullying, identity theft/hackers).',
      'Present Perfect Passive (pp.61–62): has/have + been + V3 ("Online games have affected studies" → "The studies of students have been affected by online games."). Prepositions (1) (pp.62–63): during, beyond, before, after, against, upon.'
    ],
    formulas: [
      'Present Perfect Passive: Subject + has/have + been + V3',
      'Negative/Question: has/have + not + been + V3 | Has/Have + Subject + been + V3?'
    ],
    memoryTrick: 'Present Perfect Passive = "HAS/HAVE + BEEN + V3" (always remember BEEN!).',
    modelAnswerTitle: 'Present Perfect Passive & Prepositions (pp.61–63)',
    modelAnswerBody: 'Active: The principal has signed the report cards. → Passive: The report cards have been signed by the principal. Active: Have you posted all the invitations? → Passive: Have all the invitations been posted? Prepositions: beyond the horizon, upon themselves, against injustice, during their absence.',
    examTip: 'Dictionary page එකක guide words (devote – difference) බලා වචනය එම පිටුවේ ඇත්දැයි ක්ෂණිකව සොයාගන්න. Report cards (plural) වැනි බහුවචන කර්මයකදී "have been" යොදන්න.',
    flashcards: [
      { front: 'Who wrote Tom Sawyer & Oliver Twist (pp.56–57)?', back: 'Tom Sawyer — Mark Twain. Oliver Twist — Charles Dickens.' },
      { front: 'Difference between "during" and "beyond"?', back: 'during = කාලයක් තුළ (during the interval). beyond = එහා / ඉක්මවා (beyond those hills).' },
      { front: 'Passive: "Doctors have cured many deadly diseases."', back: 'Many deadly diseases have been cured by doctors (p.62).' }
    ],
    mcqs: [
      {
        prompt: 'In the matching activity on page 53, description "F" refers to which information source?',
        subPromptEn: 'An organized searchable collection of online library records.',
        options: ['Encyclopaedias', 'Magazines', 'Online Library Catalogues', 'Newspapers'],
        correctIndex: 2,
        explanationSi: 'පිටුව 52 හි F විස්තරය Online Library Catalogues (පුස්තකාල නාමාවලි) ගැන කියවේ.'
      },
      {
        prompt: 'Choose the best preposition: "Many people do not know how to protect themselves ________ injustice."',
        subPromptEn: 'From Activity 12 (p.63).',
        options: ['beyond', 'upon', 'against', 'during'],
        correctIndex: 2,
        explanationSi: '"protect against" (වලින් ආරක්ෂා වීම) යන නිවැරදි preposition රටාව යෙදේ.'
      }
    ]
  },
  {
    unitId: 'eng_t2_2',
    subjectId: 'english',
    term: 2,
    pageRange: '64–81',
    titleSi: 'ඒකකය 07: Learning Is Fun (Charts, Fables, Myths & Present Perfect Continuous)',
    subtitleEn: 'Unit 07: Learning Is Fun — Venn Diagrams, Fables, Myths & Tenses',
    languageMode: 'bilingual',
    storyIntro: 'Six Sri Lankan students share fun ways to learn English outside class. ඉන්පසු Bar chart, Venn diagram, ලෝක ප්‍රසිද්ධ උපමා කතා (Fables), Bhrigu සහ Orpheus මිථ්‍යා කතා (Myths), Present Perfect Continuous සහ "We Are One" ගීතය හදාරමු.',
    keyPoints: [
      'Student quotes (pp.64–65): Chathura (Anuradhapura - reading), Sharon (Colombo - radio), Fariz (Kalmunai - songs), Pubudu (Matara - diary), Bimali (Nuwara Eliya - speaking), Gowri (Vavuniya - cartoons/movies).',
      'Data interpretation (pp.66–67): Bar chart (100 students). Venn diagram (40 students): Adventure only=2, Adv & Det=6, Folk only=1, Folk & Det=14, Adv & Folk=9, All three=3 → sum 35 → Detective only = 5.',
      'Fables & morals (pp.68–69): Two Frogs (Greek/Aesop — "Think before you leap"), Plucking up a Crop (Chinese — "Patience is a virtue"), Honour, Fire and Water (French — "Once you lose your good name, it is difficult to earn it again"), Education of the Young Lion (Russian — "Education which does not prepare people to serve their society is fruitless").',
      'Present Perfect Continuous (p.70): has/have + been + V-ing. Myths (pp.72–75): Indian myth Bhrigu & the Three Gods (Brahma, Siva, Vishnu — Vishnu conquered with kindness); Greek myth Orpheus & Eurydice (lyre from Apollo, River Styx, boatman Charon, 3-headed dog Cerberus, Hades & Persephone). Folk tale: Four Sons & bundle of sticks ("Unity is strength", pp.77–78). Song: "We Are One" (Lion King 2, Simba & Kiara, p.80).'
    ],
    formulas: [
      'Present Perfect Continuous: has/have + been + verb-ing (started in past, still continuing)',
      'Venn total check: 40 − (2 + 6 + 1 + 14 + 9 + 3) = 5 (Detective stories only)'
    ],
    memoryTrick: 'Myths: Bhrigu tested 3 Gods (Vishnu = kind); Orpheus crossed Styx (Charon boat, Cerberus dog, Hades king).',
    modelAnswerTitle: 'Venn Diagram & Present Perfect Continuous (p.67, p.71)',
    modelAnswerBody: 'Venn description: Out of 40 students in Sithum\'s class, all students enjoy at least one story genre. 14 like both folk tales and detective stories only, while 3 like all three types. Subtracting the known counts (35) from 40 gives 5 students who like detective stories only. Grammar: "Parami has been studying all day." "Yes, she has not been exercising lately."',
    examTip: 'O/L Paper II graph/chart විස්තරයේදී most, least, equal, some, a few, many වැනි වචන සහ horizontal/vertical axis හරියටම සඳහන් කරන්න.',
    flashcards: [
      { front: 'How many students like Detective stories only (p.67)?', back: '5 students (40 − [2+6+1+14+9+3] = 40 − 35 = 5).' },
      { front: 'Name the 3-headed dog & boatman in Orpheus & Eurydice (p.75).', back: 'Boatman: Charon. River: Styx. Three-headed dog: Cerberus.' },
      { front: 'Moral of "The Two Frogs" & "Plucking up a Crop"?', back: 'Two Frogs: Think before you leap. Plucking up a Crop: Patience is a virtue.' }
    ],
    mcqs: [
      {
        prompt: 'In the Indian myth on page 73, which god did sage Bhrigu declare most worthy of worship?',
        subPromptEn: 'Because he conquered with kindness.',
        options: ['Brahma', 'Siva', 'Vishnu', 'Indra'],
        correctIndex: 2,
        explanationSi: 'Vishnu දෙවියන් කරුණාවෙන් ජයගත් නිසා Bhrigu ඔහුව වන්දනාවට වඩාත් සුදුසු ලෙස ප්‍රකාශ කළේය.'
      },
      {
        prompt: 'Complete using Present Perfect Continuous: "Your eyes are red. Have you ________ (cry)?"',
        subPromptEn: 'From Activity 06 (p.71).',
        options: ['cried', 'been crying', 'being cried', 'were crying'],
        correctIndex: 1,
        explanationSi: 'Present Perfect Continuous ප්‍රශ්න රටාව Have/Has + Subject + been + V-ing වේ.'
      }
    ]
  },
  {
    unitId: 'eng_t2_3',
    subjectId: 'english',
    term: 2,
    pageRange: '82–90',
    titleSi: 'ඒකකය 08: Healthy Food (සෞඛ්‍ය සම්පන්න ආහාර, Connectives & Irregular Plurals)',
    subtitleEn: 'Unit 08: Healthy Food — Kurakkan, Connectives & Irregular/Compound Plurals',
    languageMode: 'bilingual',
    storyIntro: 'We read about traditional Finger Millet (Kurakkan / Eleusine Coracana) and Rice cultivation data, wheat-based food graphs, Kurakkan pittu, connectives, and foreign/compound irregular plurals.',
    keyPoints: [
      'Finger Millet / Kurakkan (p.82): Eleusine Coracana; rich in Vitamin B, iron, calcium, dietary fibre; low fat & slow digestion (good for overweight & diabetic patients); grown in Anuradhapura, Kegalle, Moneragala, Hambantota, Ratnapura, Nuwara Eliya, Ampara, Badulla, Jaffna; medium rain, 11°C–27°C, soil pH 5.0–8.2.',
      'Rice (p.84): Kurunegala, Ampara, Anuradhapura, Polonnaruwa; ~1900 mm rainfall, 21°C–32°C, pH 5.0–8.0. Wheat-based food bar graph (p.85): Biscuits 40% (highest), String hoppers 30%, Rotti 15%, Bread 10%, Pastries 10%.',
      'Connectives (pp.87–88): while (contrast), although / even though / though (+ clause), in spite of (+ noun/gerund), whenever (every time).',
      'Irregular & compound plurals (pp.89–90): syllabus→syllabi, axis→axes, criterion→criteria, index→indices/indexes, medium→media, curriculum→curricula, formula→formulae/formulas, fungus→fungi, phenomenon→phenomena, bacterium→bacteria, nucleus→nuclei, analysis→analyses, appendix→appendices, vertebra→vertebrae; passer-by→passers-by, father-in-law→fathers-in-law, guest-of-honour→guests-of-honour, spoonful→spoonfuls.'
    ],
    formulas: [
      'Although / Even though + Subject + Verb | In spite of + Noun phrase / -ing',
      'Compound noun plural: pluralize the head noun (fathers-in-law, passers-by, guests-of-honour).'
    ],
    memoryTrick: 'Singular -us→-i (fungus/fungi), -on→-a (criterion/criteria), -um→-a (bacterium/bacteria), -is→-es (analysis/analyses).',
    modelAnswerTitle: 'Connectives & Plurals Practice (pp.87–90)',
    modelAnswerBody: '1) Everyone enjoyed the meal in spite of the bad cooking. 2) Although I have heard about Italian food, I have not tasted it yet. 3) Kumaran ordered dosai while Thanusha decided to have noodles. Plurals: phenomenon → phenomena, nucleus → nuclei, sister-in-law → sisters-in-law, commander-in-chief → commanders-in-chief.',
    examTip: '"In spite of" පසුව සම්පූර්ණ වාක්‍යයක් (clause) නොයොදා noun phrase එකක් පමණක් යොදන්න. Bar graph එකේ වැඩිම (Biscuits 40%) හා අඩුම (Bread & Pastries 10%) අනිවාර්යයෙන් ලියන්න.',
    flashcards: [
      { front: 'Soil pH & temperature for Kurakkan vs Rice?', back: 'Kurakkan: pH 5.0–8.2, 11–27°C. Rice: pH 5.0–8.0, 21–32°C, ~1900 mm rain.' },
      { front: 'Plural of: criterion, fungus, analysis, passer-by', back: 'criteria, fungi, analyses, passers-by (pp.89–90).' },
      { front: 'In spite of vs Although — key grammar difference?', back: 'In spite of + noun/-ing ("in spite of the bad cooking"); Although + clause ("although it takes time").' }
    ],
    mcqs: [
      {
        prompt: 'Which wheat-based food item is consumed by the highest percentage (40%) of urban children on page 85?',
        subPromptEn: 'Check the bar graph in Activity 06.',
        options: ['Bread', 'Rotti', 'Biscuits', 'String hoppers'],
        correctIndex: 2,
        explanationSi: 'පිටුව 85 තීරු ප්‍රස්තාරයට අනුව Biscuits 40% කින් ඉහළම අගය ගනී (String hoppers 30%).'
      },
      {
        prompt: 'Choose the correct plural pair for "phenomenon" and "bacterium" (p.90).',
        subPromptEn: 'Review irregular foreign plurals.',
        options: ['phenomenons / bacteriums', 'phenomena / bacteria', 'phenomeni / bacteries', 'phenomenas / bacterias'],
        correctIndex: 1,
        explanationSi: '-on → -a (phenomena) සහ -um → -a (bacteria) නිවැරදි බහුවචන රූප වේ.'
      }
    ]
  },
  {
    unitId: 'eng_t2_4',
    subjectId: 'english',
    term: 2,
    pageRange: '91–100',
    titleSi: 'ඒකකය 09: Nature (ස්වභාවධර්මය, Debate Expressions & Prepositions)',
    subtitleEn: 'Unit 09: Nature — Kanneliya, Tourist Sites, Adjectives & Prepositions',
    languageMode: 'bilingual',
    storyIntro: 'Explore Kanneliya Forest Reserve (Galle), Delft Island, Nuwara Eliya, and Polonnaruwa. Earth Day නිවේදනයක්, විවාද ප්‍රකාශන (debate expressions), adjective suffixes සහ Prepositions (2) ද මෙහි ඇතුළත්ය.',
    keyPoints: [
      'Kanneliya Forest Reserve (p.91): Galle District, 125 km from Colombo; waterfalls Anagimale (2 km from entrance) & Narangas Ella; 301 plant species, 133 animal species, 59 bird species; high rain May–Jul & Oct–Nov (best for waterfalls); low water Mar–Apr & Aug–Sep (best for hiking).',
      'Sri Lankan destinations (p.94): Delft Island (40 min from Jaffna + ~1 hr ferry; wild horses, baobab tree, Devil\'s Well, Growing Stone); Nuwara Eliya (Devon & St. Clair falls, Lake Gregory, Haggala, Horton Plains); Polonnaruwa (Parakramabahu I, Lankatilaka Vihara, Gal Vihara, Tivanka Pilimage, Parakrama Samudra).',
      'Earth Day Announcement (p.96): "Let\'s Recycle Our Waste" poster competition on 5th June 2013 at 8 a.m. Debate phrases (p.97): "It is obvious that...", "Furthermore...", "Contrary to what you say...", "In conclusion...", "To sum up...".',
      'Adjective suffixes (p.98): -ful (successful), -less (careless), -ive (effective), -some (troublesome), -ous (mysterious). Prepositions (2) (pp.99–100): till, towards, until, round, since, within, off.'
    ],
    formulas: [
      'Adjectives: attract → attractive | medicine → medicinal | inform → informative | luxury → luxurious | adventure → adventurous',
      'since + starting point (since 8 o\'clock / since Grade 3) | until/till + endpoint (until Monday)'
    ],
    memoryTrick: 'Kanneliya biodiversity numbers: 301 plants, 133 animals, 59 birds. Hike when streams are LOW (Mar–Apr, Aug–Sep).',
    modelAnswerTitle: 'Adjective Suffixes & Prepositions (pp.98–100)',
    modelAnswerBody: '1) There are many attractive places in Sri Lanka. 2) The lecture on Disaster Management was very informative. 3) We have been learning English since we were in Grade 3. 4) You have to get off the bus at the junction. 5) I walked towards the building.',
    examTip: '"Get off the bus" (බසයෙන් බැසීම) සහ "since" (ආරම්භක වේලාව/වසර සමඟ) නිතර විභාගයේ එන prepositions ය.',
    flashcards: [
      { front: 'Kanneliya: distance, district & biodiversity?', back: '125 km from Colombo, Galle District; 301 plants, 133 animals, 59 birds (p.91).' },
      { front: 'Four famous attractions in Polonnaruwa (p.94)?', back: 'Lankatilaka Vihara, Gal Vihara, Tivanka Pilimage, Parakrama Samudra.' },
      { front: 'Form adjectives from: fear, awe, tire, adventure', back: 'fearful/fearsome, awesome, tiring/tiresome, adventurous (p.98).' }
    ],
    mcqs: [
      {
        prompt: 'Which months are ideal for hiking in Kanneliya Forest Reserve (p.91)?',
        subPromptEn: 'Check when stream water levels are low.',
        options: ['May to July', 'October to November', 'March to April and August to September', 'December to January'],
        correctIndex: 2,
        explanationSi: 'පිටුව 91 අනුව මාර්තු–අප්‍රේල් සහ අගෝස්තු–සැප්තැම්බර් කාලවල ජල මට්ටම අඩු නිසා hiking සඳහා සුදුසුම කාලයයි.'
      },
      {
        prompt: 'Choose the right preposition: "You have to get ________ the bus at the junction."',
        subPromptEn: 'From Activity 11 (p.100).',
        options: ['round', 'since', 'off', 'until'],
        correctIndex: 2,
        explanationSi: 'වාහනයකින් බැසීම දැක්වීමට "get off" යෙදේ.'
      }
    ]
  },
  {
    unitId: 'eng_t2_5',
    subjectId: 'english',
    term: 2,
    pageRange: '101–111',
    titleSi: 'ඒකකය 10: Personality (පෞරුෂය, Ought to / Need & Reciprocal Pronouns)',
    subtitleEn: 'Unit 10: Personality — Modals, Prefect Interview & Human Values',
    languageMode: 'bilingual',
    storyIntro: 'Vidath delivers a speech on personality, followed by Charaka Vishwa\'s school prefect interview. Ought to / need to, reciprocal pronouns (each other vs one another), 1–10 letter value words, and Dr. Ram Sharma\'s poem "Human Values" conclude Term 2.',
    keyPoints: [
      'Vidath\'s speech (pp.101–102): Personality comes by birth and environment; each person is unique, dynamic, and organized; we should not mock or compare.',
      'Ought to / Need to (p.103): "ought to" = advice/moral duty (negative: ought not); "need to" = necessity (negative: need not).',
      'Prefect interview (p.105): Charaka Vishwa from Ranminigama, Grade 10, President of Electronics Club, captain of U-17 volleyball team, aims to do A/L IT and become an IT professional.',
      'Reciprocal pronouns (p.107): "each other" = 2 people/things; "one another" = more than 2. Value words (p.109): 1-I, 2-We, 3-Ego, 4-Love, 5-Smile, 6-Rumour, 7-Success, 8-Jealousy, 9-Knowledge, 10-Confidence. Poem: "Human Values" by Dr. Ram Sharma (p.111).'
    ],
    formulas: [
      '2 people/things → each other (e.g., Upendran and Ganesh helped each other.)',
      '3+ people/things → one another (e.g., Students cooperate with one another.)'
    ],
    memoryTrick: 'EACH other = 2 words? Think "PAIR" (2)! ONE ANOTHER = "A crowd" (more than 2)!',
    modelAnswerTitle: 'Modals & Reciprocal Pronouns (p.103, p.107)',
    modelAnswerBody: '1) You ought to see a dentist. 2) You need not advise me; I know how to solve this matter. 3) The teacher asked the students to cooperate with one another. 4) Both sisters wanted to look after each other.',
    examTip: 'Ought to / need not වැනි modals පසුව verb එක base form එකෙන්ම තබන්න. 1–10 letter value table එකෙන් spelling හා vocabulary ප්‍රශ්න පැමිණිය හැක.',
    flashcards: [
      { front: 'When do we use "each other" vs "one another" (p.107)?', back: '"Each other" for two people; "one another" for more than two people.' },
      { front: 'From p.109: most powerful 9-letter & essential 10-letter words?', back: '9-letter: Knowledge (Acquire it). 10-letter: Confidence (Trust it).' },
      { front: 'Who wrote the poem "Human Values" (p.111)?', back: 'Dr. Ram Sharma.' }
    ],
    mcqs: [
      {
        prompt: 'Choose the correct pronoun: "Upendran and Ganesh took turns in helping ________."',
        subPromptEn: 'There are exactly two people (Activity 08, p.107).',
        options: ['one another', 'each other', 'themselves', 'another'],
        correctIndex: 1,
        explanationSi: 'පුද්ගලයන් දෙදෙනෙකු (Upendran සහ Ganesh) ගැන කියන නිසා "each other" යෙදේ.'
      },
      {
        prompt: 'Fill in the blank: "You ________ advise me. I know how to solve this matter."',
        subPromptEn: 'Expressing no necessity (Activity 02, p.103).',
        options: ['ought to', 'need to', 'need not', 'must'],
        correctIndex: 2,
        explanationSi: 'අවශ්‍යතාවක් නැති බව දැක්වීමට "need not" යෙදේ.'
      }
    ]
  },
  {
    unitId: 'eng_t3_1',
    subjectId: 'english',
    term: 3,
    pageRange: '112–120',
    titleSi: 'ඒකකය 11: The Right Career (වෘත්තීන්, අයදුම්පත් & Past Perfect Passive)',
    subtitleEn: 'Unit 11: The Right Career — Job Profiles, CVs & Past Perfect Passive',
    languageMode: 'bilingual',
    storyIntro: 'Students complete a career guidance questionnaire, match 6 job titles (Accountant, Driver, Customer Care Executive, Beautician, Journalist, Tour Guide), draft requests for Worldwide Shipping Pvt Ltd, and master Past Perfect Passive from Radha and Saroj\'s interview dialogue.',
    keyPoints: [
      'Job descriptions matching (p.114): Accountant (good at figures/office), Driver (on the go/lives in hands), Customer Care Executive (cares/communicates with customers), Beautician (artistic hands/make people look better), Journalist (communicator/writing), Tour Guide (own boss/travelling/meeting people).',
      'Teacher mind map (p.115): Place of work, Type of work, Working hours, Advantages, Disadvantages.',
      'Vacancy & formal forms (pp.116–118): Worldwide Shipping Pvt. Ltd., No. 13, Glennie Street, Colombo 09 (Tel: 012135773) — Marketing Executive, Customer Care Co-ordinator, Assistant Accountant; specimen Application Form & Message Form (Caller, For whom, Message, Contact no).',
      'Past Perfect Passive (pp.118–120): had + been + V3. E.g., "His uncle had told him about the vacancy" → "He had been told about the particular vacancy by his uncle." Negative: "Experience had not been asked for." Question: "Had any particular qualifications been asked for?"'
    ],
    formulas: [
      'Past Perfect Passive: Subject + had + been + V3 (+ by agent)',
      'Question: Had + Subject + been + V3 ...?'
    ],
    memoryTrick: 'Earlier past action in passive = "HAD + BEEN + V3" (always singular OR plural uses HAD!).',
    modelAnswerTitle: 'Past Perfect Passive Transformations (p.120)',
    modelAnswerBody: '1) Active: All the members had unanimously selected Inura as the president. → Passive: Inura had been unanimously selected as the president by all the members. 2) Active: The plumber had not repaired the broken tap. → Passive: The broken tap had not been repaired by the plumber. 3) Active: Had Thamara sent the invitations? → Passive: Had the invitations been sent by Thamara?',
    examTip: 'Application form එකක් පුරවන විට Date/Signature සහ "I certify that the details given above are true and correct" යන ප්‍රකාශය මතක තබා ගන්න.',
    flashcards: [
      { front: 'What are the 5 branches of the "Teacher" mind map (p.115)?', back: 'Place of work, Type of work, Working hours, Advantages, Disadvantages.' },
      { front: 'Past Perfect Passive of: "Somebody had taken my pen."', back: 'My pen had been taken (by somebody) (p.120).' },
      { front: '4 fields on the telephone Message Form (p.118)?', back: 'Caller, For whom, Message, Contact no.' }
    ],
    mcqs: [
      {
        prompt: 'Choose the correct Past Perfect Passive for: "The lawyer had signed the document."',
        subPromptEn: 'From Activity 11 (p.120).',
        options: [
          'The document was signed by the lawyer.',
          'The document has been signed by the lawyer.',
          'The document had been signed by the lawyer.',
          'The document had signed by the lawyer.'
        ],
        correctIndex: 2,
        explanationSi: 'Past Perfect Passive රටාව had + been + V3 ("had been signed") වේ.'
      },
      {
        prompt: 'According to Activity 03 (p.114), who says: "I use my hands with artistic sense. I use my skill and talent to make people look better"?',
        subPromptEn: 'Match the job title to its description.',
        options: ['Tour guide', 'Journalist', 'Beautician, Hair dressers', 'Customer Care Executive'],
        correctIndex: 2,
        explanationSi: 'කලාත්මකව මිනිසුන්ගේ පෙනුම ලස්සන කරන්නේ Beautician / Hair dressers ය.'
      }
    ]
  },
  {
    unitId: 'eng_t3_2',
    subjectId: 'english',
    term: 3,
    pageRange: '121–127',
    titleSi: 'ඒකකය 12: Success (සාර්ථකත්වය, Indirect Speech & Inspiring Figures)',
    subtitleEn: 'Unit 12: Success — Quotes, Indirect Speech, Chaplin & Dr. Kannangara',
    languageMode: 'bilingual',
    storyIntro: 'Students collect inspiring quotes (Karunananda, Churchill, Helen Keller, Colin Powell, Alexander, Edison, Gandhi), practise Indirect Speech, and study Nick Vujicic, Jessica Cox, Charlie Chaplin, and Dr. C.W.W. Kannangara.',
    keyPoints: [
      'Famous quotes (p.122): R. Karunananda (10,000 m Olympic spirit — taking part counts); Winston Churchill (courage to continue); Helen Keller (stick to it long enough); Colin Powell (preparation, hard work, learning from failure); Alexander (nothing impossible); Thomas Edison (try just one more time); Mahatma Gandhi (learn as if you were to live forever).',
      'Indirect speech (p.123): Present verbs shift to past ("like → liked", "will → would"). Example: Rasuni said that she liked to work hard and would become a successful scientist.',
      'Overcoming challenges (pp.124–127): Nick Vujicic & Jessica Cox; Sir Charles Spencer Chaplin (b. 16 Apr 1889 Walworth, London; worked at age 9; US at 19 with Fred Karno Co.; cinema 1913; silent films The Kid 1921, A Woman of Paris 1923, The Gold Rush 1925, The Circus 1928; d. 25 Dec 1977, age 88).',
      'Dr. C.W.W. Kannangara (p.127): born 13 Oct 1884 at Randombe, Ambalangoda; teacher → lawyer (1910); founder member of Ceylon National Congress; Minister of Education 1931–1947; Father of Free Education in Sri Lanka.'
    ],
    formulas: [
      'Indirect Speech: "I want to be a professor and I will never give up." → He said that he wanted to be a professor and would never give up.'
    ],
    memoryTrick: 'Chaplin films: 21-Kid, 23-Paris, 25-Gold Rush, 28-Circus. Kannangara: 1884 birth, 1910 lawyer, 1931–1947 Minister.',
    modelAnswerTitle: 'Indirect Speech Conversion (Activity 03, p.123)',
    modelAnswerBody: 'Direct: Sazi said, "I hope to become an owner of a large company and I know I can make it." → Indirect: Sazi said that she hoped to become an owner of a large company and she knew she could make it.',
    examTip: 'Biography essay ලියන විට birth date/place, education/early career, major achievements (වර්ෂ සහිතව), legacy/death යන අනුපිළිවෙල අනුගමනය කරන්න.',
    flashcards: [
      { front: 'Who said: "There are no secrets to success. It is the result of preparation, hard work, and learning from failure."?', back: 'Colin Powell (p.122).' },
      { front: 'Charlie Chaplin: birth year, death year, and 3 silent films?', back: '1889–1977; The Kid (1921), A Woman of Paris (1923), The Gold Rush (1925), The Circus (1928).' },
      { front: 'Dr. C.W.W. Kannangara: birthplace & years as Minister of Education?', back: 'Randombe, Ambalangoda (b. 13 Oct 1884); Minister of Education 1931–1947.' }
    ],
    mcqs: [
      {
        prompt: 'In what year did Charlie Chaplin enter the cinema world (p.126–127)?',
        subPromptEn: 'Check Yoga\'s essay notes on Charlie Chaplin.',
        options: ['1908', '1913', '1917', '1921'],
        correctIndex: 1,
        explanationSi: 'පිටුව 126–127 අනුව 1913 දී ඔහු cinema world එකට පිවිසියේය (1917 දී independent producer විය).'
      },
      {
        prompt: 'Convert to indirect speech: "I can make it," Sazi said.',
        subPromptEn: 'Shift modal verb to past tense (p.123).',
        options: [
          'Sazi said that I can make it.',
          'Sazi said that she could make it.',
          'Sazi said that she will make it.',
          'Sazi said that she made it.'
        ],
        correctIndex: 1,
        explanationSi: 'Direct speech හි "can" → Indirect speech හි "could" සහ "I" → "she" වේ.'
      }
    ]
  },
  {
    unitId: 'eng_t3_3',
    subjectId: 'english',
    term: 3,
    pageRange: '128–138',
    titleSi: 'ඒකකය 13: Future (අනාගතය, Earth Hour, If-Clauses & Future Perfect)',
    subtitleEn: 'Unit 13: Future — Earth Hour, Conditionals (Types 1–3) & NASA 2099',
    languageMode: 'bilingual',
    storyIntro: 'We begin with Earth Hour (last Saturday of March, 8:30–9:30 p.m.), then learn Conditional Sentences Types 1, 2, and 3 through a barter-market story and Mr. Mumble Jumble\'s blue saree mix-up, ending with NASA 2099 Future Perfect predictions.',
    keyPoints: [
      'Earth Hour (pp.128–129): annual global event on the last Saturday in March, switching off lights for one hour (8:30–9:30 p.m.) to show commitment to protecting the planet.',
      'If-Conditional Types 1–3 (pp.131–134): Type 1 (possible): If + Simple Present → will + V ("If you give me flour, I will exchange this bag of rice."). Type 2 (imaginary/unlikely): If + Simple Past → would + V ("If I were you, I would give this cow..."). Type 3 (impossible past): If + Past Perfect → would have + V3 ("If I had got something smaller, I would have exchanged it.").',
      'Mr. Mumble Jumble (pp.135–136): wanted a blue shirt for a wedding, didn\'t check his bag, got a blue saree instead, detained for 2 hours as a suspected shoplifter before the manager cleared it.',
      'Future Perfect predictions (NASA 2099, pp.136–137): Climatic conditions will have changed by 2099; melting glaciers will have caused sea levels to rise. Structure: subject + will have + V3.'
    ],
    formulas: [
      'Type 1: If + V1/s → will + V1',
      'Type 2: If + V2 (or were) → would + V1',
      'Type 3: If + had + V3 → would have + V3'
    ],
    memoryTrick: '1-2-3 Step Back: Type 1 (Present → will), Type 2 (Past → would), Type 3 (Past Perfect → would have + V3).',
    modelAnswerTitle: 'Conditional Sentences & Future Perfect (pp.132–137)',
    modelAnswerBody: 'Type 1: If they invite me to the party, I will attend it. Type 2: If Savindu were the captain, everyone would know him. Type 3 (Mumble Jumble): If he had checked the bag before leaving the counter, he would have seen the saree. Future Perfect: Astronauts will have landed on Mars by the year 2030.',
    examTip: 'Type 2 හිදී සියලුම subjects සමඟ "If I were / If he were / If Savindu were" යෙදෙන බව විභාගයේදී විශේෂයෙන් මතක තබා ගන්න.',
    flashcards: [
      { front: 'When is Earth Hour held each year (p.128)?', back: 'Last Saturday in March, from 8:30 p.m. to 9:30 p.m.' },
      { front: 'Identify the 3 conditional formulas.', back: 'T1: If+Pres → will+V. T2: If+Past → would+V. T3: If+had+V3 → would have+V3.' },
      { front: 'Why was Mr. Mumble Jumble detained (p.135)?', back: 'The cashier put a blue saree in his bag instead of a blue shirt, so the contents did not match the bill.' }
    ],
    mcqs: [
      {
        prompt: 'Complete this Type 3 conditional about Mr. Mumble Jumble: "If he ________ the bag, he would have seen the saree."',
        subPromptEn: 'Check the example on page 135.',
        options: ['checked', 'checks', 'had checked', 'will check'],
        correctIndex: 2,
        explanationSi: 'Type 3 (impossible past) if-clause එක Past Perfect (had + V3) විය යුතුය.'
      },
      {
        prompt: 'Earth Hour encourages turning off lights for one hour on which day (p.128)?',
        subPromptEn: 'From "What is Earth Hour?"',
        options: ['First Sunday in June', 'Last Saturday in March', '5th June every year', 'Last Friday in April'],
        correctIndex: 1,
        explanationSi: 'පිටුව 128 අනුව Earth Hour සෑම වසරකම මාර්තු මාසයේ අවසන් සෙනසුරාදා රාත්‍රී 8:30 සිට 9:30 දක්වා පවත්වනු ලැබේ.'
      }
    ]
  },
  {
    unitId: 'eng_t3_4',
    subjectId: 'english',
    term: 3,
    pageRange: '139–148',
    titleSi: 'ඒකකය 14: Sports (ක්‍රීඩා, Ellipsis & Past Perfect Continuous)',
    subtitleEn: 'Unit 14: Sports — Ellipsis, Past Perfect Continuous & Sports Facts',
    languageMode: 'bilingual',
    storyIntro: 'Binara and Nisal discuss a cricket win (Methun: 76 runs, 3 wickets) and a rained-off volleyball match. ඉන්පසු "Neither did/have I" ellipsis, Past Perfect Continuous, Uduwela MV vs Heenwella MV 50th encounter, ක්‍රීඩා 5 ක් සහ sportsmanship quotes ඉගෙන ගනිමු.',
    keyPoints: [
      'Ellipsis (pp.139–141): Positive ("So am I", "So is Jaffna", "I did too", "Vimukthi does, too"); Negative ("Neither did his sister", "Neither have I").',
      'Past Perfect Continuous (p.142): had + been + V-ing — action continuing up to a past moment ("We had been playing for only a few minutes when it started to rain.").',
      'School cricket report (p.143): Uduwela MV (223/9; Mayuka Peiris 62 off 48, Ganesh Pillai 47 off 56) beat Heenwella MV (all out 139, target 160 in 32 overs) by 17 runs; annual match since 1964 (50th encounter). Prepositions highlighted: before, during, off, until, after, against, within, since.',
      'Sports facts (pp.144–146): Netball (7 players, 60 min, hold max 3 sec, England 1890s), Basketball (USA, 5 players, 4×12 min quarters), Elle (traditional Sri Lankan, 16 players, bamboo stick), Volleyball (6 players, 25 pts), Badminton (21 pts). Sportsmanship quotes (p.147): Michael Jordan, Sue Wicks, Knute Rockne.'
    ],
    formulas: [
      'Past Perfect Continuous: had + been + verb-ing (when/before + Simple Past)',
      'Negative ellipsis: Neither + auxiliary + subject (e.g., Neither did his sister. / Neither have I.)'
    ],
    memoryTrick: 'Players count: B-V-N-E = Basketball (5), Volleyball (6), Netball (7), Elle (16).',
    modelAnswerTitle: 'Ellipsis & Past Perfect Continuous (pp.141–142)',
    modelAnswerBody: 'Ellipsis: A: "I haven\'t done my homework." B: "Neither have I." (= B hasn\'t done his/her homework either.) Past Perfect Continuous: 1) The boys were covered in mud. They had been playing in the field. 2) He had been working too hard before he fell ill.',
    examTip: 'Negative වාක්‍යයකට එකඟ වීමේදී "So do I" නොව "Neither do/did/have I" යොදන්න. ක්‍රීඩා පිළිබඳ essay/speech එකක players, equipment, rules/points, duration යන කරුණු ඇතුළත් කරන්න.',
    flashcards: [
      { front: 'How many players per team in Netball, Basketball, Volleyball, Elle?', back: 'Netball 7, Basketball 5, Volleyball 6, Elle 16 (pp.144–146).' },
      { front: 'Meaning of "Neither did his sister." (p.141)?', back: 'His sister did not come to school (was absent) yesterday either.' },
      { front: 'Winning points for Volleyball vs Badminton (p.146)?', back: 'Volleyball: 25 points. Badminton: 21 points.' }
    ],
    mcqs: [
      {
        prompt: 'In Netball, how long may a player hold the ball before passing or shooting (p.145)?',
        subPromptEn: 'From Risuli\'s morning assembly speech.',
        options: ['Up to 3 seconds', 'Up to 5 seconds', 'Up to 10 seconds', 'Up to 12 seconds'],
        correctIndex: 0,
        explanationSi: 'පිටුව 145 අනුව Netball හිදී ක්‍රීඩිකාවකට පන්දුව තත්පර 3ක් දක්වා පමණක් තබාගත හැක.'
      },
      {
        prompt: 'Complete using Past Perfect Continuous: "The boys were covered in mud. They ________ (play) in the field."',
        subPromptEn: 'From Activity 03 (p.142).',
        options: ['have been playing', 'had been playing', 'were being played', 'had played'],
        correctIndex: 1,
        explanationSi: 'අතීත අවස්ථාවකට පෙර සිට අඛණ්ඩව සිදුවෙමින් පැවති ක්‍රියාවට "had been playing" යෙදේ.'
      }
    ]
  }
];
