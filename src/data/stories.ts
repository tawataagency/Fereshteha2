import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'crib'
  | 'cabinet'
  | 'stroller'
  | 'bedding'
  | 'feeding'
  | 'bath'
  | 'bag'
  | 'lamp';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-crib',
    title: 'تخت نوزاد',
    icon: 'crib',
    badge: 'تولید ما',
    slides: [
      {
        id: 'st-1-1',
        headline: 'تخت نوزاد و نوجوان چوبی مدل نور',
        caption: 'تولید مستقیم با لبه‌های گرد، کفی قابل تنظیم در سه ارتفاع و پوشش مات ایمن.',
        accentLabel: 'سرویس چوب',
        targetProductId: 'crib-noor-wood',
        gradientClass: 'from-[#3d2e33] via-[#6e4652] to-[#2d2326]',
      },
      {
        id: 'st-1-2',
        headline: 'هماهنگ با اتاق کودک و نوجوان',
        caption: 'قابل سفارش در دو ابعاد نوزادی و نوجوانی با ترکیب رنگ‌های ملایم چوب و سفید.',
        accentLabel: 'انتخاب ابعاد',
        targetProductId: 'crib-noor-wood',
        gradientClass: 'from-[#423438] via-[#7a505d] to-[#32272a]',
      },
    ],
  },
  {
    id: 'story-wardrobe',
    title: 'کمد و دراور',
    icon: 'cabinet',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست کمد و دراور سه‌کشو آرامش',
        caption: 'فضای منظم برای چیدمان سیسمونی همراه با ریل‌های آرام‌بند و پایه‌های بلند چوبی.',
        accentLabel: 'تولید مستقیم',
        targetProductId: 'dresser-wardrobe-aramesh',
        gradientClass: 'from-[#3d3330] via-[#66534b] to-[#2f2725]',
      },
    ],
  },
  {
    id: 'story-bedding',
    title: 'خواب کودک',
    icon: 'bedding',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-3-1',
        headline: 'سرویس خواب پنبه‌ای موسلین ۴ تکه',
        caption: 'رنگ‌بندی آرام‌بخش سبز سدری و عاجی مناسب پوست لطیف نوزاد.',
        accentLabel: 'تجهیزات خواب',
        targetProductId: 'bedding-organic-sage',
        gradientClass: 'from-[#2f3d44] via-[#487080] to-[#263136]',
      },
    ],
  },
  {
    id: 'story-stroller',
    title: 'کالسکه سفر',
    icon: 'stroller',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کالسکه سبک و روان مدل نسیم',
        caption: 'فریم آلومینیومی مات با کمک‌فنر نرم و امکان سفارش تکی یا ست همراه کریر.',
        accentLabel: 'گردش و سفر',
        targetProductId: 'stroller-safar-beige',
        gradientClass: 'from-[#3b3231] via-[#5e4c49] to-[#2d2625]',
      },
    ],
  },
  {
    id: 'story-feeding',
    title: 'تغذیه نوزاد',
    icon: 'feeding',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست شیشه‌شیر پیرکس و کاسه سیلیکونی',
        caption: 'انتخابی کاربردی از روزهای ابتدایی شیردهی تا شروع غذای کمکی.',
        accentLabel: 'تغذیه سالم',
        targetProductId: 'feeding-glass-set',
        gradientClass: 'from-[#402f32] via-[#734a52] to-[#2f2325]',
      },
    ],
  },
  {
    id: 'story-bath',
    title: 'بهداشت حمام',
    icon: 'bath',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست مراقبت و نظم‌دهنده حمام نوزاد',
        caption: 'چیدمان تمیز و در دسترس کنار میز تعویض همراه با حوله لطیف پنبه‌ای.',
        accentLabel: 'مراقبت روزانه',
        targetProductId: 'bath-kit-gentle',
        gradientClass: 'from-[#2d3d45] via-[#4c7282] to-[#243036]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'ساک بیمارستان',
    icon: 'bag',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کوله‌پشتی جادار لوازم نوزاد',
        caption: 'جیب‌های تفکیک‌شده عایق‌دار برای شیشه‌شیر، لباس اضافه و لوازم روزمره.',
        accentLabel: 'همراه مادر',
        targetProductId: 'diaper-bag-hospital',
        gradientClass: 'from-[#3f3434] via-[#695252] to-[#2f2727]',
      },
    ],
  },
  {
    id: 'story-lamp',
    title: 'نور اتاق',
    icon: 'lamp',
    slides: [
      {
        id: 'st-8-1',
        headline: 'چراغ خواب گرم سیلیکونی پایه چوبی',
        caption: 'نور ملایم و بدون خیرگی برای مراقبت شبانه در کنار تخت نوزاد.',
        accentLabel: 'چیدمان آرام',
        targetProductId: 'nightlight-calm-glow',
        gradientClass: 'from-[#3c322c] via-[#6d5949] to-[#2e2622]',
      },
    ],
  },
];
