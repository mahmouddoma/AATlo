import { Injectable, computed, effect, signal } from '@angular/core';

export type Lang = 'en' | 'ar';

export interface Translations {
  metaTitle: string;
  nav: {
    homeLabel: string;
    mainLabel: string;
    services: string;
    work: string;
    process: string;
    contact: string;
    cta: string;
    langToggle: string;
    langToggleLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2Start: string;
    line2Accent: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    chipLive: string;
    chipNewBadge: string;
    chipNewText: string;
  };
  services: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    learnMore: string;
    cards: {
      web: { title: string; text: string };
      saas: { title: string; text: string };
      systems: { title: string; text: string };
      design: { title: string; text: string };
    };
  };
  work: {
    eyebrow: string;
    heading: string;
    wasla: { tag: string; title: string; desc: string; aria: string; alt: string };
    avokatoo: { tag: string; title: string; desc: string; aria: string; alt: string };
  };
  process: {
    eyebrow: string;
    heading: string;
    stageLabel: string;
    scrollLabel: string;
    tags: [string, string, string, string];
    steps: { num: string; t: string; d: string; deliverables: string[] }[];
  };
  contact: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    lead: string;
    phoneLabel: string;
    whatsappShort: string;
    name: string;
    namePlaceholder: string;
    nameError: string;
    email: string;
    emailPlaceholder: string;
    emailError: string;
    service: string;
    serviceOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    send: string;
    whatsapp: string;
    sent: string;
  };
  footer: {
    rights: string;
    backToTop: string;
    prev: string;
    next: string;
  };
}

