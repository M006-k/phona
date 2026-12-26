/* Phona · US/UK dialect differences, minimal pairs, IPA guide */
'use strict';

/* =========================
   PRONUNCIATION LAB DATA (College)
   ========================= */
const DIALECT_DIFFS = [
  {
    id: 'd1', word: 'water', titleEn: 'Flapped /t/ & Rhotic /r/', titleAr: 'حرف t المخفّف و r المنطوقة',
    usIpa: '/ˈwɑː.t̬ər/', usHint: 'Clear final /r/, soft d-like /t/',
    ukIpa: '/ˈwɔː.tə/', ukHint: 'Crisp /t/, no final /r/'
  },
  {
    id: 'd2', word: 'dance', titleEn: 'TRAP–BATH Vowel Split', titleAr: 'اختلاف حرف العلة (a)',
    usIpa: '/dæns/', usHint: 'Front flat /æ/ vowel',
    ukIpa: '/dɑːns/', ukHint: 'Deep open back /ɑː/'
  },
  {
    id: 'd3', word: 'laboratory', titleEn: 'Primary Stress Shift', titleAr: 'تغيّر موضع التشديد',
    usIpa: '/ˈlæb.rə.tɔːr.i/', usHint: 'Stress on 1st: LAB-ra-tory',
    ukIpa: '/ləˈbɒr.ə.tər.i/', ukHint: 'Stress on 2nd: la-BOR-a-tory'
  }
];

const MIN_PAIRS = [
  { id: 'mp1', a: 'sheep', aIpa: '/ʃiːp/', b: 'ship', bIpa: '/ʃɪp/', tipEn: 'Long tense /iː/ vs short relaxed /ɪ/.', tipAr: 'ياء طويلة مشدودة مقابل كسرة قصيرة مرخية.' },
  { id: 'mp2', a: 'think', aIpa: '/θɪŋk/', b: 'sink', bIpa: '/sɪŋk/', tipEn: 'Tongue tip between teeth /θ/ vs behind teeth /s/.', tipAr: 'طرف اللسان بين الأسنان /θ/ مقابل خلفها /s/.' },
  { id: 'mp3', a: 'park', aIpa: '/pɑːrk/', b: 'bark', bIpa: '/bɑːrk/', tipEn: 'Voiceless puff of air /p/ vs voiced vibration /b/.', tipAr: 'صوت /p/ المهموس بدفعة هواء مقابل /b/ المجهور.' },
  { id: 'mp4', a: 'vast', aIpa: '/væst/', b: 'fast', bIpa: '/fæst/', tipEn: 'Voiced /v/ vibrates the lip; voiceless /f/ is pure air.', tipAr: 'صوت /v/ يهزّ الشفة السفلية مقابل /f/ هوائي فقط.' }
];

/* =========================
   IPA GUIDE (College Pop-up)
   ========================= */
const IPA_GUIDE = [
  { sym: '/ʃ/', ex: 'schedule (UK), ship', ar: 'مثل حرف الشين (ش)' },
  { sym: '/θ/', ex: 'think, bath', ar: 'مثل حرف الثاء (ث)' },
  { sym: '/ə/', ex: 'about, cinema (schwa)', ar: 'حركة قصيرة هادئة جداً غير مشددة' },
  { sym: '/æ/', ex: 'dance (US), cat', ar: 'فتحة أمامية عريضة' },
  { sym: '/ɑː/ · /ɒ/', ex: 'dance (UK) · prognosis (UK)', ar: 'ألف خلفية طويلة · ضمة بريطانية قصيرة' },
  { sym: '/oʊ/ · /əʊ/', ex: 'phoneme (US · UK)', ar: 'واو مزدوجة أمريكية مقابل بريطانية وسطية' },
  { sym: '/ˈ/', ex: 'ˈphoneme (stress marker)', ar: 'توضع قبل المقطع المشدّد في النطق' }
];
