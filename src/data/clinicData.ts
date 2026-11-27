import type { Locale } from '../i18n/translations';

export interface TreatmentDetail {
  slug: string;
  category: 'veneers' | 'implants' | 'invisalign' | 'whitening';
  image: string;
  beforeImg: string;
  afterImg: string;
  en: {
    tag: string;
    title: string;
    subtitle: string;
    duration: string;
    startingPrice: string;
    installments: string;
    overview: string;
    idealFor: string[];
    timeline: { step: string; title: string; desc: string }[];
    materials: { name: string; origin: string; desc: string }[];
    faqs: { q: string; a: string }[];
  };
  ar: {
    tag: string;
    title: string;
    subtitle: string;
    duration: string;
    startingPrice: string;
    installments: string;
    overview: string;
    idealFor: string[];
    timeline: { step: string; title: string; desc: string }[];
    materials: { name: string; origin: string; desc: string }[];
    faqs: { q: string; a: string }[];
  };
}

export const treatmentsData: TreatmentDetail[] = [
  {
    slug: 'porcelain-veneers',
    category: 'veneers',
    image: '/images/bento/Porcelain_veneer_diagram_29b3d0b8.jpg',
    beforeImg: '/images/before&after/Modify_woman_teeth_for_veneers_82b2142e.jpg',
    afterImg: '/images/before&after/Woman_smiling_with_porcelain_ven…_ddc2bb56.jpg',
    en: {
      tag: 'Most Requested',
      title: 'Porcelain Veneers',
      subtitle: 'Ultra-thin 0.2mm Swiss E-max veneers engineered for natural enamel translucency.',
      duration: '2 Visits • 5 Days',
      startingPrice: 'From AED 2,400 / tooth',
      installments: '0% Monthly Plans via Tabby & Tamara',
      overview:
        'Our signature Digital Smile Design (DSD) veneer protocol preserves over 90% of your natural tooth structure while correcting shade, symmetry, and micro-wear.',
      idealFor: [
        'Deep discoloration resistant to whitening',
        'Worn, chipped, or uneven incisal edges',
        'Minor gaps or mild crowding without braces',
        'Patients seeking a natural, non-opaque smile',
      ],
      timeline: [
        { step: 'Day 01', title: 'iTero® 5D Scan & 3D Smile Preview', desc: 'Digital facial mapping and a physical mock-up so you test-drive your new smile before any prep.' },
        { step: 'Day 02', title: 'Minimal-Prep & Master Ceramist Layering', desc: 'Microscopic enamel preservation under painless computerized anesthesia while our Swiss ceramist hand-layers your veneers.' },
        { step: 'Day 05', title: 'Final Bonding & Bite Calibration', desc: 'Precision adhesive bonding, final polish, and 10-year clinical warranty registration.' },
      ],
      materials: [
        { name: 'IPS e.max® Ceramic', origin: 'Ivoclar • Liechtenstein', desc: 'Biocompatible lithium disilicate with lifelike light refraction.' },
        { name: 'iTero® 5D Optical', origin: 'Digital Diagnostics', desc: 'Zero messy putty impressions with 20-micron scan accuracy.' },
      ],
      faqs: [
        { q: 'Will my teeth be shaved down?', a: 'No aggressive grinding. Our minimal-prep protocol averages 0.2mm–0.3mm, keeping your enamel intact and sensitivity-free.' },
        { q: 'How long do Swiss E-max veneers last?', a: 'With routine hygiene visits, E-max veneers typically last 15+ years and are covered by our 10-year clinical warranty.' },
      ],
    },
    ar: {
      tag: 'الأكثر طلباً',
      title: 'عدسات البورسلين',
      subtitle: 'عدسات إيماكس سويسرية فائقة الرقة بسماكة 0.2 مم تحاكي شفافية المينا الطبيعي.',
      duration: 'زيارتان • 5 أيام',
      startingPrice: 'تبدأ من 2,400 درهم / للسن',
      installments: 'تقسيط شهري 0% عبر Tabby و Tamara',
      overview:
        'يحافظ بروتوكول تصميم الابتسامة الرقمي لدينا على أكثر من 90% من بنية السن الطبيعية مع معالجة اللون والتناسق والتآكل الدقيق.',
      idealFor: [
        'التصبغات العميقة التي لا تستجيب للتبييض',
        'تآكل الحواف أو التشققات البسيطة',
        'الفراغات الطفيفة دون الحاجة لتقويم',
        'الباحثون عن ابتسامة طبيعية غير مصطنعة',
      ],
      timeline: [
        { step: 'اليوم 01', title: 'مسح iTero® 5D ومعاينة الابتسامة', desc: 'تصوير رقمي للوجه وتجربة نموذج أولي لابتسامتك الجديدة قبل أي إجراء.' },
        { step: 'اليوم 02', title: 'تحضير مجهري وتصنيع يدوي', desc: 'حفظ المينا تحت تخدير رقمي بدون ألم بينما يقوم خبير السيراميك بتشكيل العدسات يدوياً.' },
        { step: 'اليوم 05', title: 'التثبيت النهائي ومعايرة الإطباق', desc: 'تثبيت دقيق للعدسات وتسجيل شهادة الضمان السريري لمدة 10 سنوات.' },
      ],
      materials: [
        { name: 'سيراميك IPS e.max®', origin: 'سويسرا / ليختنشتاين', desc: 'متوافق حيوياً ويعكس الضوء تماماً كالأسنان الطبيعية.' },
        { name: 'ماسح iTero® 5D', origin: 'تشخيص رقمي', desc: 'بدون طبعات تقليدية مزعجة وبدقة 20 ميكرون.' },
      ],
      faqs: [
        { q: 'هل يتم برد الأسنان بشكل جائر؟', a: 'لا، نعتمد البرد المجهري بمعدل 0.2 إلى 0.3 مم فقط للحفاظ على حيوية السن ومنع الحساسية.' },
        { q: 'كم تدوم عدسات إيماكس السويسرية؟', a: 'تدوم أكثر من 15 عاماً مع العناية الدورية، وتشمل ضماننا السريري لمدة 10 سنوات.' },
      ],
    },
  },
  {
    slug: '3d-guided-implants',
    category: 'implants',
    image: '/images/bento/Dental_implant_3D_illustration_6e5d6562.jpg',
    beforeImg: '/images/before&after/Man_showing_missing_tooth_410cb2c3.jpg',
    afterImg: '/images/before&after/Man_smiling_with_dental_restoration_68f0655c.jpg',
    en: {
      tag: 'Swiss Precision',
      title: '3D-Guided Implants',
      subtitle: 'Keyhole Straumann® implants planned via 3D CBCT for rapid healing and lifelong stability.',
      duration: '48h Provisional',
      startingPrice: 'From AED 6,500 / implant',
      installments: '0% Monthly Plans via Tabby & Tamara',
      overview:
        'Using 3D Cone-Beam CT imaging and custom surgical guides, we place Swiss titanium-zirconium implants through a tiny keyhole opening—eliminating stitches and minimizing swelling.',
      idealFor: [
        'Single or multiple missing teeth',
        'Failing older dental bridges',
        'Patients seeking fixed teeth in 48 hours',
        'Anxious patients wanting minimally invasive care',
      ],
      timeline: [
        { step: 'Visit 01', title: '3D CBCT Bone Mapping', desc: 'Sub-millimeter bone density scan and digital surgical guide fabrication.' },
        { step: 'Visit 02', title: 'Keyhole Guided Placement', desc: '25-minute painless implant placement with immediate fixed aesthetic provisional.' },
        { step: 'Final', title: 'Custom Zirconia Crown', desc: 'Precision-milled Swiss ceramic crown matched seamlessly to adjacent teeth.' },
      ],
      materials: [
        { name: 'Straumann® BLX / Roxolid', origin: 'Basel • Switzerland', desc: 'Gold-standard Swiss titanium-zirconium alloy for rapid osseointegration.' },
        { name: '3D Surgical Guide', origin: 'German CAD/CAM', desc: '0.1mm placement accuracy with zero guesswork.' },
      ],
      faqs: [
        { q: 'Is 3D-guided implant surgery painful?', a: 'No. Because there are no large incisions or sutures, most patients return to work the very next morning.' },
        { q: 'What warranty is included?', a: 'Straumann® implants carry a lifetime international manufacturer warranty.' },
      ],
    },
    ar: {
      tag: 'دقة سويسرية',
      title: 'زراعة الأسنان الموجهة',
      subtitle: 'زراعات Straumann® السويسرية بتوجيه رقمي ثلاثي الأبعاد لالتئام أسرع وثبات مدى الحياة.',
      duration: 'تركيب خلال 48 ساعة',
      startingPrice: 'تبدأ من 6,500 درهم / للزرعة',
      installments: 'تقسيط شهري 0% عبر Tabby و Tamara',
      overview:
        'باستخدام الأشعة المقطعية ثلاثية الأبعاد والدليل الجراحي المخصص، نضع الزرعة عبر فتحة مجهرية دون شقوق جراحية كبرى أو غرز.',
      idealFor: [
        'فقدان سن واحد أو عدة أسنان',
        'استبدال الجسور القديمة المتآكلة',
        'الحصول على أسنان ثابتة خلال 48 ساعة',
        'من يبحثون عن إجراء مريح بدون ألم',
      ],
      timeline: [
        { step: 'الزيارة 01', title: 'تخطيط العظم ثلاثي الأبعاد', desc: 'فحص كثافة العظم بدقة ميكرونية وتصنيع الدليل الجراحي الرقمي.' },
        { step: 'الزيارة 02', title: 'الزراعة الموجهة بدون جراحة', desc: 'إجراء خلال 25 دقيقة بدون ألم مع تركيب تاج تجميلي مؤقت فوري.' },
        { step: 'النهائي', title: 'تاج الزيركونيا الدائم', desc: 'تصميم تاج خزفي مطابق تماماً للون وشكل أسنانك الطبيعية.' },
      ],
      materials: [
        { name: 'زراعات Straumann®', origin: 'بازل • سويسرا', desc: 'المعيار السويسري العالمي لسرعة الالتئام مع العظم.' },
        { name: 'الدليل الجراحي 3D', origin: 'تقنية ألمانية', desc: 'دقة وضع تصل إلى 0.1 مم.' },
      ],
      faqs: [
        { q: 'هل جراحة الزراعة الموجهة مؤلمة؟', a: 'أبداً، لأنها تتم دون شقوق جراحية أو خياطة، ويعود معظم المرضى لنشاطهم في اليوم التالي.' },
        { q: 'ما هي مدة الضمان؟', a: 'تأتي زراعات Straumann® بضمان دولي مدى الحياة من الشركة المصنعة.' },
      ],
    },
  },
  {
    slug: 'invisalign-diamond',
    category: 'invisalign',
    image: '/images/bento/Dental_aligner_graphic_on_white_813c62e4.jpg',
    beforeImg: "/images/before&after/Modifying_woman's_teeth_for_alig…_00f70743.jpg",
    afterImg: '/images/before&after/Woman_smiling_after_orthodontic_…_46167694.jpg',
    en: {
      tag: 'Clear Orthodontics',
      title: 'Invisalign® Diamond',
      subtitle: 'Discreet clear aligners mapped with iTero® 5D—zero messy molds, predictable alignment.',
      duration: '4–9 Months',
      startingPrice: 'From AED 12,500',
      installments: '0% Monthly Plans via Tabby & Tamara',
      overview:
        'As an Invisalign® Diamond provider, Dr. Elena Vance designs custom SmartTrack® aligner sequences that straighten teeth discreetly while accommodating international travel.',
      idealFor: [
        'Crowded or rotated anterior teeth',
        'Spacing, overbite, or crossbite correction',
        'Executives & travelers wanting invisible care',
        'Aligning teeth naturally without veneers',
      ],
      timeline: [
        { step: 'Day 01', title: 'iTero® Outcome Simulator', desc: 'Preview your post-treatment smile in 3 minutes during your first visit.' },
        { step: 'Week 02', title: 'Custom SmartTrack® Trays', desc: 'Receive your sequence of BPA-free clear aligners with remote check-in support.' },
        { step: 'Month 6', title: 'Retention & Laser Polish', desc: 'Complimentary retainers and enamel brightening to lock in your result.' },
      ],
      materials: [
        { name: 'SmartTrack® Polymer', origin: 'Align Technology • USA', desc: 'Gentle, predictable force engineered for 50% faster movement.' },
        { name: 'iTero® 5D Scanner', origin: 'Digital Orthodontic Suite', desc: 'Real-time progress tracking at every milestone.' },
      ],
      faqs: [
        { q: 'Do I need to visit every month?', a: 'No. We provide multiple aligner sets for GCC & international travelers with quick virtual check-ins.' },
        { q: 'Are aligners truly invisible?', a: 'Yes, SmartTrack® trays are ultra-clear and removable for dining and business meetings.' },
      ],
    },
    ar: {
      tag: 'تقويم شفاف',
      title: 'تقويم إنفزلاين الماسي',
      subtitle: 'قوالب شفافة مصممة بماسح iTero® 5D بدون طبعات تقليدية وبنتائج مضمونة.',
      duration: '4 – 9 أشهر',
      startingPrice: 'يبدأ من 12,500 درهم',
      installments: 'تقسيط شهري 0% عبر Tabby و Tamara',
      overview:
        'بصفتنا عيادة من الفئة الماسية لإنفزلاين، نصمم تسلسل قوالب SmartTrack® بدقة متناهية تناسب جدول أعمالك وسفرك.',
      idealFor: [
        'ازدحام أو التفاف الأسنان الأمامية',
        'تصحيح الفراغات والعضة العميقة',
        'رجال الأعمال والمسافرون الباحثون عن حل غير مرئي',
        'تعديل الابتسامة طبيعياً بدون عدسات',
      ],
      timeline: [
        { step: 'اليوم 01', title: 'محاكاة النتيجة عبر iTero®', desc: 'شاهد شكل أسنانك النهائي خلال 3 دقائق في أول زيارة.' },
        { step: 'الأسبوع 02', title: 'استلام القوالب الشفافة', desc: 'بدء خطة القوالب المريحة مع إمكانية المتابعة عن بُعد.' },
        { step: 'الشهر 06', title: 'التثبيت وتلميع الابتسامة', desc: 'مثبتات شفافة مجانية مع جلسة تفتيح لإبراز النتيجة.' },
      ],
      materials: [
        { name: 'مادة SmartTrack®', origin: 'الولايات المتحدة', desc: 'تحريك لطيف ودقيق للأسنان بسرعة أعلى بنسبة 50%.' },
        { name: 'ماسح iTero® 5D', origin: 'تخطيط رقمي', desc: 'متابعة دقيقة لتطور حركة كل سن.' },
      ],
      faqs: [
        { q: 'هل يلزم الحضور للعيادة كل شهر؟', a: 'لا، نوفر عدة قوالب للمسافرين مع متابعة رقمية مرنة عبر الواتساب.' },
        { q: 'هل القوالب غير مرئية فعلاً؟', a: 'نعم، شفافة تماماً ويمكن إزالتها بسهولة أثناء الأكل والاجتماعات.' },
      ],
    },
  },
  {
    slug: 'laser-whitening',
    category: 'whitening',
    image: '/images/bento/Laser_illuminating_tooth_form_30d0902c.jpg',
    beforeImg: '/images/before&after/Modifying_tooth_color_for_whitening_adc16060.jpg',
    afterImg: '/images/before&after/Woman_smiling_with_whitened_teeth_a044e83a.jpg',
    en: {
      tag: 'Single Visit',
      title: 'Laser Whitening',
      subtitle: 'Cold-light brightening and gentle gum contouring—up to 8 shades whiter in one visit.',
      duration: '45 Minutes',
      startingPrice: 'From AED 1,450',
      installments: '0% Split via Tabby & Tamara',
      overview:
        'Our cold-light LED & laser whitening protocol pairs Swiss Airflow® biofilm cleaning with desensitizing hydroxyapatite serum—delivering instant brightness with zero post-visit zingers.',
      idealFor: [
        'Coffee, tea, or lifestyle staining',
        'Pre-wedding or executive event prep',
        'Patients with sensitive teeth',
        'Uneven gum lines needing gentle sculpting',
      ],
      timeline: [
        { step: '15 Min', title: 'Swiss Airflow® Spa Clean', desc: 'Warm-water erythritol mist gently lifts surface stains without scraping.' },
        { step: '25 Min', title: 'Cold-Light Laser Activation', desc: 'Enamel-safe whitening gel activated with zero-heat cold light.' },
        { step: '05 Min', title: 'Nano-Hydroxyapatite Seal', desc: 'Mineral shield applied to lock in brightness and prevent sensitivity.' },
      ],
      materials: [
        { name: 'Swiss Airflow®', origin: 'EMS • Switzerland', desc: 'Pain-free warm biofilm therapy safe for veneers and natural enamel.' },
        { name: 'Cold-Light LED', origin: 'Clinical Grade', desc: 'Zero thermal stress on the tooth nerve.' },
      ],
      faqs: [
        { q: 'Will my teeth feel sensitive afterward?', a: 'Our nano-hydroxyapatite mineral seal virtually eliminates post-whitening sensitivity.' },
        { q: 'How many shades brighter can I expect?', a: 'Most patients achieve 5 to 8 shades of natural brightening in a single 45-minute appointment.' },
      ],
    },
    ar: {
      tag: 'زيارة واحدة',
      title: 'تبييض الليزر',
      subtitle: 'تفتيح بالضوء البارد وتحديد لطيف للثة حتى 8 درجات في جلسة واحدة هادئة.',
      duration: '45 دقيقة',
      startingPrice: 'يبدأ من 1,450 درهم',
      installments: 'تقسيط 0% عبر Tabby و Tamara',
      overview:
        'نجمع بين تنظيف Airflow® السويسري الدافئ وتقنية الضوء البارد مع سيروم الهيدروكسي أباتيت المرمم لتفتيح فوري بدون أي تحسس.',
      idealFor: [
        'تصبغات القهوة والشاي اليومية',
        'التجهيز للمناسبات والاجتماعات المهمة',
        'أصحاب الأسنان الحساسة',
        'تحسين تناسق خط اللثة بالليزر',
      ],
      timeline: [
        { step: '15 دقيقة', title: 'تنظيف Airflow® السويسري', desc: 'رذاذ ماء دافئ يزيل التصبغات بلطف دون خدش المينا.' },
        { step: '25 دقيقة', title: 'التبييض بالضوء البارد', desc: 'تنشيط جل آمن تماماً دون أي حرارة على عصب السن.' },
        { step: '5 دقائق', title: 'حماية بالمعادن المرممة', desc: 'تثبيت اللون ومنع أي تحسس بعد الجلسة.' },
      ],
      materials: [
        { name: 'تقنية Airflow®', origin: 'EMS • سويسرا', desc: 'تنظيف لطيف آمن على الأسنان الطبيعية والعدسات.' },
        { name: 'ليزر الضوء البارد', origin: 'معيار سريري', desc: 'نتيجة فورية دون إجهاد حراري.' },
      ],
      faqs: [
        { q: 'هل سأشعر بحساسية بعد الجلسة؟', a: 'نستخدم طبقة معادن مرممة في نهاية الجلسة تمنع التحسس تماماً.' },
        { q: 'كم درجة يتفتح لون الأسنان؟', a: 'يحصل معظم المرضى على تفتيح طبيعي من 5 إلى 8 درجات في جلسة واحدة.' },
      ],
    },
  },
];

