/* Phona · Word lists: College, Kids 3-10, Kids 10-16 */
'use strict';

/* =========================
   CURATED VOCABULARY DATA
   Every word has: ar, pos, usIpa, ukIpa, usSpeak, ukSpeak, exampleEn, exampleAr, tipEn, tipAr, quiz
   ========================= */
const COLLEGE_WORDS = [
  {
    id: 'schedule', word: 'schedule', ar: 'جدول زمني / خطة', pos: 'noun', tag: 'Linguistics',
    syllables: 'sched · ule',
    usIpa: '/ˈskedʒ.uːl/', ukIpa: '/ˈʃed.juːl/',
    tipEn: 'Classic US vs UK consonant shift: American starts with hard /sk/, while British starts with /ʃ/ ("sh").',
    tipAr: 'مثال شهير للاختلاف الصوتي: الأمريكي يبدأ بـ /sk/ والبريطاني يبدأ بـ /ʃ/ مثل حرف الشين.',
    exampleEn: 'The phonology seminar changed its schedule before midterms.',
    exampleAr: 'غيّرت حلقة علم الأصوات جدولها الزمني قبل امتحانات منتصف الفصل.',
    quiz: {
      qEn: 'Which opening sound distinguishes British "schedule"?',
      qAr: 'أي صوت افتتاحي يميّز النطق البريطاني لكلمة schedule؟',
      options: ['/ʃ/ (like "sh")', '/sk/ (like "school")', '/tʃ/ (like "chair")', '/s/ (like "sun")'],
      answer: 0
    }
  },
  {
    id: 'phoneme', word: 'phoneme', ar: 'صوت لغوي مميِّز (فونيم)', pos: 'noun', tag: 'Linguistics',
    syllables: 'pho · neme',
    usIpa: '/ˈfoʊ.niːm/', ukIpa: '/ˈfəʊ.niːm/',
    tipEn: 'Notice the first diphthong: American /oʊ/ rounds cleanly, British /əʊ/ starts more centrally. Stress syllable 1.',
    tipAr: 'لاحظ الصوت المزدوج الأول: في الأمريكية /oʊ/ مستدير وواضح، وفي البريطانية /əʊ/ يبدأ من وسط الفم.',
    exampleEn: 'Changing a single phoneme turns "pat" into "bat".',
    exampleAr: 'تغيير صوت لغوي واحد يحوّل كلمة pat إلى bat.',
    quiz: {
      qEn: 'What does "phoneme" mean in Arabic?',
      qAr: 'ما معنى phoneme باللغة العربية؟',
      options: ['صوت لغوي مميّز (فونيم)', 'علامة ترقيم', 'تشبيه بلاغي', 'قاعدة إملائية'],
      answer: 0
    }
  },
  {
    id: 'alliteration', word: 'alliteration', ar: 'جناس استهلالي', pos: 'noun', tag: 'Literature',
    syllables: 'al · lit · er · a · tion',
    usIpa: '/əˌlɪt.əˈreɪ.ʃən/', ukIpa: '/əˌlɪt.əˈreɪ.ʃən/',
    tipEn: 'Primary stress falls on "RAY" (4th syllable), with a lighter secondary beat on "LIT". In US English, the "t" softens slightly.',
    tipAr: 'التشديد الأساسي يقع على المقطع الرابع (-ray-) مع تشديد خفيف على الثاني (-lit-).',
    exampleEn: 'Poets use alliteration to give a verse natural rhythm.',
    exampleAr: 'يستخدم الشعراء الجناس الاستهلالي لمنح البيت إيقاعاً طبيعياً.',
    quiz: {
      qEn: 'Which syllable receives the strongest stress in "alliteration"?',
      qAr: 'أي مقطع يحصل على أقوى تشديد في كلمة alliteration؟',
      options: ['al', 'lit', 'ra (ray)', 'tion'],
      answer: 2
    }
  },
  {
    id: 'ambiguity', word: 'ambiguity', ar: 'غموض / تعدد المعاني', pos: 'noun', tag: 'Linguistics',
    syllables: 'am · bi · gu · i · ty',
    usIpa: '/ˌæm.bɪˈɡjuː.ə.ti/', ukIpa: '/ˌæm.bɪˈɡjuː.ə.ti/',
    tipEn: 'Stress rises sharply on "GU" (/ɡjuː/). Don’t drop the "y" glide before /uː/.',
    tipAr: 'يرتفع التشديد على المقطع الثالث (-gu-) ولا تحذف صوت /j/ قبل الضمة الطويلة.',
    exampleEn: 'Context helps readers resolve lexical ambiguity quickly.',
    exampleAr: 'يساعد السياق القارئ على حسم الغموض الدلالي بسرعة.',
    quiz: {
      qEn: 'Complete the idea: Context resolves lexical ____.',
      qAr: 'أكمل المعنى: السياق يحسم ____ الدلالي.',
      options: ['ambiguity', 'catalyst', 'schedule', 'prognosis'],
      answer: 0
    }
  },
  {
    id: 'syntax', word: 'syntax', ar: 'بناء الجملة / النحو', pos: 'noun', tag: 'Linguistics',
    syllables: 'syn · tax',
    usIpa: '/ˈsɪn.tæks/', ukIpa: '/ˈsɪn.tæks/',
    tipEn: 'Short crisp /ɪ/ in "syn", open front /æ/ in "tax". Keep both syllables evenly audible.',
    tipAr: 'كسرة قصيرة /ɪ/ في المقطع الأول وفتحة أمامية /æ/ في الثاني مع نطق المقطعين بوضوح.',
    exampleEn: 'English syntax normally follows a subject-verb-object order.',
    exampleAr: 'يتبع بناء الجملة الإنجليزية غالباً ترتيب: فاعل ثم فعل ثم مفعول.',
    quiz: {
      qEn: 'Which term studies how words order into sentences?',
      qAr: 'أي مصطلح يدرس ترتيب الكلمات داخل الجملة؟',
      options: ['syntax', 'metaphor', 'catalyst', 'ephemeral'],
      answer: 0
    }
  },
  {
    id: 'metaphor', word: 'metaphor', ar: 'استعارة (تشبيه ضمني)', pos: 'noun', tag: 'Literature',
    syllables: 'met · a · phor',
    usIpa: '/ˈmet.ə.fɔːr/', ukIpa: '/ˈmet.ə.fɔː/',
    tipEn: 'American pronounces the final /r/ clearly (rhotic); British drops it into a long /ɔː/ sound.',
    tipAr: 'في الأمريكية يُنطق حرف /r/ الأخير بوضوح، وفي البريطانية يُحذف مع إطالة صوت /ɔː/.',
    exampleEn: 'Saying "time is a thief" is a vivid metaphor.',
    exampleAr: 'قول «الوقت لصٌّ» يُعد استعارة معبّرة.',
    quiz: {
      qEn: 'How does the final sound differ in UK vs US "metaphor"?',
      qAr: 'كيف يختلف الصوت الأخير بين البريطانية والأمريكية في metaphor؟',
      options: ['UK drops final /r/', 'US drops /m/', 'UK adds /k/', 'No difference'],
      answer: 0
    }
  },
  {
    id: 'ephemeral', word: 'ephemeral', ar: 'زائل / عابر سريعاً', pos: 'adj', tag: 'Literature',
    syllables: 'e · phem · er · al',
    usIpa: '/ɪˈfem.ər.əl/', ukIpa: '/ɪˈfem.ər.əl/',
    tipEn: 'Pronounce "ph" as /f/, put the clear stress on "FEM", and relax the last two vowels into schwa /ə/.',
    tipAr: 'تُنطق ph كحرف /f/، والتشديد على (-fem-)، وتُخفّف الحركات الأخيرة إلى صوت schwa الهادئ.',
    exampleEn: 'Romantic poetry often reflects on ephemeral beauty.',
    exampleAr: 'غالباً ما يتأمل الشعر الرومانسي الجمال العابر الزائل.',
    quiz: {
      qEn: 'What is the closest Arabic meaning of "ephemeral"?',
      qAr: 'ما أقرب معنى عربي لكلمة ephemeral؟',
      options: ['زائل / عابر', 'دائم للأبد', 'ثقيل جداً', 'معقّد هندسياً'],
      answer: 0
    }
  },
  {
    id: 'paradigm', word: 'paradigm', ar: 'نموذج / إطار فكري', pos: 'noun', tag: 'Linguistics',
    syllables: 'par · a · digm',
    usIpa: '/ˈpær.ə.daɪm/', ukIpa: '/ˈpær.ə.daɪm/',
    tipEn: 'The letter "g" is completely silent! End cleanly on /daɪm/ just like the coin "dime".',
    tipAr: 'حرف g صامت تماماً! تنتهي الكلمة بصوت /daɪm/.',
    exampleEn: 'That research introduced a new paradigm in discourse analysis.',
    exampleAr: 'قدّم ذلك البحث نموذجاً جديداً في تحليل الخطاب.',
    quiz: {
      qEn: 'Which letter is silent in "paradigm"?',
      qAr: 'أي حرف صامت في كلمة paradigm؟',
      options: ['g', 'd', 'p', 'm'],
      answer: 0
    }
  },
  {
    id: 'catalyst', word: 'catalyst', ar: 'عامل محفِّز', pos: 'noun', tag: 'Science & Med',
    syllables: 'cat · a · lyst',
    usIpa: '/ˈkæt.əl.ɪst/', ukIpa: '/ˈkæt.əl.ɪst/',
    tipEn: 'Stress the first syllable "CAT". In US English the middle /t/ flaps softly toward a quick /d/.',
    tipAr: 'التشديد على المقطع الأول (cat)، وفي الأمريكية يخفّ حرف t قليلاً في الوسط.',
    exampleEn: 'A catalyst accelerates a chemical reaction without being consumed.',
    exampleAr: 'يسرّع العامل المحفّز التفاعل الكيميائي دون أن يُستهلك.',
    quiz: {
      qEn: 'Pick the sentence that correctly uses "catalyst":',
      qAr: 'اختر الجملة الصحيحة لاستخدام catalyst:',
      options: ['The catalyst sped up the lab reaction.', 'I wrote a catalyst on my desk.', 'She catalyst the book.', 'The weather is very catalyst.'],
      answer: 0
    }
  },
  {
    id: 'prognosis', word: 'prognosis', ar: 'توقّع مسار الحالة / المرض', pos: 'noun', tag: 'Science & Med',
    syllables: 'prog · no · sis',
    usIpa: '/prɑːɡˈnoʊ.sɪs/', ukIpa: '/prɒɡˈnəʊ.sɪs/',
    tipEn: 'Focus the stress on "NO". US opens syllable 1 to /ɑː/; UK keeps a rounder shorter /ɒ/.',
    tipAr: 'التشديد على المقطع الثاني (-no-). الأمريكية تفتح المقطع الأول /ɑː/ والبريطانية تجعله أكثر استدارة /ɒ/.',
    exampleEn: 'Early diagnosis significantly improves the patient’s prognosis.',
    exampleAr: 'يحسّن التشخيص المبكر توقّع مسار شفاء المريض بشكل كبير.',
    quiz: {
      qEn: 'What does "prognosis" refer to?',
      qAr: 'إلى ماذا تشير كلمة prognosis؟',
      options: ['توقّع مسار الحالة الصحية', 'نوع من الفنون', 'جدول امتحانات', 'صوت ساكن'],
      answer: 0
    }
  }
];

