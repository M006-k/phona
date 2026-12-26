/* Phona · Passages for each path */
'use strict';

/* =========================
   PASSAGES DATA
   ========================= */
const PASSAGES = {
  college: [
    {
      id: 'cp1',
      titleEn: 'Why Dialects Drift Over Time',
      titleAr: 'لماذا تتباعد اللهجات مع الزمن',
      tag: 'Linguistics',
      text: 'When speakers settle in new regions, each <w:phoneme>phoneme</w:phoneme> gradually shifts. A change in <w:schedule>schedule</w:schedule> or stress pattern can create a lasting difference in rhythm and <w:syntax>syntax</w:syntax> without blocking mutual understanding.',
      ar: 'عندما يستقر المتحدثون في مناطق جديدة، يتغيّر كل صوت لغوي تدريجياً. وقد يُحدث تغيّر النطق أو التشديد فرقاً دائماً في الإيقاع وبناء الجملة دون أن يمنع الفهم المتبادل.',
      promptEn: 'Listen once in UK and once in US, then write one sentence using "phoneme" or "syntax".',
      promptAr: 'استمع مرة بالبريطانية ومرة بالأمريكية، ثم اكتب جملة باستخدام phoneme أو syntax.',
      keywords: ['phoneme', 'syntax', 'schedule', 'dialect', 'stress'],
      qEn: 'According to the passage, do sound shifts always prevent understanding?',
      qAr: 'بحسب الفقرة، هل تمنع التحولات الصوتية الفهم المتبادل دائماً؟',
      options: ['No, mutual understanding remains.', 'Yes, immediately.', 'Only in poetry.', 'Never mentioned.'],
      answer: 0
    },
    {
      id: 'cp2',
      titleEn: 'Sound & Imagery in Verse',
      titleAr: 'الصوت والصورة في الشعر',
      tag: 'Literature',
      text: 'Writers combine <w:alliteration>alliteration</w:alliteration> with crisp <w:metaphor>metaphor</w:metaphor> to make an <w:ephemeral>ephemeral</w:ephemeral> moment feel alive. Deliberate <w:ambiguity>ambiguity</w:ambiguity> invites readers to hear two meanings at once.',
      ar: 'يدمج الكتّاب الجناس الاستهلالي مع الاستعارة الدقيقة لجعل لحظة عابرة تبدو حيّة. كما يدعو الغموض المقصود القارئ إلى التقاط معنيين في آنٍ واحد.',
      promptEn: 'Summarize in one short sentence how sound devices shape poetry (use "metaphor" or "alliteration").',
      promptAr: 'لخّص في جملة قصيرة كيف تشكّل الأدوات الصوتية النص الشعري.',
      keywords: ['metaphor', 'alliteration', 'ambiguity', 'ephemeral'],
      qEn: 'Why do writers sometimes include deliberate ambiguity?',
      qAr: 'لماذا يضيف الكتّاب غموضاً مقصوداً أحياناً؟',
      options: ['To suggest multiple meanings at once', 'To hide spelling errors', 'To shorten the title', 'To avoid metaphor'],
      answer: 0
    },
    {
      id: 'cp3',
      titleEn: 'Clear Terms in Science & Medicine',
      titleAr: 'دقّة المصطلحات في العلوم والطب',
      tag: 'Science & Med',
      text: 'Whether describing a chemical <w:catalyst>catalyst</w:catalyst> or a patient’s <w:prognosis>prognosis</w:prognosis>, accurate pronunciation builds trust. Adopting a clear <w:paradigm>paradigm</w:paradigm> across teams prevents costly confusion.',
      ar: 'سواء عند وصف عامل محفّز كيميائي أو توقّع مسار حالة مريض، فإن النطق الدقيق يبني الثقة. واعتماد إطار واضح بين الفرق يمنع الالتباس المكلف.',
      promptEn: 'Write a clear sentence using either "catalyst" or "prognosis".',
      promptAr: 'اكتب جملة واضحة تستخدم catalyst أو prognosis.',
      keywords: ['catalyst', 'prognosis', 'paradigm'],
      qEn: 'What does a shared paradigm help prevent?',
      qAr: 'ماذا يساعد الإطار الواضح المشترك على منعه؟',
      options: ['Costly confusion', 'Medical progress', 'All reactions', 'Writing notes'],
      answer: 0
    }
  ],
  kids3: [
    {
      id: 'kp1',
      titleEn: 'Sunny’s Morning Walk',
      titleAr: 'نزهة الصباح المشمسة',
      tag: 'Story',
      text: 'Every morning I <w:k_walk|verb>walk</w:k_walk> with my little <w:k_book|noun>book</w:k_book>. I <w:k_smile|verb>smile</w:k_smile> at my <w:k_kind|adj>kind</w:k_kind> friend, and we <w:k_talk|verb>talk</w:k_talk> and drink cool <w:k_water|noun>water</w:k_water>.',
      ar: 'كل صباح أمشي ومعي كتابي الصغير. أبتسم لصديقي اللطيف، ونتكلم ونشرب ماءً بارداً.',
      promptEn: 'Write one tiny sentence using "walk" or "smile"!',
      promptAr: 'اكتب جملة صغيرة تستخدم walk أو smile!',
      keywords: ['walk', 'smile', 'talk', 'water', 'book', 'kind'],
      qEn: 'Who do we smile at in the story?',
      qAr: 'لمن نبتسم في القصة؟',
      options: ['A kind friend', 'A sleeping cat', 'A loud bus', 'A tall tree'],
      answer: 0
    },
    {
      id: 'kp2',
      titleEn: 'Time to Help & Play',
      titleAr: 'وقت المساعدة واللعب',
      tag: 'Story',
      text: 'After school I eat an <w:k_apple|noun>apple</w:k_apple>. First I <w:k_help|verb>help</w:k_help> at home, then I <w:k_play|verb>play</w:k_play> outside before I go to <w:k_sleep|verb>sleep</w:k_sleep>.',
      ar: 'بعد المدرسة آكل تفاحة. أولاً أساعد في البيت، ثم ألعب في الخارج قبل أن أذهب للنوم.',
      promptEn: 'Write one thing you do after school using "help" or "play"!',
      promptAr: 'اكتب شيئاً تفعله بعد المدرسة باستخدام help أو play!',
      keywords: ['help', 'play', 'apple', 'sleep'],
      qEn: 'What fruit do I eat after school?',
      qAr: 'ما الفاكهة التي آكلها بعد المدرسة؟',
      options: ['An apple', 'An orange', 'A banana', 'A pear'],
      answer: 0
    }
  ],
  kids10: [
    {
      id: 'tp1',
      titleEn: 'After-School Catch Up',
      titleAr: 'دردشة بعد المدرسة',
      tag: 'Dialogue',
      text: 'Maya: "Hey! Let’s <w:t_catchup|slang>catch up</w:t_catchup> — how was your science fair?" Leo: "<w:t_nocap|slang>No cap</w:t_nocap>, I felt super nervous at first, then I <w:t_nailed|slang>nailed it</w:t_nailed>!" Maya: "I <w:t_lowkey|slang>lowkey</w:t_lowkey> knew you would!"',
      ar: 'مايا: «هلا! خلينا نلحق أخبار بعض — كيف كان معرض العلوم؟» ليو: «بجد بدون مبالغة، كنت متوتراً جداً بالبداية، بعدين أبدعت فيها!» مايا: «صراحة كنت عارفة إنك هتبدع!»',
      promptEn: 'Reply like Maya or Leo using "no cap", "lowkey", or "nailed it"!',
      promptAr: 'رد بأسلوب مايا أو ليو مستخدماً no cap أو lowkey أو nailed it!',
      keywords: ['no cap', 'lowkey', 'nailed it', 'catch up'],
      qEn: 'How did Leo do at the science fair?',
      qAr: 'كيف كان أداء ليو في معرض العلوم؟',
      options: ['He did amazingly (nailed it)', 'He forgot everything', 'He stayed home', 'He felt angry'],
      answer: 0
    },
    {
      id: 'tp2',
      titleEn: 'Good Study Vibes',
      titleAr: 'أجواء مذاكرة رايقة',
      tag: 'Dialogue',
      text: 'Sam: "This playlist is so <w:t_chill|slang>chill</w:t_chill> — instant good <w:t_vibe|slang>vibe</w:t_vibe>." Noor: "For sure, and staying <w:t_curious|noun>curious</w:t_curious> makes hard chapters way more <w:t_relatable|noun>relatable</w:t_relatable> and keeps us <w:t_confident|noun>confident</w:t_confident>."',
      ar: 'سام: «قائمة التشغيل هذه هادئة جداً — أجواء رايقة فوراً.» نور: «أكيد، والفضول للمعرفة يجعل الفصول الصعبة أقرب لواقعنا ويبقينا واثقين بأنفسنا.»',
      promptEn: 'Write one sentence about your study mood using "vibe", "chill", or "confident"!',
      promptAr: 'اكتب جملة عن أجواء مذاكرتك باستخدام vibe أو chill أو confident!',
      keywords: ['vibe', 'chill', 'confident', 'curious', 'relatable'],
      qEn: 'What helps keep them confident?',
      qAr: 'ما الذي يساعدهم على البقاء واثقين؟',
      options: ['Staying curious & relatable topics', 'Skipping chapters', 'Loud noise', 'Rushing fast'],
      answer: 0
    }
  ]
};