export interface JournalPost {
  slug: string;
  image: string;
  readTime: { en: string; ar: string };
  category: { en: string; ar: string };
  en: { title: string; excerpt: string; content: string[] };
  ar: { title: string; excerpt: string; content: string[] };
}

export const journalPosts: JournalPost[] = [
  {
    slug: 'emax-veneers-vs-lumineers-dubai',
    image: '/images/Porcelain_veneers_on_marble_tray_46dc3553.jpg',
    readTime: { en: '4 min read', ar: '4 دقائق قراءة' },
    category: { en: 'Cosmetic Dentistry', ar: 'تجميل الأسنان' },
    en: {
      title: 'Swiss E-max Veneers vs. No-Prep Lumineers: Which Looks More Natural?',
      excerpt: 'Understanding enamel thickness, light translucency, and why facial-driven 3D planning matters more than brand buzzwords.',
      content: [
        'Patients in Dubai often ask whether ultra-thin E-max veneers or no-prep Lumineers create a more natural Hollywood smile. The honest clinical answer depends on your existing tooth volume and enamel shade.',
        'Hand-layered Swiss IPS e.max® allows our master ceramist to build lifelike incisal translucency at just 0.2mm–0.3mm—meaning light passes through the edge of the tooth rather than bouncing off like flat white paint.',
        'At Noor Dental Studio, we never guess: you test-drive your 3D Digital Smile Preview on day one before a single millimeter of enamel is touched.',
      ],
    },
    ar: {
      title: 'الفرق بين عدسات E-max السويسرية واللومينيرز: أيهما يبدو أكثر طبيعية؟',
      excerpt: 'دليلك لفهم سماكة العدسات وشفافية الضوء وأهمية التصميم ثلاثي الأبعاد قبل اتخاذ القرار.',
      content: [
        'يتساءل كثير من المراجعين في دبي عن الفرق بين عدسات إيماكس السويسرية واللومينيرز. الإجابة الطبية تعتمد على حجم أسنانك الحالي ولون المينا الأساسي.',
        'يسمح سيراميك IPS e.max® السويسري المصنوع يدوياً بتحقيق شفافية طبيعية في الحواف بسماكة لا تتجاوز 0.2 إلى 0.3 مم، بحيث يمر الضوء بشكل طبيعي دون مظهر طباشيري مصطنع.',
        'في عيادة نور، نتيح لك معاينة وتجربة ابتسامتك ثلاثياً في اليوم الأول قبل لمس أي سن.',
      ],
    },
  },
  {
    slug: '3d-guided-dental-implants-cost-dubai',
    image: '/images/Medical_monitor_displaying_denta…_8b0dba32.jpg',
    readTime: { en: '5 min read', ar: '5 دقائق قراءة' },
    category: { en: 'Implantology', ar: 'زراعة الأسنان' },
    en: {
      title: '3D-Guided Dental Implants in Dubai: Healing Timeline & Transparent Pricing',
      excerpt: 'How keyhole computer-guided Straumann® surgery reduces recovery time and allows fixed provisional teeth in 48 hours.',
      content: [
        'Traditional dental implants required open gum incisions, sutures, and weeks of cautious recovery. Modern 3D-guided implantology replaces guesswork with sub-millimeter CBCT surgical guides.',
        'Using Swiss Straumann® Roxolid® implants, Dr. Karim Haddad places the implant through a tiny keyhole opening in under 25 minutes—with virtually zero post-visit swelling.',
        'For qualified cases, we deliver a fixed aesthetic provisional crown or bridge within 48 hours so you never leave our Jumeirah 1 studio with a gap.',
      ],
    },
    ar: {
      title: 'زراعة الأسنان الموجهة ثلاثية الأبعاد في دبي: مدة التعافي والأسعار بشفافية',
      excerpt: 'كيف تتيح تقنية Straumann® الموجهة بالكمبيوتر الحصول على أسنان ثابتة خلال 48 ساعة دون جراحة تقليدية.',
      content: [
        'كانت الزراعة التقليدية تتطلب شقوقاً جراحية وغرزاً وأسابيع من التعافي، أما الزراعة الموجهة ثلاثية الأبعاد فتعتمد على دليل جراحي رقمي بدقة ميكرونية.',
        'باستخدام زراعات Straumann® السويسرية، يتم وضع الزرعة في أقل من 25 دقيقة عبر فتحة مجهرية دون تورم يُذكر.',
        'في الحالات المؤهلة، نوفر تركيباً تجميلياً ثابتاً خلال 48 ساعة فقط.',
      ],
    },
  },
  {
    slug: 'dubai-5-day-dental-tourism-guide',
    image: '/images/Espresso_cup_on_marble_table_18270d8a.jpg',
    readTime: { en: '3 min read', ar: '3 دقائق قراءة' },
    category: { en: 'VIP Concierge', ar: 'السياحة العلاجية' },
    en: {
      title: 'Flying to Dubai for Your Smile: The Complete 5-Day Concierge Itinerary',
      excerpt: 'How patients from Riyadh, Doha, Kuwait, and London complete full smile transformations in one seamless Dubai trip.',
      content: [
        'Over 40% of our veneer and implant patients fly into Dubai specifically for treatment. With digital pre-planning over WhatsApp, your itinerary is locked before you board your flight.',
        'Day 1 covers your 3D iTero® scan and physical smile preview. Days 2–4 are free for you to enjoy Dubai while our Swiss master ceramist crafts your restorations.',
        'On Day 5, we complete final bonding, bite calibration, and photography—leaving you ready to fly home with your 10-year warranty.',
      ],
    },
    ar: {
      title: 'رحلة 5 أيام إلى دبي لتجميل ابتسامتك: الدليل الكامل للمسافرين من الخليج',
      excerpt: 'كيف ينجز المراجعون من الرياض والدوحة والكويت ولندن تصميم ابتسامتهم بالكامل خلال زيارة واحدة مريحة.',
      content: [
        'أكثر من 40% من مراجعي العدسات والزراعة لدينا يأتون من خارج الإمارات. عبر التخطيط المسبق على واتساب، نرتب جدولك قبل وصولك.',
        'في اليوم الأول نجري المسح الرقمي وتجربة الابتسامة، ومن اليوم الثاني إلى الرابع تستمتع بإقامتك في دبي ريثما يجهز المختبر السويسري عدساتك.',
        'في اليوم الخامس نتمم التثبيت النهائي مع شهادة الضمان لمدة 10 سنوات.',
      ],
    },
  },
];

