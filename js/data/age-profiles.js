/* Phona · Per-age text, chips and banners for Kids */
'use strict';

function getAgeProfile(age) {
  const n = Number(age) || 6;
  if (n <= 4) {
    return {
      icon: MASCOTS.bunny,
      stageEn: 'Early KG · First Sounds',
      stageAr: 'روضة مبكرة · الأصوات الأولى',
      descEn: 'Gentle, slow daily nouns and happy sounds with oversized letter cards and friendly bunny audio.',
      descAr: 'كلمات يومية بسيطة ونطق بطيء لطيف مع بطاقات حروف واضحة وأصوات ودودة.',
      chipsEn: ['Slow US/UK Audio', 'Daily Nouns', 'Big Letter Tiles'],
      chipsAr: ['نطق بطيء', 'أسماء يومية', 'حروف كبيرة'],
      bannerTitleEn: `Hi friend (Age ${n})! Let’s listen & smile.`,
      bannerTitleAr: `أهلاً يا صديقي (عمر ${n})! هيا نستمع ونبتسم.`,
      bannerSubEn: 'Tap a word to hear it slowly, then play with each sound!',
      bannerSubAr: 'اضغط على أي كلمة لسماعها ببطء واللعب بالأصوات!'
    };
  }
  if (n <= 6) {
    return {
      icon: MASCOTS.bunny,
      stageEn: 'KG / Grade 1 · Verbs & Letters',
      stageAr: 'تمهيدي / أول ابتدائي · أفعال وحروف',
      descEn: 'Daily action words (walk, talk, play) paired with vowel-highlighted spelling tiles and Letter Builder.',
      descAr: 'أفعال يومية بسيطة مع تمييز حروف العلة ولعبة بنّاء الحروف.',
      chipsEn: ['Verbs & Nouns', 'Spelling Tiles', 'Letter Builder'],
      chipsAr: ['أفعال وأسماء', 'مربعات التهجئة', 'بنّاء الحروف'],
      bannerTitleEn: `Ready to spell (Age ${n})?`,
      bannerTitleAr: `جاهز للتهجئة (عمر ${n})؟`,
      bannerSubEn: 'Sound out daily words in US & UK and spot quiet letters!',
      bannerSubAr: 'انطق الكلمات اليومية بالأمريكية والبريطانية واكتشف الحروف الصامتة!'
    };
  }
  if (n <= 9) {
    return {
      icon: MASCOTS.bear,
      stageEn: 'Primary · Basics & Grammar',
      stageAr: 'المرحلة الابتدائية · أساسيات وقواعد',
      descEn: 'Everyday words with verb/noun/adjective patterns, simple past & plural tips, and short illustrated stories.',
      descAr: 'كلمات يومية مع قواعد الاسم والفعل والصفة والجمع والماضي وقصص قصيرة.',
      chipsEn: ['Grammar Rules', 'Short Stories', 'Audio Quizzes'],
      chipsAr: ['قواعد بسيطة', 'قصص قصيرة', 'اختبارات نطق'],
      bannerTitleEn: `Hey explorer (Age ${n})!`,
      bannerTitleAr: `أهلاً أيها المستكشف (عمر ${n})!`,
      bannerSubEn: 'Build strong grammar basics with US & UK guides and fun stories.',
      bannerSubAr: 'ابنِ أساسك في القواعد مع النطق الأمريكي والبريطاني والقصص.'
    };
  }
  if (n === 10) {
    const slang = state.age10Track === '10-16';
    return {
      icon: slang ? MASCOTS.owl : MASCOTS.bear,
      stageEn: slang ? 'Age 10 · Everyday & Starter Slang' : 'Age 10 · Primary Mastery',
      stageAr: slang ? 'عمر 10 · يوميات وعامية مبكرة' : 'عمر 10 · إتقان الأساسيات',
      descEn: slang
        ? 'Stepping up into everyday native phrases, dialogues, and animated starter clips!'
        : 'Solidifying core daily grammar, stories, and spelling before moving into teen slang!',
      descAr: slang
        ? 'بداية الانتقال إلى العبارات اليومية الأصلية والحوارات والمقاطع المتحركة!'
        : 'تثبيت القواعد اليومية والقصص والتهجئة قبل الانتقال للعامية الشبابية!',
      chipsEn: slang ? ['Everyday Phrases', 'Animated Clips', 'Native Tips'] : ['Daily Grammar', 'Stories', 'Spelling Builder'],
      chipsAr: slang ? ['عبارات يومية', 'مقاطع متحركة', 'نطق أصلي'] : ['قواعد يومية', 'قصص', 'بنّاء الحروف'],
      bannerTitleEn: `Bridge year — Age 10!`,
      bannerTitleAr: `سنة التدرّج — عمر 10!`,
      bannerSubEn: 'Pick Basics or Everyday & Slang anytime below.',
      bannerSubAr: 'اختر الأساسيات أو اليوميات والعامية في أي وقت.'
    };
  }
  if (n <= 13) {
    return {
      icon: MASCOTS.owl,
      stageEn: 'Middle School · Everyday & Native Tips',
      stageAr: 'المرحلة الإعدادية · عبارات يومية ونطق أصلي',
      descEn: 'Level up daily vocabulary with connected speech ("catch up", "nailed it"), teen dialogues, and animated clips.',
      descAr: 'طوّر مفرداتك اليومية بالنطق المتصل والحوارات الشبابية والمقاطع المتحركة.',
      chipsEn: ['Connected Speech', 'Teen Dialogues', 'Native Clips'],
      chipsAr: ['النطق المتصل', 'حوارات شبابية', 'مقاطع ناطقة'],
      bannerTitleEn: `Nice vibe, Age ${n}!`,
      bannerTitleAr: `بداية رائعة، عمر ${n}!`,
      bannerSubEn: 'Learn how native speakers link words fast — plus animated clips.',
      bannerSubAr: 'تعلّم كيف يربط الناطقون الأصليون الكلمات بسرعة مع مقاطع متحركة.'
    };
  }
  return {
    icon: MASCOTS.owl,
    stageEn: 'Teen · Slang & Fluent Flow',
    stageAr: 'اليافعون · العامية والتدفق الطبيعي',
    descEn: 'Real everyday phrasing, clean slang ("no cap", "lowkey", "vibe"), US vs UK delivery tips, and clip previews.',
    descAr: 'تعبيرات يومية حقيقية وعامية نظيفة ومقارنة النطق الأمريكي والبريطاني ومقاطع متحركة.',
    chipsEn: ['Clean Slang', 'US vs UK Flow', 'Native Clips'],
    chipsAr: ['عامية يومية', 'انسيابية النطق', 'مقاطع متحركة'],
    bannerTitleEn: `Real English for Age ${n}.`,
    bannerTitleAr: `إنجليزية حقيقية لعمر ${n}.`,
    bannerSubEn: 'Hear how natives actually say it, practice replies, and ace every clip.',
    bannerSubAr: 'اسمع كما يقولها أهلها، واكتب ردودك، وتدرّب على المقاطع.'
  };
}