const DICT: Record<Lang, Translations> = {
  en: {
    metaTitle: 'ATLO | Built to lead',
    nav: {
      homeLabel: 'ATLO home',
      mainLabel: 'Main',
      services: 'Services',
      work: 'Work',
      process: 'Process',
      contact: 'Contact',
      cta: 'Start a project',
      langToggle: 'العربية',
      langToggleLabel: 'Switch language to Arabic',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'TECHNOLOGY COMPANY',
      line1: 'BUILT',
      line2Start: 'TO',
      line2Accent: 'LEAD',
      lead: 'We turn ideas into software that runs real businesses. Web apps, SaaS and enterprise systems, designed and built in Egypt.',
      ctaPrimary: 'Start your project',
      ctaSecondary: 'See our work',
      chipLive: 'Wasla SaaS · live',
      chipNewBadge: 'NEW',
      chipNewText: 'Case study',
    },
    services: {
      eyebrow: 'WHAT WE DO',
      headingLine1: 'Everything you need',
      headingLine2: 'to ship software.',
      learnMore: 'Learn more',
      cards: {
        web: { title: 'Websites & Apps', text: 'Fast, modern web and mobile products built to scale.' },
        saas: { title: 'SaaS Products', text: 'From idea to subscription platform, we run the whole build.' },
        systems: { title: 'Business Systems', text: 'Dashboards, ERP and internal tools your team uses daily.' },
        design: { title: 'UI / UX Design', text: 'Clear interfaces and design systems people enjoy using.' },
      },
    },
    work: {
      eyebrow: 'OUR WORK',
      heading: 'Products we built.',
      wasla: {
        tag: 'SAAS · HEALTHCARE',
        title: 'Wasla',
        desc: 'Healthcare management platform for clinics.',
        aria: 'Wasla login page screenshot',
        alt: 'Wasla healthcare platform login page',
      },
      avokatoo: {
        tag: 'WEB PLATFORM · LEGAL',
        title: 'Avokatoo',
        desc: "Egypt's lawyer directory. Search by specialty and city, compare lawyers and book a consultation online.",
        aria: 'Avokatoo home page screenshot',
        alt: 'Avokatoo home page',
      },
    },
    process: {
      eyebrow: 'HOW WE WORK',
      heading: 'From idea to launch.',
      stageLabel: 'STAGE',
      scrollLabel: 'SCROLL',
      tags: ['WIREFRAME', 'DESIGN', 'CODE', 'LIVE'],
      steps: [
        { num: '01', t: 'Idea', d: 'We listen and define the problem.', deliverables: ['Discovery call', 'Scope document', 'Timeline'] },
        { num: '02', t: 'Design', d: 'Wireframes first, then the real UI.', deliverables: ['Figma screens', 'Your feedback', 'Approved UI'] },
        { num: '03', t: 'Development', d: 'Clean code, shipped in weekly demos.', deliverables: ['Weekly demo', 'Code review', 'Automated tests'] },
        { num: '04', t: 'Launch', d: 'Deploy, monitor and support.', deliverables: ['Quality report', 'Go live', 'Support'] },
      ],
    },
    contact: {
      eyebrow: "LET'S TALK",
      headingLine1: 'Start your',
      headingLine2: 'project',
      lead: 'Tell us what you want to build. We reply within one day.',
      phoneLabel: 'Call or WhatsApp',
      whatsappShort: 'WhatsApp',
      name: 'Name',
      namePlaceholder: 'Ahmed Hassan',
      nameError: 'Please enter your name.',
      email: 'Email',
      emailPlaceholder: 'you@company.com',
      emailError: 'Please enter a valid email address.',
      service: 'Service',
      serviceOptions: ['Websites & Apps', 'SaaS Products', 'Business Systems', 'UI / UX Design'],
      messageLabel: 'Project',
      messagePlaceholder: 'Tell us about your project',
      send: 'Send message',
      whatsapp: 'WhatsApp us',
      sent: 'Thanks. This form is a preview and is not connected yet, so nothing was sent.',
    },
    footer: {
      rights: '© 2026 ATLO. All rights reserved.',
      backToTop: 'Back to top',
      prev: 'Previous card',
      next: 'Next card',
    },
  },
  ar: {
    metaTitle: 'ATLO | برمجيات مصممة للريادة',
    nav: {
      homeLabel: 'الصفحة الرئيسية ATLO',
      mainLabel: 'التنقل الرئيسي',
      services: 'الخدمات',
      work: 'أعمالنا',
      process: 'آلية العمل',
      contact: 'تواصل معنا',
      cta: 'ابدأ مشروعك',
      langToggle: 'EN',
      langToggleLabel: 'Switch language to English',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      eyebrow: 'شركة تقنية',
      line1: 'نصنع',
      line2Start: 'برمجيات',
      line2Accent: 'للريادة',
      lead: 'نحوّل الأفكار إلى برمجيات تدير أعمالاً حقيقية. تطبيقات ويب ومنصات SaaS وأنظمة شركات، مصممة ومطوّرة في مصر.',
      ctaPrimary: 'ابدأ مشروعك',
      ctaSecondary: 'شاهد أعمالنا',
      chipLive: 'منصة وصلة · تعمل الآن',
      chipNewBadge: 'جديد',
      chipNewText: 'دراسة حالة',
    },
    services: {
      eyebrow: 'ماذا نقدم',
      headingLine1: 'كل ما تحتاجه',
      headingLine2: 'لإطلاق منتجك الرقمي.',
      learnMore: 'اعرف المزيد',
      cards: {
        web: { title: 'المواقع والتطبيقات', text: 'تطبيقات ويب وموبايل سريعة وحديثة مبنية للتوسع.' },
        saas: { title: 'منتجات SaaS', text: 'من الفكرة حتى منصة اشتراكات متكاملة، نتولى البناء بالكامل.' },
        systems: { title: 'أنظمة الأعمال', text: 'لوحات تحكم وأنظمة ERP وأدوات داخلية يعتمد عليها فريقك يومياً.' },
        design: { title: 'تصميم UI / UX', text: 'واجهات واضحة وأنظمة تصميم سلسة يستمتع المستخدمون بها.' },
      },
    },
    work: {
      eyebrow: 'أعمالنا',
      heading: 'منتجات بنيناها.',
      wasla: {
        tag: 'منصة SAAS · رعاية صحية',
        title: 'وصلة',
        desc: 'منصة متكاملة لإدارة العيادات والمواعيد والمرضى.',
        aria: 'لقطة شاشة صفحة تسجيل الدخول لمنصة وصلة',
        alt: 'صفحة تسجيل الدخول لمنصة وصلة للرعاية الصحية',
      },
      avokatoo: {
        tag: 'منصة ويب · خدمات قانونية',
        title: 'أفوكاتو',
        desc: 'دليل المحامين في مصر. ابحث حسب التخصص والمدينة، قارن بين المحامين واحجز استشارتك أونلاين.',
        aria: 'لقطة شاشة الصفحة الرئيسية لمنصة أفوكاتو',
        alt: 'الصفحة الرئيسية لمنصة أفوكاتو',
      },
    },
    process: {
      eyebrow: 'كيف نعمل',
      heading: 'من الفكرة إلى الإطلاق.',
      stageLabel: 'المرحلة',
      scrollLabel: 'مرّر للأسفل',
      tags: ['WIREFRAME', 'DESIGN', 'CODE', 'LIVE'],
      steps: [
        { num: '01', t: 'الفكرة', d: 'نستمع لك ونحدد المشكلة بدقة.', deliverables: ['مكالمة استكشاف', 'وثيقة النطاق', 'الجدول الزمني'] },
        { num: '02', t: 'التصميم', d: 'مخططات أولية أولاً، ثم الواجهة الفعلية.', deliverables: ['شاشات Figma', 'ملاحظاتك', 'اعتماد الواجهة'] },
        { num: '03', t: 'التطوير', d: 'كود نظيف يُسلَّم في عروض أسبوعية.', deliverables: ['عرض أسبوعي', 'مراجعة الكود', 'اختبارات تلقائية'] },
        { num: '04', t: 'الإطلاق', d: 'نشر وتشغيل ومراقبة ودعم فني.', deliverables: ['تقرير الجودة', 'الإطلاق الفعلي', 'دعم مستمر'] },
      ],
    },
    contact: {
      eyebrow: 'لنتحدث',
      headingLine1: 'ابدأ',
      headingLine2: 'مشروعك',
      lead: 'أخبرنا بما تريد بناءه، وسنرد عليك خلال يوم عمل واحد.',
      phoneLabel: 'اتصل أو تواصل واتساب',
      whatsappShort: 'واتساب',
      name: 'الاسم',
      namePlaceholder: 'أحمد حسن',
      nameError: 'من فضلك اكتب اسمك.',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'you@company.com',
      emailError: 'من فضلك اكتب بريد إلكتروني صحيح.',
      service: 'الخدمة المطلوبة',
      serviceOptions: ['المواقع والتطبيقات', 'منتجات SaaS', 'أنظمة الأعمال', 'تصميم UI / UX'],
      messageLabel: 'تفاصيل المشروع',
      messagePlaceholder: 'أخبرنا عن مشروعك',
      send: 'إرسال الرسالة',
      whatsapp: 'تواصل عبر واتساب',
      sent: 'شكراً لتواصلك. هذا النموذج للمعاينة فقط ولم يتم ربطه بعد، لذا لم يتم إرسال أي بيانات.',
    },
    footer: {
      rights: '© 2026 ATLO. جميع الحقوق محفوظة.',
      backToTop: 'العودة للأعلى',
      prev: 'الكارت السابق',
      next: 'الكارت التالي',
    },
  },
};

const STORAGE_KEY = 'atlo-lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Lang>(this.readInitialLang());
  readonly isRtl = computed(() => this.lang() === 'ar');
  readonly t = computed(() => DICT[this.lang()]);
  readonly arrow = computed(() => (this.isRtl() ? '←' : '→'));

  constructor() {
    effect(() => {
      const current = this.lang();
      const rtl = current === 'ar';
      if (typeof document !== 'undefined') {
        document.documentElement.lang = current;
        document.documentElement.dir = rtl ? 'rtl' : 'ltr';
        document.title = DICT[current].metaTitle;
      }
      if (typeof localStorage !== 'undefined') {
        try { localStorage.setItem(STORAGE_KEY, current); } catch { /* ignore storage restrictions */ }
      }
    });
  }

  toggle() {
    this.lang.update((l) => (l === 'en' ? 'ar' : 'en'));
  }

  private readInitialLang(): Lang {
    if (typeof localStorage === 'undefined') return 'en';
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch { /* ignore */ }
    return 'en';
  }
}