export function localizedHref(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'ar') {
    return clean === '/' ? '/ar' : `/ar${clean}`;
  }
  return clean;
}

export interface DoctorLocaleContent {
  name: string;
  badge: string;
  shortSpecialty: string;
  credentials: string;
  experience: string;
  casesCount: string;
  quote: string;
  bio: string[];
  philosophy: string;
  education: { degree: string; institution: string; year: string }[];
  clinicalFocus: string[];
  languages: string[];
  ctaLabel: string;
  whatsappText: string;
}

export interface DoctorProfile {
  slug: string;
  image: string;
  dhaLicense: string;
  relatedTreatmentSlugs: string[];
  en: DoctorLocaleContent;
  ar: DoctorLocaleContent;
}

export const doctorsData: DoctorProfile[] = [
  {
    slug: 'dr-noor-al-mansoor',
    image: '/images/doctor/Dentist_posing_for_studio_portrait_8553afb4.webp',
    dhaLicense: 'DHA-P-0048291',
    relatedTreatmentSlugs: ['porcelain-veneers', 'laser-whitening'],
    en: {
      name: 'Dr. Noor Al-Mansoor',
      badge: 'FOUNDER • VENEER ARCHITECT',
      shortSpecialty: 'Cosmetic Veneers',
      credentials: 'DDS, King’s College London • 14+ Yrs',
      experience: '14+ Years',
      casesCount: '2,400+ Smiles',
      quote: '“Every smile should look untouched — never manufactured.”',
      bio: [
        'Dr. Noor Al-Mansoor founded Noor Dental Studio in Jumeirah 1 with a single conviction: luxury cosmetic dentistry should respect natural enamel biology and facial harmony rather than forcing a uniform “opaque white” template.',
        'Trained at King’s College London and mentored by Swiss master ceramists in Zurich, she personally designs every porcelain veneer case using 3D facial-driven digital smile simulation—allowing patients to test-drive their future smile in real life before any tooth preparation.',
      ],
      philosophy:
        'Enamel-preserving, minimally invasive aesthetics calibrated to lip dynamics, skin undertone, and natural light translucency.',
      education: [
        { degree: 'Doctor of Dental Surgery (DDS)', institution: 'King’s College London, UK', year: '2011' },
        { degree: 'Postgraduate Diploma in Aesthetic Dentistry', institution: 'Zurich Dental Academy, Switzerland', year: '2014' },
        { degree: 'Fellowship in Digital Smile Design (DSD)', institution: 'Madrid & São Paulo Mastership', year: '2018' },
      ],
      clinicalFocus: [
        'Ultra-Thin Swiss E-max® Veneers (0.2mm)',
        'No-Prep & Enamel-Preserving Restorations',
        'Facial-Driven 3D Digital Smile Preview',
        'Full-Mouth Aesthetic Rehabilitation',
      ],
      languages: ['العربية', 'English', 'Français'],
      ctaLabel: 'Consult with Dr. Noor',
      whatsappText: 'Hello, I would like to book a consultation with Dr. Noor Al-Mansoor.',
    },
    ar: {
      name: 'د. نور المنصور',
      badge: 'المؤسِّسة • مهندسة عدسات البورسلين',
      shortSpecialty: 'عدسات التجميل',
      credentials: 'دكتوراه جراحة الأسنان، كينجز كوليدج لندن • +14 سنة',
      experience: '+14 سنة خبرة',
      casesCount: '+2,400 ابتسامة',
      quote: '«كل ابتسامة يجب أن تبدو طبيعية تماماً — وليست مصطنعة.»',
      bio: [
        'أسست الدكتورة نور المنصور عيادة نور في جميرا 1 برؤية واضحة: تجميل الأسنان الفاخر يجب أن يحترم مينا الأسنان الطبيعي وتناسق ملامح الوجه بدلاً من فرض قوالب بيضاء مصطنعة.',
        'تخرجت من كلية كينجز كوليدج لندن وتدربت مع نخبة فنيي السيراميك في زيورخ، وتشرف شخصياً على تصميم كل حالة عدسات باستخدام المحاكاة الرقمية ثلاثية الأبعاد لتجربة الابتسامة قبل البدء بأي إجراء.',
      ],
      philosophy:
        'تجميل محافظ يحفظ المينا الطبيعي، مصمم بدقة حسب حركة الشفتين ولون البشرة وشفافية الضوء الطبيعية.',
      education: [
        { degree: 'دكتوراه في جراحة طب الأسنان (DDS)', institution: 'كينجز كوليدج لندن، المملكة المتحدة', year: '2011' },
        { degree: 'دبلوم عالي في طب الأسنان التجميلي', institution: 'أكاديمية زيورخ لطب الأسنان، سويسرا', year: '2014' },
        { degree: 'زمالة التصميم الرقمي للابتسامة (DSD)', institution: 'برنامج مدريد وساو باولو المتقدم', year: '2018' },
      ],
      clinicalFocus: [
        'عدسات E-max® السويسرية فائقة الرقة (0.2 مم)',
        'ترميمات تجميلية بدون برد أو بأقل تدخل ممكن',
        'معاينة الابتسامة ثلاثية الأبعاد قبل البدء',
        'إعادة التأهيل التجميلي الكامل للفم',
      ],
      languages: ['العربية', 'English', 'Français'],
      ctaLabel: 'احجز مع د. نور',
      whatsappText: 'مرحباً، أود حجز استشارة مع الدكتورة نور المنصور.',
    },
  },
  {
    slug: 'dr-karim-haddad',
    image: '/images/doctor/Man_posing_in_medical_scrubs_1014ec97.webp',
    dhaLicense: 'DHA-P-0051940',
    relatedTreatmentSlugs: ['3d-guided-implants', 'porcelain-veneers'],
    en: {
      name: 'Dr. Karim Haddad',
      badge: 'SENIOR IMPLANTOLOGIST',
      shortSpecialty: '3D Implantology',
      credentials: 'DMD, University of Zurich • 12+ Yrs',
      experience: '12+ Years',
      casesCount: '1,800+ Implants',
      quote: '“Precision guided surgery means faster healing and zero guesswork.”',
      bio: [
        'Dr. Karim Haddad leads surgical implantology and full-arch reconstruction at Noor Dental Studio. Educated at the University of Zurich, he specializes in minimally invasive, computer-guided keyhole implant placement.',
        'By combining low-dose 3D CBCT imaging with Swiss Straumann® Roxolid® implants and custom 3D-printed surgical guides, Dr. Karim achieves sub-millimeter accuracy—minimizing swelling and enabling fixed provisional teeth within 48 hours for qualified patients.',
      ],
      philosophy:
        'Digital predictability before touching tissue: every angle, nerve clearance, and prosthetic emergence profile is simulated in 3D first.',
      education: [
        { degree: 'Doctor of Dental Medicine (DMD)', institution: 'University of Zurich, Switzerland', year: '2013' },
        { degree: 'Mastership in Oral Implantology & Prosthodontics', institution: 'University of Bern, Switzerland', year: '2016' },
        { degree: 'ITI Fellow (International Team for Implantology)', institution: 'Basel, Switzerland', year: '2019' },
      ],
      clinicalFocus: [
        '3D Keyhole Computer-Guided Implantology',
        '48-Hour Immediate Fixed Provisionalization',
        'Swiss Straumann® Roxolid® & Zirconia Implants',
        'Complex Bone Regeneration & Sinus Lift',
      ],
      languages: ['العربية', 'English', 'Deutsch'],
      ctaLabel: 'Consult with Dr. Karim',
      whatsappText: 'Hello, I would like to book a consultation with Dr. Karim Haddad.',
    },
    ar: {
      name: 'د. كريم حداد',
      badge: 'استشاري زراعة الأسنان',
      shortSpecialty: 'الزراعة الموجهة 3D',
      credentials: 'دكتوراه طب الأسنان، جامعة زيورخ • +12 سنة',
      experience: '+12 سنة خبرة',
      casesCount: '+1,800 زرعة ناجحة',
      quote: '«الجراحة الموجهة بدقة تعني تعافياً أسرع ونتائج مضمونة دون تخمين.»',
      bio: [
        'يقود الدكتور كريم حداد قسم زراعة الأسنان وإعادة التأهيل الجراحي في عيادة نور. تخرج من جامعة زيورخ بسويسرا وتخصص في زراعة الأسنان الموجهة بالكمبيوتر بأقل تدخل جراحي ممكن.',
        'من خلال دمج الأشعة المقطعية ثلاثية الأبعاد CBCT مع زراعات Straumann® السويسرية والأدلة الجراحية المطبوعة ثلاثياً، يحقق دقة ميكرونية تقلل التورم وتتيح تركيب أسنان مؤقتة ثابتة خلال 48 ساعة في الحالات المؤهلة.',
      ],
      philosophy:
        'الدقة الرقمية المسبقة قبل أي إجراء: كل زاوية وعمق وبروز للسن تتم محاكاته ثلاثياً بالكامل قبل الموعد.',
      education: [
        { degree: 'دكتوراه في طب الأسنان (DMD)', institution: 'جامعة زيورخ، سويسرا', year: '2013' },
        { degree: 'ماجستير زراعة الأسنان والتعويضات السنية', institution: 'جامعة برن، سويسرا', year: '2016' },
        { degree: 'زميل الفريق الدولي لزراعة الأسنان (ITI)', institution: 'بازل، سويسرا', year: '2019' },
      ],
      clinicalFocus: [
        'زراعة الأسنان الموجهة بالكمبيوتر بدون شق جراحي',
        'التركيب التجميلي الثابت خلال 48 ساعة',
        'زراعات Straumann® السويسرية والتيتانيوم-زركونيا',
        'زراعة العظم الدقيقة ورفع الجيب الفكي',
      ],
      languages: ['العربية', 'English', 'Deutsch'],
      ctaLabel: 'احجز مع د. كريم',
      whatsappText: 'مرحباً، أود حجز استشارة مع الدكتور كريم حداد.',
    },
  },
  {
    slug: 'dr-elena-vance',
    image: '/images/doctor/Woman_posing_for_studio_portrait_83130f54.webp',
    dhaLicense: 'DHA-P-0063712',
    relatedTreatmentSlugs: ['invisalign-diamond', 'laser-whitening'],
    en: {
      name: 'Dr. Elena Vance',
      badge: 'ORTHODONTIC DIRECTOR',
      shortSpecialty: 'Invisalign® Diamond',
      credentials: 'DDS, NYU College of Dentistry • 10+ Yrs',
      experience: '10+ Years',
      casesCount: '1,200+ Aligners',
      quote: '“True alignment balances facial symmetry, airway, and bite harmony.”',
      bio: [
        'Dr. Elena Vance directs clear aligner orthodontics and functional bite harmony at Noor Dental Studio. An NYU-trained specialist and Invisalign® Diamond Provider, she treats complex adult and executive cases with discreet, predictable biomechanics.',
        'Rather than merely straightening front teeth, Dr. Elena evaluates arch width, TMJ balance, and lip support using iTero® 5D digital scans—often combining short-term alignment with ultra-conservative whitening or edge bonding.',
      ],
      philosophy:
        'Discreet orthodontics that elevates both facial profile and long-term jaw comfort, monitored seamlessly for international travelers.',
      education: [
        { degree: 'Doctor of Dental Surgery (DDS)', institution: 'New York University (NYU), USA', year: '2015' },
        { degree: 'Specialty Certificate in Orthodontics', institution: 'European Aligner Society, Milan', year: '2018' },
        { degree: 'Invisalign® Diamond Apex Provider', institution: 'Align Technology', year: '2023' },
      ],
      clinicalFocus: [
        'Invisalign® Diamond Complex Adult Alignment',
        'Pre-Veneer Minimal Orthodontics',
        'TMJ & Functional Bite Harmonization',
        'Remote Monitoring for International Patients',
      ],
      languages: ['English', 'Français', 'Italiano'],
      ctaLabel: 'Consult with Dr. Elena',
      whatsappText: 'Hello, I would like to book a consultation with Dr. Elena Vance.',
    },
    ar: {
      name: 'د. إيلينا فانس',
      badge: 'مديرة قسم تقويم الأسنان',
      shortSpecialty: 'إنفزلاين دايموند',
      credentials: 'دكتوراه طب الأسنان، جامعة نيويورك • +10 سنوات',
      experience: '+10 سنوات خبرة',
      casesCount: '+1,200 حالة تقويم',
      quote: '«التقويم المثالي يوازن بين تناسق الوجه ومجرى التنفس وراحة الإطباق.»',
      bio: [
        'تدير الدكتورة إيلينا فانس قسم التقويم الشفاف وتوازن الإطباق الوظيفي في عيادة نور. تخرجت من جامعة نيويورك وهي حاصلة على تصنيف Invisalign® Diamond، وتتخصص في علاج الحالات المعقدة للبالغين بأسلوب غير مرئي ومريح.',
        'بدلاً من مجرد صفّ الأسنان الأمامية، تقيّم الدكتورة إيلينا عرض القوس السني وصحة مفصل الفك ودعم الشفتين عبر مسح iTero® 5D، مع إمكانية المتابعة عن بُعد للمسافرين.',
      ],
      philosophy:
        'تقويم غير مرئي يرتقي بملامح الوجه وراحة الفك على المدى الطويل، مع مرونة كاملة للمراجعين من خارج دبي.',
      education: [
        { degree: 'دكتوراه في جراحة طب الأسنان (DDS)', institution: 'جامعة نيويورك (NYU)، الولايات المتحدة', year: '2015' },
        { degree: 'شهادة الاختصاص في تقويم الأسنان الشفاف', institution: 'الجمعية الأوروبية للتقويم الشفاف، ميلانو', year: '2018' },
        { degree: 'تصنيف Invisalign® Diamond Apex', institution: 'Align Technology', year: '2023' },
      ],
      clinicalFocus: [
        'تقويم Invisalign® دايموند للحالات المتقدمة',
        'التقويم التحضيري قبل عدسات البورسلين',
        'علاج توازن الإطباق ومفصل الفك',
        'المتابعة الرقمية عن بُعد للمسافرين',
      ],
      languages: ['English', 'Français', 'Italiano'],
      ctaLabel: 'احجز مع د. إيلينا',
      whatsappText: 'مرحباً، أود حجز استشارة مع الدكتورة إيلينا فانس.',
    },
  },
];

