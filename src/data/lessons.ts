export interface LessonOption {
  id: string;
  text: string;
  subText?: string;
  isCorrect: boolean;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface LessonQuestion {
  id: number;
  type: 'word-chips' | 'listen-select' | 'missing-fidel' | 'matching-pairs' | 'character-choice';
  prompt: string;
  subPrompt?: string;
  characterAvatar?: string;
  characterSpeech?: string;
  ttsWord?: string;
  correctOrder?: string[];
  wordBank?: string[];
  options?: LessonOption[];
  pairs?: MatchingPair[];
  explanation: string;
}

export interface LessonClassNode {
  id: number;
  unit: 1 | 2;
  title: string;
  subTitle: string;
  icon: string;
  xOffset: number;
  xpReward: number;
  questions: LessonQuestion[];
}

export const LESSON_CLASSES: LessonClassNode[] = [
  // ================= UNIT 1: Basics & Daily Greetings =================
  {
    id: 1,
    unit: 1,
    title: 'Greetings',
    subTitle: 'Selam & Hello',
    icon: '⭐',
    xOffset: 0,
    xpReward: 15,
    questions: [
      {
        id: 101,
        type: 'character-choice',
        characterAvatar: '🦁',
        characterSpeech: 'ሰላም! (Selam!)',
        prompt: 'Select the correct meaning',
        subPrompt: 'Anbessa greets you warmly',
        options: [
          { id: 'g1', text: 'Hello / Peace', subText: 'Classic greeting', isCorrect: true },
          { id: 'g2', text: 'Goodbye', subText: 'Farewell', isCorrect: false },
          { id: 'g3', text: 'Coffee', subText: 'Buna', isCorrect: false },
        ],
        explanation: 'ሰላም (Selam) means both "Hello" and "Peace" in Amharic and Ge’ez.',
      },
      {
        id: 102,
        type: 'word-chips',
        prompt: 'Tap the words to say: "May peace be with you!"',
        subPrompt: 'The timeless Ethiopian greeting',
        correctOrder: ['ሰላም', 'ለእናንተ', 'ይሁን'],
        wordBank: ['ይሁን', 'አመሰግናለሁ', 'ሰላም', 'ለእናንተ', 'እንዴት', 'ጥሩ'],
        explanation: 'ሰላም ለእናንተ ይሁን (Selam le’enante yihun) wishes peace to everyone!',
      },
      {
        id: 103,
        type: 'listen-select',
        prompt: 'Listen and select the greeting you hear:',
        subPrompt: '🔊 Tap speaker to listen carefully',
        ttsWord: 'እንደምን አደርክ',
        options: [
          { id: 'gm1', text: 'እንደምን አደርክ', subText: 'Endemin aderk (Good morning)', isCorrect: true },
          { id: 'gm2', text: 'ደህና ሁን', subText: 'Dehna hun (Goodbye)', isCorrect: false },
          { id: 'gm3', text: 'አንበሳ', subText: 'Anbessa (Lion)', isCorrect: false },
          { id: 'gm4', text: 'ውሃ', subText: 'Weha (Water)', isCorrect: false },
        ],
        explanation: 'እንደምን አደርክ (Endemin aderk) means "Good morning" (literally: how did you spend the night?).',
      },
      {
        id: 104,
        type: 'matching-pairs',
        prompt: 'Select the matching pairs',
        subPrompt: 'Match each Amharic greeting with its English meaning',
        pairs: [
          { id: 'p1', left: 'ሰላም', right: 'Hello / Peace' },
          { id: 'p2', left: 'ቻው', right: 'Bye' },
          { id: 'p3', left: 'ደህና ነኝ', right: 'I am fine' },
          { id: 'p4', left: 'እንኳን ደህና መጣህ', right: 'Welcome' },
          { id: 'p5', left: 'እንዴት ነህ', right: 'How are you?' },
        ],
        explanation: 'Great job matching all 5 everyday Ethiopian greetings!',
      },
    ],
  },
  {
    id: 2,
    unit: 1,
    title: 'First Words',
    subTitle: 'Yes, No & Thank you',
    icon: '🎯',
    xOffset: -65,
    xpReward: 15,
    questions: [
      {
        id: 201,
        type: 'character-choice',
        characterAvatar: '👧🏾',
        characterSpeech: 'አመሰግናለሁ! (Amesegenalehu!)',
        prompt: 'What is Selam saying?',
        subPrompt: 'Expressing gratitude',
        options: [
          { id: 'fw1', text: 'Thank you', subText: 'Polite gratitude', isCorrect: true },
          { id: 'fw2', text: 'Excuse me', subText: 'Yikirta', isCorrect: false },
          { id: 'fw3', text: 'Good night', subText: 'Dehna eder', isCorrect: false },
        ],
        explanation: 'አመሰግናለሁ (Amesegenalehu) means "Thank you".',
      },
      {
        id: 202,
        type: 'word-chips',
        prompt: 'Assemble the phrase: "Thank you very much!"',
        subPrompt: 'Use betam + amesegenalehu',
        correctOrder: ['በጣም', 'አመሰግናለሁ'],
        wordBank: ['እሺ', 'አመሰግናለሁ', 'ሰላም', 'በጣም', 'አይ', 'አዎ'],
        explanation: 'በጣም (betam = very much) + አመሰግናለሁ (amesegenalehu = thank you).',
      },
      {
        id: 203,
        type: 'listen-select',
        prompt: 'Listen to the speaker and pick the matching word:',
        subPrompt: '🔊 Tap speaker to listen',
        ttsWord: 'አዎ',
        options: [
          { id: 'y1', text: 'አዎ', subText: 'Awo (Yes ✓)', isCorrect: true },
          { id: 'y2', text: 'አይ', subText: 'Ay (No ✕)', isCorrect: false },
          { id: 'y3', text: 'እሺ', subText: 'Eshi (Okay 👍)', isCorrect: false },
          { id: 'y4', text: 'ይቅርታ', subText: 'Yikirta (Sorry 🙏)', isCorrect: false },
        ],
        explanation: 'አዎ (Awo) means "Yes", while አይ (Ay) means "No".',
      },
      {
        id: 204,
        type: 'matching-pairs',
        prompt: 'Select the matching pairs',
        subPrompt: 'Match each essential word with its meaning',
        pairs: [
          { id: 'f1', left: 'አዎ', right: 'Yes' },
          { id: 'f2', left: 'አይ', right: 'No' },
          { id: 'f3', left: 'እሺ', right: 'Okay' },
          { id: 'f4', left: 'ይቅርታ', right: 'Sorry / Excuse me' },
          { id: 'f5', left: 'እባክህ', right: 'Please' },
        ],
        explanation: 'You mastered the 5 most useful polite words in Amharic!',
      },
    ],
  },
  {
    id: 3,
    unit: 1,
    title: 'Fidel Sounds',
    subTitle: 'ሀ ሁ ሂ ሃ ሄ ህ ሆ',
    icon: '🔤',
    xOffset: -95,
    xpReward: 15,
    questions: [
      {
        id: 301,
        type: 'missing-fidel',
        prompt: 'Select the missing Fidel to complete the word "Selam":',
        subPrompt: 'ሰ ___ ም (Peace)',
        options: [
          { id: 'a', text: 'ላ', subText: 'la (4th order)', isCorrect: true },
          { id: 'b', text: 'ለ', subText: 'le (1st order)', isCorrect: false },
          { id: 'c', text: 'ሊ', subText: 'li (3rd order)', isCorrect: false },
          { id: 'd', text: 'ሎ', subText: 'lo (7th order)', isCorrect: false },
        ],
        explanation: 'ሰ + ላ + ም = ሰላም (Selam). "ላ" is the 4th order (ራብዕ) with the "a" vowel.',
      },
      {
        id: 302,
        type: 'character-choice',
        characterAvatar: '🦉',
        characterSpeech: 'ሀ ሁ ሂ ሃ ሄ ህ ሆ',
        prompt: 'Which Fidel order has the "u" vowel sound (ካዕብ)?',
        subPrompt: 'Look at the small dash on the right side',
        options: [
          { id: 'o1', text: 'ሁ (hu)', subText: '2nd order — Ka’ib', isCorrect: true },
          { id: 'o2', text: 'ሂ (hi)', subText: '3rd order — Salis', isCorrect: false },
          { id: 'o3', text: 'ሆ (ho)', subText: '7th order — Sab’i', isCorrect: false },
        ],
        explanation: 'ሁ (hu) is the 2nd order (ካዕብ). Every Fidel family adds the same vowel marks!',
      },
      {
        id: 303,
        type: 'missing-fidel',
        prompt: 'Complete the word "Buna" (Coffee):',
        subPrompt: '___ ና (Coffee)',
        options: [
          { id: 'b1', text: 'ቡ', subText: 'bu (2nd order)', isCorrect: true },
          { id: 'b2', text: 'በ', subText: 'be (1st order)', isCorrect: false },
          { id: 'b3', text: 'ቢ', subText: 'bi (3rd order)', isCorrect: false },
          { id: 'b4', text: 'ቦ', subText: 'bo (7th order)', isCorrect: false },
        ],
        explanation: 'ቡ (bu) + ና (na) = ቡና (Buna)!',
      },
      {
        id: 304,
        type: 'matching-pairs',
        prompt: 'Match each Fidel syllable to its sound',
        subPrompt: 'The "Ha" (ሀ) family across vowel orders',
        pairs: [
          { id: 'h1', left: 'ሀ', right: 'ha (1st)' },
          { id: 'h2', left: 'ሁ', right: 'hu (2nd)' },
          { id: 'h3', left: 'ሂ', right: 'hi (3rd)' },
          { id: 'h4', left: 'ሄ', right: 'he (5th)' },
          { id: 'h5', left: 'ሆ', right: 'ho (7th)' },
        ],
        explanation: 'Learning the 7 vowel orders unlocks reading every word in Ethiopic script!',
      },
    ],
  },
  {
    id: 4,
    unit: 1,
    title: 'Adey Abeba Chest',
    subTitle: 'Milestone Reward',
    icon: '🎁',
    xOffset: -35,
    xpReward: 25,
    questions: [
      {
        id: 401,
        type: 'character-choice',
        characterAvatar: '🌸',
        characterSpeech: 'አደይ አበባ (Adey Abeba)',
        prompt: 'Bonus Chest! What does "Adey Abeba" represent in Ethiopia?',
        subPrompt: 'Answer to unlock your milestone reward',
        options: [
          { id: 'c1', text: 'Golden New Year Daisy', subText: 'Symbol of Enkutatash', isCorrect: true },
          { id: 'c2', text: 'A mountain peak', subText: 'Ras Dashen', isCorrect: false },
          { id: 'c3', text: 'A traditional drum', subText: 'Kebero', isCorrect: false },
        ],
        explanation: 'Adey Abeba blooms across Ethiopia every September to welcome Enkutatash (Ethiopian New Year)!',
      },
      {
        id: 402,
        type: 'word-chips',
        prompt: 'Build the celebration phrase: "Happy New Year!"',
        subPrompt: 'Melkam Addis Amet',
        correctOrder: ['መልካም', 'አዲስ', 'ዓመት'],
        wordBank: ['ዓመት', 'ሰላም', 'መልካም', 'አዲስ', 'ቡና'],
        explanation: 'መልካም አዲስ ዓመት (Melkam Addis Amet) means Happy New Year!',
      },
      {
        id: 403,
        type: 'matching-pairs',
        prompt: 'Unlock the Chest: Match the cultural treasures!',
        subPrompt: 'Ethiopian heritage words',
        pairs: [
          { id: 'm1', left: 'አበባ', right: 'Flower' },
          { id: 'm2', left: 'መልካም', right: 'Good / Happy' },
          { id: 'm3', left: 'አዲስ', right: 'New' },
          { id: 'm4', left: 'ኢትዮጵያ', right: 'Ethiopia' },
          { id: 'm5', left: 'ፍቅር', right: 'Love' },
        ],
        explanation: 'Chest unlocked! You earned bonus XP and Adey Abeba flowers!',
      },
    ],
  },
  {
    id: 5,
    unit: 1,
    title: 'Animals of Ethiopia',
    subTitle: 'Anbessa, Zihon, Feres',
    icon: '🦁',
    xOffset: 50,
    xpReward: 15,
    questions: [
      {
        id: 501,
        type: 'listen-select',
        prompt: 'Listen to the native Addis AI speaker and select the animal:',
        subPrompt: '🔊 Tap speaker to listen carefully',
        ttsWord: 'አንበሳ',
        options: [
          { id: 'opt1', text: 'አንበሳ', subText: 'Anbessa (Lion 🦁)', isCorrect: true },
          { id: 'opt2', text: 'ዝሆን', subText: 'Zihon (Elephant 🐘)', isCorrect: false },
          { id: 'opt3', text: 'ፈረስ', subText: 'Feres (Horse 🐎)', isCorrect: false },
          { id: 'opt4', text: 'ውሻ', subText: 'Wusha (Dog 🐕)', isCorrect: false },
        ],
        explanation: 'አንበሳ (Anbessa) means Lion — our FidelKids mascot!',
      },
      {
        id: 502,
        type: 'character-choice',
        characterAvatar: '👦🏾',
        characterSpeech: 'ፈረስ (Feres)',
        prompt: 'Which animal is Abebe talking about?',
        subPrompt: 'Select the correct translation',
        options: [
          { id: 'an1', text: 'Horse 🐎', subText: 'Feres', isCorrect: true },
          { id: 'an2', text: 'Cat 🐈', subText: 'Dimet', isCorrect: false },
          { id: 'an3', text: 'Bird 🐦', subText: 'Wef', isCorrect: false },
        ],
        explanation: 'ፈረስ (Feres) means Horse in Amharic.',
      },
      {
        id: 503,
        type: 'missing-fidel',
        prompt: 'Complete the word for "Lion" (Anbessa):',
        subPrompt: 'አን ___ ሳ (Lion 🦁)',
        options: [
          { id: 'l1', text: 'በ', subText: 'be', isCorrect: true },
          { id: 'l2', text: 'ቡ', subText: 'bu', isCorrect: false },
          { id: 'l3', text: 'መ', subText: 'me', isCorrect: false },
          { id: 'l4', text: 'ተ', subText: 'te', isCorrect: false },
        ],
        explanation: 'አን + በ + ሳ = አንበሳ (Anbessa).',
      },
      {
        id: 504,
        type: 'matching-pairs',
        prompt: 'Select the matching animal pairs',
        subPrompt: 'Match each Ethiopian animal name',
        pairs: [
          { id: 'a1', left: 'አንበሳ', right: 'Lion 🦁' },
          { id: 'a2', left: 'ዝሆን', right: 'Elephant 🐘' },
          { id: 'a3', left: 'ፈረስ', right: 'Horse 🐎' },
          { id: 'a4', left: 'ውሻ', right: 'Dog 🐕' },
          { id: 'a5', left: 'ድመት', right: 'Cat 🐈' },
        ],
        explanation: 'Awesome! You know 5 animal names in Amharic!',
      },
    ],
  },
  {
    id: 6,
    unit: 1,
    title: 'Unit 1 Trophy',
    subTitle: 'Mastery Review',
    icon: '🏆',
    xOffset: 0,
    xpReward: 30,
    questions: [
      {
        id: 601,
        type: 'word-chips',
        prompt: 'Unit 1 Review: Build "Hello, thank you very much"',
        subPrompt: 'Combine greeting + gratitude',
        correctOrder: ['ሰላም', 'በጣም', 'አመሰግናለሁ'],
        wordBank: ['አመሰግናለሁ', 'አይ', 'ሰላም', 'በጣም', 'ዝሆን'],
        explanation: 'ሰላም በጣም አመሰግናለሁ — "Hello, thank you very much!"',
      },
      {
        id: 602,
        type: 'missing-fidel',
        prompt: 'Fill in the missing Fidel for "Ethiopia":',
        subPrompt: 'ኢትዮ ___ ያ',
        options: [
          { id: 'e1', text: 'ጵ', subText: 'p’ə (6th order)', isCorrect: true },
          { id: 'e2', text: 'ፐ', subText: 'pe (1st order)', isCorrect: false },
          { id: 'e3', text: 'ለ', subText: 'le (1st order)', isCorrect: false },
          { id: 'e4', text: 'ሰ', subText: 'se (1st order)', isCorrect: false },
        ],
        explanation: 'ኢትዮጵያ (Ityop’p’iya) uses ጵ!',
      },
      {
        id: 603,
        type: 'matching-pairs',
        prompt: 'Final Unit 1 Challenge: Match all pairs!',
        subPrompt: 'Prove your mastery to unlock Unit 2',
        pairs: [
          { id: 'u1', left: 'ሰላም', right: 'Peace / Hello' },
          { id: 'u2', left: 'አመሰግናለሁ', right: 'Thank you' },
          { id: 'u3', left: 'አንበሳ', right: 'Lion' },
          { id: 'u4', left: 'አዎ', right: 'Yes' },
          { id: 'u5', left: 'መልካም', right: 'Good' },
        ],
        explanation: 'Unit 1 Complete! Unit 2 (Ge’ez Numbers & Family) is now unlocked!',
      },
    ],
  },

  // ================= UNIT 2: Ge'ez Numbers & Family =================
  {
    id: 7,
    unit: 2,
    title: 'Numbers ፩ - ፲',
    subTitle: "Count in Ge'ez & Amharic",
    icon: '🔢',
    xOffset: -50,
    xpReward: 20,
    questions: [
      {
        id: 701,
        type: 'character-choice',
        characterAvatar: '🦁',
        characterSpeech: '፩፣ ፪፣ ፫ (And, Hulet, Sost)',
        prompt: 'What does ፩ (And) mean?',
        subPrompt: 'Start counting in Ge’ez numerals',
        options: [
          { id: 'n1', text: '1 (One)', subText: '፩ — And', isCorrect: true },
          { id: 'n2', text: '2 (Two)', subText: '፪ — Hulet', isCorrect: false },
          { id: 'n3', text: '5 (Five)', subText: '፭ — Ammist', isCorrect: false },
        ],
        explanation: '፩ (And) is 1, ፪ (Hulet) is 2, and ፫ (Sost) is 3!',
      },
      {
        id: 702,
        type: 'listen-select',
        prompt: 'Listen and choose the number you hear:',
        subPrompt: '🔊 Tap speaker to listen',
        ttsWord: 'አምስት',
        options: [
          { id: 'num5', text: '፭ — አምስት', subText: 'Ammist (5)', isCorrect: true },
          { id: 'num3', text: '፫ — ሶስት', subText: 'Sost (3)', isCorrect: false },
          { id: 'num4', text: '፬ — አራት', subText: 'Arat (4)', isCorrect: false },
          { id: 'num10', text: '፲ — አስር', subText: 'Assir (10)', isCorrect: false },
        ],
        explanation: 'አምስት (Ammist) is 5 (፭).',
      },
      {
        id: 703,
        type: 'matching-pairs',
        prompt: "Match the Ge'ez numerals to their Amharic names",
        subPrompt: 'Count from 1 to 5',
        pairs: [
          { id: 'g1', left: '፩', right: '1 — አንድ (And)' },
          { id: 'g2', left: '፪', right: '2 — ሁለት (Hulet)' },
          { id: 'g3', left: '፫', right: '3 — ሶስት (Sost)' },
          { id: 'g4', left: '፬', right: '4 — አራት (Arat)' },
          { id: 'g5', left: '፭', right: '5 — አምስት (Ammist)' },
        ],
        explanation: 'You can now read and count with ancient Ge’ez numerals ፩ through ፭!',
      },
    ],
  },
  {
    id: 8,
    unit: 2,
    title: 'Buna Ceremony',
    subTitle: 'Coffee & Hospitality',
    icon: '☕',
    xOffset: 45,
    xpReward: 20,
    questions: [
      {
        id: 801,
        type: 'listen-select',
        prompt: 'Listen to the speaker and choose what you hear:',
        subPrompt: '🔊 Tap speaker to listen',
        ttsWord: 'ቡና',
        options: [
          { id: 'buna', text: 'ቡና', subText: 'Buna (Coffee ☕)', isCorrect: true },
          { id: 'shay', text: 'ሻይ', subText: 'Shay (Tea 🍵)', isCorrect: false },
          { id: 'weha', text: 'ውሃ', subText: 'Weha (Water 💧)', isCorrect: false },
          { id: 'injera', text: 'እንጀራ', subText: 'Injera (Flatbread 🫓)', isCorrect: false },
        ],
        explanation: 'ቡና (Buna) is Ethiopian coffee, the centerpiece of traditional hospitality!',
      },
      {
        id: 802,
        type: 'word-chips',
        prompt: 'Order politely: "Coffee, please"',
        subPrompt: 'At the Ethiopian Buna ceremony',
        correctOrder: ['ቡና', 'እባክህ'],
        wordBank: ['እባክህ', 'ውሃ', 'ቡና', 'አይ', 'ፈረስ'],
        explanation: 'ቡና እባክህ (Buna ibakih) means "Coffee, please".',
      },
      {
        id: 803,
        type: 'matching-pairs',
        prompt: 'Match the Buna ceremony & table words',
        subPrompt: 'Ethiopian hospitality vocabulary',
        pairs: [
          { id: 'c1', left: 'ቡና', right: 'Coffee ☕' },
          { id: 'c2', left: 'ውሃ', right: 'Water 💧' },
          { id: 'c3', left: 'እንጀራ', right: 'Injera 🫓' },
          { id: 'c4', left: 'ሻይ', right: 'Tea 🍵' },
          { id: 'c5', left: 'ዳቦ', right: 'Bread 🍞' },
        ],
        explanation: 'Delicious! You are ready for an Ethiopian Buna ceremony!',
      },
    ],
  },
  {
    id: 9,
    unit: 2,
    title: 'Family Members',
    subTitle: 'Enat, Abat, Wendim',
    icon: '👨‍👩‍👧',
    xOffset: 0,
    xpReward: 25,
    questions: [
      {
        id: 901,
        type: 'character-choice',
        characterAvatar: '👵🏾',
        characterSpeech: 'እናት እና አባት (Enat ena Abat)',
        prompt: 'Who is Grandma talking about?',
        subPrompt: 'Family vocabulary',
        options: [
          { id: 'fm1', text: 'Mother and Father', subText: 'Enat = Mother, Abat = Father', isCorrect: true },
          { id: 'fm2', text: 'Brother and Sister', subText: 'Wendim & Ehit', isCorrect: false },
          { id: 'fm3', text: 'Lion and Elephant', subText: 'Anbessa & Zihon', isCorrect: false },
        ],
        explanation: 'እናት (Enat) = Mother, እና (ena) = and, አባት (Abat) = Father.',
      },
      {
        id: 902,
        type: 'word-chips',
        prompt: 'Build the phrase: "I love my family"',
        subPrompt: 'Expressing love for family',
        correctOrder: ['ቤተሰቤን', 'እወዳለሁ'],
        wordBank: ['እወዳለሁ', 'ሰላም', 'ቤተሰቤን', 'ቡና', 'አዎ'],
        explanation: 'ቤተሰቤን እወዳለሁ (Beteseben ewedalehu) means "I love my family!"',
      },
      {
        id: 903,
        type: 'matching-pairs',
        prompt: 'Match each family member',
        subPrompt: 'Unit 2 Finale!',
        pairs: [
          { id: 'fa1', left: 'እናት', right: 'Mother' },
          { id: 'fa2', left: 'አባት', right: 'Father' },
          { id: 'fa3', left: 'ወንድም', right: 'Brother' },
          { id: 'fa4', left: 'እህት', right: 'Sister' },
          { id: 'fa5', left: 'ቤተሰብ', right: 'Family' },
        ],
        explanation: 'Congratulations! You completed Unit 2: Ge’ez Numbers & Family!',
      },
    ],
  },
];

export function getLessonById(nodeId: number): LessonClassNode {
  return LESSON_CLASSES.find((l) => l.id === nodeId) || LESSON_CLASSES[0];
}

export function getNextLessonById(nodeId: number): LessonClassNode | null {
  const idx = LESSON_CLASSES.findIndex((l) => l.id === nodeId);
  if (idx >= 0 && idx + 1 < LESSON_CLASSES.length) {
    return LESSON_CLASSES[idx + 1];
  }
  return null;
}