const KIDS_3_10_WORDS = [
  {
    id: 'k_walk', word: 'walk', ar: 'يمشي', pos: 'verb', tag: 'Verb',
    syllables: 'W · A · L · K', letters: ['w','a','l','k'],
    usIpa: 'WAWK', ukIpa: 'WAWK',
    grammarEn: 'Basic rule: I walk · He/She walks (add -s for one friend!). Notice the quiet letter "L".',
    grammarAr: 'قاعدة بسيطة: I walk (أنا أمشي) · She walks (هي تمشي). حرف L هنا صامت لا يُنطق!',
    exampleEn: 'I walk to school with my smiling sister.',
    exampleAr: 'أمشي إلى المدرسة مع أختي المبتسمة.',
    quiz: {
      qEn: 'Which letter is silent in "walk"?',
      qAr: 'أي حرف صامت لا يُنطق في كلمة walk؟',
      options: ['L', 'W', 'A', 'K'],
      answer: 0
    }
  },
  {
    id: 'k_talk', word: 'talk', ar: 'يتكلم', pos: 'verb', tag: 'Verb',
    syllables: 'T · A · L · K', letters: ['t','a','l','k'],
    usIpa: 'TAWK', ukIpa: 'TAWK',
    grammarEn: 'Action word (verb)! "We talk together." Just like "walk", the "L" takes a nap.',
    grammarAr: 'فعل حركة! «نحن نتكلم معاً». ومثل walk، حرف L نائم لا يُنطق!',
    exampleEn: 'We talk about our favorite animals at lunch.',
    exampleAr: 'نتكلم عن حيواناتنا المفضلة وقت الغداء.',
    quiz: {
      qEn: 'What type of word is "talk"?',
      qAr: 'ما نوع كلمة talk؟',
      options: ['Verb (فعل)', 'Noun (اسم)', 'Color (لون)', 'Number (رقم)'],
      answer: 0
    }
  },
  {
    id: 'k_smile', word: 'smile', ar: 'يبتسم / ابتسامة', pos: 'verb', tag: 'Verb',
    syllables: 'S · M · I · L · E', letters: ['s','m','i','l','e'],
    usIpa: 'SMY-ul', ukIpa: 'SMY-ul',
    grammarEn: 'Magic final "E" makes the letter "I" say its own name: /aɪ/!',
    grammarAr: 'حرف E السحري في الآخر يجعل حرف I ينطق اسمه واضحاً!',
    exampleEn: 'A warm smile makes the whole classroom happy.',
    exampleAr: 'الابتسامة الدافئة تُسعد الصف كله.',
    quiz: {
      qEn: 'What does "smile" mean in Arabic?',
      qAr: 'ما معنى smile بالعربية؟',
      options: ['يبتسم', 'ينام', 'يركض', 'يقرأ'],
      answer: 0
    }
  },
  {
    id: 'k_book', word: 'book', ar: 'كتاب', pos: 'noun', tag: 'Noun',
    syllables: 'B · O · O · K', letters: ['b','o','o','k'],
    usIpa: 'BUK', ukIpa: 'BUK',
    grammarEn: 'Naming word (noun)! One book, two books (add -s to make more than one).',
    grammarAr: 'اسم شيء! كتاب واحد (book)، كتابان أو كتب (books) بإضافة حرف s.',
    exampleEn: 'I read a funny animal book before bed.',
    exampleAr: 'أقرأ كتاب حيوانات مضحكاً قبل النوم.',
    quiz: {
      qEn: 'How do you say more than one "book"?',
      qAr: 'كيف تقول أكثر من كتاب واحد بالإنجليزية؟',
      options: ['books', 'bookes', 'boking', 'booky'],
      answer: 0
    }
  },
  {
    id: 'k_water', word: 'water', ar: 'ماء', pos: 'noun', tag: 'Noun',
    syllables: 'WA · TER', letters: ['w','a','t','e','r'],
    usIpa: 'WAW-der', ukIpa: 'WAW-tuh',
    grammarEn: 'Uncountable noun! Say "some water" or "a cup of water" (not "a water").',
    grammarAr: 'اسم لا يُعدّ! نقول some water (بعض الماء) أو a cup of water (كوب ماء).',
    exampleEn: 'Please drink cold water after playing outside.',
    exampleAr: 'من فضلك اشرب ماءً بارداً بعد اللعب في الخارج.',
    quiz: {
      qEn: 'How does British English end "water"?',
      qAr: 'كيف تنتهي كلمة water في النطق البريطاني؟',
      options: ['Soft -tuh (no hard r)', 'Hard -der', 'With -s', 'Silent t'],
      answer: 0
    }
  },
  {
    id: 'k_apple', word: 'apple', ar: 'تفاحة', pos: 'noun', tag: 'Noun',
    syllables: 'AP · PLE', letters: ['a','p','p','l','e'],
    usIpa: 'AP-ul', ukIpa: 'AP-ul',
    grammarEn: 'Starts with vowel "a", so we say "AN apple" — easy ear rule!',
    grammarAr: 'تبدأ بحرف متحرك (a) لذا نقول: an apple وليس a apple.',
    exampleEn: 'She packed a red apple in her lunchbox.',
    exampleAr: 'وضعت تفاحة حمراء في صندوق غدائها.',
    quiz: {
      qEn: 'Pick the correct article: I ate ____ apple.',
      qAr: 'اختر الأداة الصحيحة: أكلتُ ____ تفاحة.',
      options: ['an', 'a', 'the an', 'is'],
      answer: 0
    }
  },
  {
    id: 'k_kind', word: 'kind', ar: 'لطيف / طيب', pos: 'adj', tag: 'Adjective',
    syllables: 'K · I · N · D', letters: ['k','i','n','d'],
    usIpa: 'KYND', ukIpa: 'KYND',
    grammarEn: 'Describing word (adjective)! Tells us how a person acts: "a kind friend".',
    grammarAr: 'صفة تصف الأشخاص! نقول: a kind friend (صديق لطيف).',
    exampleEn: 'My kind friend shared her blue crayons with me.',
    exampleAr: 'شاركتني صديقتي اللطيفة ألوانها الزرقاء.',
    quiz: {
      qEn: 'What does "kind" describe?',
      qAr: 'ماذا تصف كلمة kind؟',
      options: ['A nice, caring person', 'A fast bicycle', 'Loud music', 'Cold snow'],
      answer: 0
    }
  },
  {
    id: 'k_play', word: 'play', ar: 'يلعب', pos: 'verb', tag: 'Verb',
    syllables: 'P · L · A · Y', letters: ['p','l','a','y'],
    usIpa: 'PLAY', ukIpa: 'PLAY',
    grammarEn: 'Action word (verb): "I play", "They played" (add -ed for yesterday!).',
    grammarAr: 'فعل حركة: I play (ألعب الآن)، و They played (لعبوا بالأمس بإضافة ed).',
    exampleEn: 'Let’s play catch in the sunny garden.',
    exampleAr: 'هيا نلعب رمي الكرة في الحديقة المشمسة.',
    quiz: {
      qEn: 'Yesterday, we ____ in the park.',
      qAr: 'أكمل للماضي: بالأمس، نحن ____ في الحديقة.',
      options: ['played', 'plays', 'playing', 'playful'],
      answer: 0
    }
  },
  {
    id: 'k_sleep', word: 'sleep', ar: 'ينام', pos: 'verb', tag: 'Verb',
    syllables: 'S · L · E · E · P', letters: ['s','l','e','e','p'],
    usIpa: 'SLEEP', ukIpa: 'SLEEP',
    grammarEn: 'Double "EE" makes one long happy sound: /iː/!',
    grammarAr: 'حرفا EE معاً يصنعان صوتاً طويلاً واضحاً يشبه الياء الممدودة!',
    exampleEn: 'Little bears sleep soundly under soft stars.',
    exampleAr: 'تنام الدببة الصغيرة بهدوء تحت النجوم الناعمة.',
    quiz: {
      qEn: 'What sound do double "ee" make in "sleep"?',
      qAr: 'ما الصوت الذي يصنعه حرفا ee في كلمة sleep؟',
      options: ['Long "ee" sound', 'Short "a" sound', 'Silent', 'Letter "o"'],
      answer: 0
    }
  },
  {
    id: 'k_help', word: 'help', ar: 'يساعد', pos: 'verb', tag: 'Verb',
    syllables: 'H · E · L · P', letters: ['h','e','l','p'],
    usIpa: 'HELP', ukIpa: 'HELP',
    grammarEn: 'Short crisp "E" sound in the middle. Polite phrase: "Can I help you?"',
    grammarAr: 'صوت e خفيف في المنتصف. عبارة مهذبة: Can I help you? (هل يمكنني مساعدتك؟)',
    exampleEn: 'I help my mom carry the groceries home.',
    exampleAr: 'أساعد أمي في حمل الأغراض إلى المنزل.',
    quiz: {
      qEn: 'What is the Arabic translation of "help"?',
      qAr: 'ما ترجمة كلمة help بالعربية؟',
      options: ['يساعد', 'يبكي', 'يرسم', 'يفتح'],
      answer: 0
    }
  }
];