export interface GalleryCase {
  category: 'veneers' | 'implants' | 'invisalign' | 'whitening';
  treatmentSlug: string;
  beforeImg: string;
  afterImg: string;
  en: { title: string; meta: string };
  ar: { title: string; meta: string };
}

export const galleryCases: GalleryCase[] = [
  {
    category: 'veneers',
    treatmentSlug: 'porcelain-veneers',
    beforeImg: '/images/before&after/Modify_woman_teeth_for_veneers_82b2142e.webp',
    afterImg: '/images/before&after/Woman_smiling_with_porcelain_ven…_ddc2bb56.webp',
    en: { title: 'Swiss E-max® Smile Architecture', meta: '10 Upper Veneers • 5 Days • Natural BL3' },
    ar: { title: 'تصميم ابتسامة E-max® السويسرية', meta: '10 عدسات علوية • 5 أيام • درجة BL3 طبيعية' },
  },
  {
    category: 'veneers',
    treatmentSlug: 'porcelain-veneers',
    beforeImg: '/images/gallery/Man_smiling_with_porcelain_veneers_937059b3.jpg',
    afterImg: '/images/gallery/Man_smiling_with_porcelain_veneers_80f7b080.jpg',
    en: { title: 'Diastema Closure & Edge Restoration', meta: '8 Masculine Veneers • 5 Days • Enamel-Preserving' },
    ar: { title: 'إغلاق الفراغات وترميم الحواف للرجال', meta: '8 عدسات رجالية • 5 أيام • بدون برد جائر' },
  },
  {
    category: 'veneers',
    treatmentSlug: 'porcelain-veneers',
    beforeImg: '/images/gallery/Woman_smiling_with_natural_teeth_91a3988d.jpg',
    afterImg: '/images/gallery/Woman_smiling_with_natural_teeth_eef8fbde.jpg',
    en: { title: 'Chipped Incisal Edge Micro-Veneers', meta: '4 Ultra-Thin Veneers • 0.2mm • Zero Sensitivity' },
    ar: { title: 'ترميم الكسور الأمامية بعدسات فائقة الرقة', meta: '4 عدسات دقيقة • سماكة 0.2 مم • مظهر طبيعي' },
  },
  {
    category: 'implants',
    treatmentSlug: '3d-guided-implants',
    beforeImg: '/images/before&after/Man_showing_missing_tooth_410cb2c3.webp',
    afterImg: '/images/before&after/Man_smiling_with_dental_restoration_68f0655c.webp',
    en: { title: '3D-Guided Anterior Implant', meta: 'Straumann® Roxolid® • 48h Provisional' },
    ar: { title: 'زراعة سن أمامي موجهة ثلاثياً', meta: 'Straumann® سويسري • تركيب خلال 48 ساعة' },
  },
  {
    category: 'implants',
    treatmentSlug: '3d-guided-implants',
    beforeImg: '/images/gallery/Woman_smiling_showing_dental_imp…_97c38d12.jpg',
    afterImg: '/images/gallery/Woman_smiling_showing_dental_imp…_d8624c83.jpg',
    en: { title: 'Keyhole Premolar Implant & Crown', meta: 'CBCT Guided • Custom Zirconia Crown' },
    ar: { title: 'زراعة ضاحك بدون شق جراحي', meta: 'دليل جراحي ثلاثي • تاج زركونيا مخصص' },
  },
  {
    category: 'invisalign',
    treatmentSlug: 'invisalign-diamond',
    beforeImg: "/images/before&after/Modifying_woman's_teeth_for_alig…_00f70743.webp",
    afterImg: '/images/before&after/Woman_smiling_after_orthodontic_…_46167694.webp',
    en: { title: 'Invisalign® Diamond Arch Symmetry', meta: '6 Months • iTero® 5D Monitored' },
    ar: { title: 'تقويم إنفزلاين دايموند الشفاف', meta: '6 أشهر • متابعة رقمية iTero® 5D' },
  },
  {
    category: 'invisalign',
    treatmentSlug: 'invisalign-diamond',
    beforeImg: '/images/gallery/Man_smiling_after_dental_alignment_4f040ee1.jpg',
    afterImg: '/images/gallery/Man_smiling_with_aligned_teeth_1d0695ab.jpg',
    en: { title: 'Executive Clear Aligner Refinement', meta: '5 Months • Bite & Midline Alignment' },
    ar: { title: 'تعديل تطابق واصطفاف الأسنان الشفاف', meta: '5 أشهر • توازن الإطباق وخط المنتصف' },
  },
  {
    category: 'whitening',
    treatmentSlug: 'laser-whitening',
    beforeImg: '/images/before&after/Modifying_tooth_color_for_whitening_adc16060.webp',
    afterImg: '/images/before&after/Woman_smiling_with_whitened_teeth_a044e83a.webp',
    en: { title: 'Cold-Light Laser Brightening', meta: '1 Visit • 45 Mins • +7 Shades' },
    ar: { title: 'تبييض بالليزر والضوء البارد', meta: 'زيارة واحدة • 45 دقيقة • +7 درجات' },
  },
  {
    category: 'whitening',
    treatmentSlug: 'laser-whitening',
    beforeImg: '/images/gallery/Man_smiling_showing_white_teeth_f089944c.jpg',
    afterImg: '/images/gallery/Whitening_teeth_in_reference_image_758d47a4.jpg',
    en: { title: 'Swiss Airflow® & Enamel Whitening', meta: '1 Visit • Zero Sensitivity Seal' },
    ar: { title: 'تنظيف Airflow® وتبييض بدون حساسية', meta: 'جلسة واحدة • حماية بالمعادن المرممة' },
  },
  {
    category: 'whitening',
    treatmentSlug: 'laser-whitening',
    beforeImg: '/images/gallery/Woman_showing_natural_smile_3263e2f2.jpg',
    afterImg: '/images/gallery/Woman_smiling_showing_teeth_583ff8e6.jpg',
    en: { title: 'Laser Gum Sculpting & Brightening', meta: '1 Visit • Balanced Smile Line' },
    ar: { title: 'تحديد اللثة بالليزر وتفتيح الابتسامة', meta: 'جلسة واحدة • تناسق مثالي لخط اللثة' },
  },
];