const KIDS_10_16_WORDS = [
  {
    id: 't_nocap', word: 'no cap', ar: 'بجد / بدون مبالغة', pos: 'slang', tag: 'Slang',
    syllables: 'no · cap',
    usIpa: '/noʊ kæp/', ukIpa: '/nəʊ kæp/',
    clipPhrase: 'That test was tough, no cap!',
    clipLineEn: 'Speaker A: "Was the math quiz hard?" · B: "No cap, I studied all night!"',
    clipLineAr: 'أ: «هل كان اختبار الرياضيات صعباً؟» · ب: «بجد بدون مبالغة، ذاكرت طوال الليل!»',
    nativeTipEn: 'Used in casual teen chat to mean "for real / I’m not exaggerating". Formal equivalent: "honestly" or "seriously".',
    nativeTipAr: 'تُستخدم في المحادثة الشبابية بمعنى «بكل صدق / بلا مبالغة». المقابل الرسمي: honestly.',
    exampleEn: 'That was the best science project I’ve seen, no cap.',
    exampleAr: 'كان ذلك أفضل مشروع علوم رأيته، بجد بدون مبالغة.',
    quiz: {
      qEn: 'What does "no cap" mean in everyday teen English?',
      qAr: 'ماذا تعني عبارة no cap في الإنجليزية الشبابية اليومية؟',
      options: ['For real / no lie', 'No hat allowed', 'Too cold outside', 'Stop talking'],
      answer: 0
    }
  },
  {
    id: 't_lowkey', word: 'lowkey', ar: 'بشكل خفي / شوية صراحة', pos: 'slang', tag: 'Slang',
    syllables: 'low · key',
    usIpa: '/ˌloʊˈkiː/', ukIpa: '/ˌləʊˈkiː/',
    clipPhrase: 'I’m lowkey excited for Friday.',
    clipLineEn: 'Natives blend "low" + "key" smoothly with stress on "KEY".',
    clipLineAr: 'يدمج المتحدثون الكلمتين بسلاسة مع التشديد على الجزء الثاني.',
    nativeTipEn: 'Means "quietly, secretly, or kind of". Formal swap: "secretly" or "moderately".',
    nativeTipAr: 'تعني «نوعاً ما / بشكل خفي / بهدوء». المقابل الرسمي: subtly أو secretly.',
    exampleEn: 'I lowkey want to stay home and watch a movie.',
    exampleAr: 'بصراحة شوية نفسي أبقى في البيت وأشاهد فيلماً.',
    quiz: {
      qEn: 'Choose the closest meaning to "lowkey":',
      qAr: 'اختر أقرب معنى لكلمة lowkey:',
      options: ['Secretly / kind of', 'Very loudly', 'Angry', 'Confusing'],
      answer: 0
    }
  },
  {
    id: 't_vibe', word: 'vibe', ar: 'أجواء / إحساس عام', pos: 'slang', tag: 'Slang',
    syllables: 'vibe (1 beat)',
    usIpa: '/vaɪb/', ukIpa: '/vaɪb/',
    clipPhrase: 'This café has a chill vibe.',
    clipLineEn: 'Long /aɪ/ sound with soft ending /b/. Often used as noun or verb ("vibing").',
    clipLineAr: 'صوت /aɪ/ طويل ينتهي بحرف b هادئ. وتُستخدم أحياناً كفعل (vibing).',
    nativeTipEn: 'Short for "vibration" — refers to the mood or energy of a place, song, or group.',
    nativeTipAr: 'اختصار لكلمة vibration، وتعبر عن المزاج أو الأجواء العامة لمكان أو أغنية.',
    exampleEn: 'The study group had such a positive vibe today.',
    exampleAr: 'كانت أجواء مجموعة المذاكرة إيجابية جداً اليوم.',
    quiz: {
      qEn: 'What does "good vibes" describe?',
      qAr: 'ماذا تصف عبارة good vibes؟',
      options: ['Positive mood / atmosphere', 'Loud alarms', 'Hard homework', 'Bad signal'],
      answer: 0
    }
  },
  {
    id: 't_catchup', word: 'catch up', ar: 'نتواصل / نلحق أخبار بعض', pos: 'verb', tag: 'Daily',
    syllables: 'catch · up',
    usIpa: '/ˌkætʃ ˈʌp/', ukIpa: '/ˌkætʃ ˈʌp/',
    clipPhrase: 'Let’s catch up after school!',
    clipLineEn: 'Connected speech: natives link the /tʃ/ straight into "up" so it sounds like "ca-chup".',
    clipLineAr: 'النطق المتصل: تُربط نهاية catch مباشرة مع up فتُسمع ككلمة واحدة سريعة!',
    nativeTipEn: 'Can mean either talking to share news OR finishing missed homework.',
    nativeTipAr: 'تعني إما التحدث لمشاركة آخر الأخبار أو تعويض ما فات من دروس.',
    exampleEn: 'We haven’t talked since summer — let’s catch up soon.',
    exampleAr: 'لم نتحدث منذ الصيف — دعنا نتواصل قريباً.',
    quiz: {
      qEn: 'How do natives smoothly link "catch up"?',
      qAr: 'كيف يربط الناطقون الأصليون catch up بسرعة؟',
      options: ['ca-chup (linked)', 'cat-up (drop ch)', 'long pause between', 'silent u'],
      answer: 0
    }
  },
  {
    id: 't_nailed', word: 'nailed it', ar: 'أبدع فيها / أصابها تماماً', pos: 'slang', tag: 'Idiom',
    syllables: 'nailed · it',
    usIpa: '/ˈneɪld ɪt/', ukIpa: '/ˈneɪld ɪt/',
    clipPhrase: 'You totally nailed it!',
    clipLineEn: 'Link the /d/ directly into "it" → "nail-dit"!',
    clipLineAr: 'اربط صوت /d/ مباشرة مع it فتُسمع متصلة وسريعة: nail-dit!',
    nativeTipEn: 'Said when someone finishes a presentation, song, or exam brilliantly.',
    nativeTipAr: 'تُقال عند إنجاز عرض أو امتحان أو مهمة بإتقان شديد.',
    exampleEn: 'You practiced that speech all week and nailed it!',
    exampleAr: 'تدرّبت على الخطاب طوال الأسبوع وأبدعت فيه!',
    quiz: {
      qEn: 'When do you tell a friend "You nailed it!"?',
      qAr: 'متى تقول لصديقك You nailed it!؟',
      options: ['When they did amazingly well', 'When they dropped a plate', 'When they are sleepy', 'When they forgot a book'],
      answer: 0
    }
  },
  {
    id: 't_relatable', word: 'relatable', ar: 'قريب من الواقع / يشبهني', pos: 'adj', tag: 'Daily',
    syllables: 're · la · ta · ble',
    usIpa: '/rɪˈleɪ.tə.bəl/', ukIpa: '/rɪˈleɪ.tə.bəl/',
    clipPhrase: 'That meme is so relatable.',
    clipLineEn: 'Stress "LA" strongly! In US speech the "t" softens like a quick flap.',
    clipLineAr: 'شدّد على المقطع الثاني (-la-)، وفي الأمريكية يخفّ صوت t في الوسط.',
    nativeTipEn: 'Everyday teen favorite for stories, posts, or jokes that feel true to your own life.',
    nativeTipAr: 'كلمة شائعة بين الشباب لوصف موقف أو منشور يشبه تجربتهم الحقيقية.',
    exampleEn: 'Her comic about losing pencils is super relatable.',
    exampleAr: 'قصتها المصورة عن ضياع الأقلام قريبة جداً من واقعنا.',
    quiz: {
      qEn: 'What does "relatable" mean?',
      qAr: 'ما معنى relatable؟',
      options: ['Easy to connect with', 'Impossible to read', 'Super expensive', 'Very quiet'],
      answer: 0
    }
  },
  {
    id: 't_awkward', word: 'awkward', ar: 'مُحرِج / غير مريح', pos: 'adj', tag: 'Daily',
    syllables: 'awk · ward',
    usIpa: '/ˈɑːk.wərd/', ukIpa: '/ˈɔːk.wəd/',
    clipPhrase: 'Well... that was awkward!',
    clipLineEn: 'Notice the silent "w" inside the first syllable "awk". US keeps final /r/, UK drops it.',
    clipLineAr: 'لاحظ أن حرف w الأول جزء من صوت الضمة، والأمريكية تنطق r الأخيرة والبريطانية تحذفها.',
    nativeTipEn: 'Used for funny, slightly embarrassing moments like waving at someone waving behind you.',
    nativeTipAr: 'تُستخدم للمواقف المحرجة الخفيفة مثل التلويح لشخص كان يلوّح لغيرك.',
    exampleEn: 'There was an awkward silence when the bell rang early.',
    exampleAr: 'ساد صمت مُحرِج عندما رنّ الجرس مبكراً.',
    quiz: {
      qEn: 'Pick the Arabic meaning of "awkward":',
      qAr: 'اختر المعنى العربي لكلمة awkward:',
      options: ['مُحرِج', 'شجاع', 'مضحك جداً', 'سريع'],
      answer: 0
    }
  },
  {
    id: 't_chill', word: 'chill', ar: 'هادي / رايق', pos: 'slang', tag: 'Slang',
    syllables: 'chill (1 beat)',
    usIpa: '/tʃɪl/', ukIpa: '/tʃɪl/',
    clipPhrase: 'No rush, let’s just chill.',
    clipLineEn: 'Quick /tʃ/ sound ("ch") + dark relaxed /l/ at the end.',
    clipLineAr: 'تبدأ بصوت تش السريع وتنتهي بلام مفخّمة هادئة.',
    nativeTipEn: 'Describes relaxing ("chill out") OR describing a calm, easygoing person ("she’s really chill").',
    nativeTipAr: 'تعني الاسترخاء أو وصف شخص هادئ ولطيف الطبع.',
    exampleEn: 'Our new coach is super chill and patient.',
    exampleAr: 'مدرّبنا الجديد هادئ جداً وصبور.',
    quiz: {
      qEn: 'If a teacher is "chill", they are:',
      qAr: 'إذا كان المعلم chill فهذا يعني أنه:',
      options: ['Calm and easygoing', 'Always shouting', 'Late every day', 'Never smiling'],
      answer: 0
    }
  },
  {
    id: 't_curious', word: 'curious', ar: 'فضولي / محب للاستطلاع', pos: 'adj', tag: 'Daily',
    syllables: 'cu · ri · ous',
    usIpa: '/ˈkjʊr.i.əs/', ukIpa: '/ˈkjʊə.ri.əs/',
    clipPhrase: 'Stay curious, keep asking.',
    clipLineEn: 'British glides smoothly /ʊə/ before /r/; American pulls tighter into /ʊr/.',
    clipLineAr: 'البريطانية تنساب بصوت /ʊə/ والأمريكية تُحكم حرف r بوضوح.',
    nativeTipEn: 'A great upgrade word for essays AND chats when you want to learn how things work.',
    nativeTipAr: 'كلمة ممتازة لرفع مستوى تعبيرك عندما تريد معرفة كيف تعمل الأشياء.',
    exampleEn: 'Curious minds ask better questions in class.',
    exampleAr: 'العقول الفضولية تطرح أسئلة أعمق في الصف.',
    quiz: {
      qEn: 'What does a "curious" learner do?',
      qAr: 'ماذا يفعل المتعلم الـ curious؟',
      options: ['Asks questions to learn more', 'Avoids new ideas', 'Sleeps during class', 'Ignores books'],
      answer: 0
    }
  },
  {
    id: 't_confident', word: 'confident', ar: 'واثق من نفسه', pos: 'adj', tag: 'Daily',
    syllables: 'con · fi · dent',
    usIpa: '/ˈkɑːn.fə.dənt/', ukIpa: '/ˈkɒn.fɪ.dənt/',
    clipPhrase: 'Speak clearly and sound confident.',
    clipLineEn: 'Strong beat on "CON". Relax the last syllable so it doesn’t sound stiff.',
    clipLineAr: 'التشديد القوي على المقطع الأول (con-)، واجعل آخر الكلمة خفيفاً وطبيعياً.',
    nativeTipEn: 'American opens "con" to /kɑːn/; British rounds it slightly to /kɒn/.',
    nativeTipAr: 'الأمريكية تفتح المقطع الأول /kɑːn/ والبريطانية تستديره قليلاً /kɒn/.',
    exampleEn: 'Hearing both dialects makes her feel confident speaking aloud.',
    exampleAr: 'سماع اللهجتين يجعلها تشعر بالثقة أثناء التحدث بصوت عالٍ.',
    quiz: {
      qEn: 'Where is the stressed syllable in "confident"?',
      qAr: 'أين يقع التشديد في كلمة confident؟',
      options: ['CON (1st)', 'fi (2nd)', 'dent (3rd)', 'None'],
      answer: 0
    }
  }
];
