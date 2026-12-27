import type { CategoryId } from './categories';

import heroNurseryImg from '../assets/images/hero_nursery_wood_set_1798380601090.jpg';
import cribImg from '../assets/images/product_wooden_crib_1798380600026.jpg';
import dresserWardrobeImg from '../assets/images/product_dresser_wardrobe_1798380599790.jpg';
import strollerImg from '../assets/images/product_baby_stroller_1798380600723.jpg';
import feedingImg from '../assets/images/product_feeding_bottles_1798380600972.jpg';
import beddingImg from '../assets/images/product_bedding_set_1798380600586.jpg';
import bathKitSvg from '../assets/images/product_baby_bath_kit.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-wood-nursery',
    eyebrow: 'تولید مستقیم سیسمونی فرشته‌ها ۲',
    title: 'سرویس چوب نوزاد و نوجوان',
    subtitle: 'طراحی گرم و ایمن با چوب طبیعی و رنگ مات — آغازی لطیف برای دنیای کودک تو',
    ctaLabel: 'مشاهده سرویس چوب',
    targetProductId: 'crib-noor-wood',
    image: heroNurseryImg,
    gradientBg: 'from-[#382f31] via-[#534145] to-[#6a4c54]',
  },
  {
    id: 'slide-sleep-bedding',
    eyebrow: 'خواب آرام و لطیف',
    title: 'سرویس خواب کتان موسلین',
    subtitle: 'ملحفه و لحاف‌های تنفس‌پذیر با رنگ‌های آرام‌بخش هماهنگ با دکوراسیون اتاق کودک',
    ctaLabel: 'بررسی تجهیزات خواب',
    targetProductId: 'bedding-organic-sage',
    image: beddingImg,
    gradientBg: 'from-[#323d42] via-[#455b65] to-[#5d7782]',
  },
  {
    id: 'slide-travel-stroller',
    eyebrow: 'گردش و همراهی در سفر',
    title: 'کالسکه و لوازم سیسمونی',
    subtitle: 'تنوع کاربردی از کالسکه و ساک بیمارستان تا ست‌های تغذیه و بهداشت نوزاد',
    ctaLabel: 'مشاهده کالسکه و سفر',
    targetCategory: 'travel',
    image: strollerImg,
    gradientBg: 'from-[#3d3436] via-[#5b484a] to-[#4a4341]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-wood',
    tag: 'تولید مستقیم',
    title: 'تخت، کمد و دراور چوبی',
    subtitle: 'طراحی ایمن برای نوزاد تا نوجوان',
    categoryId: 'wood-sets',
    image: dresserWardrobeImg,
    surfaceGradient: 'from-[#4a3a3d] via-[#6b4d55] to-[#8a6069]',
  },
  {
    id: 'quad-sleep',
    tag: 'تجهیزات خواب',
    title: 'لحاف و ملحفه نخی',
    subtitle: 'لطیف و مناسب پوست حساس',
    categoryId: 'sleep',
    image: beddingImg,
    surfaceGradient: 'from-[#33464f] via-[#486875] to-[#5e8291]',
  },
  {
    id: 'quad-feeding',
    tag: 'تغذیه کودک',
    title: 'شیشه‌شیر و ظروف غذا',
    subtitle: 'انتخاب‌های کاربردی از بدو تولد',
    categoryId: 'feeding',
    image: feedingImg,
    surfaceGradient: 'from-[#4d3f3c] via-[#6d5852] to-[#8b6f67]',
  },
  {
    id: 'quad-hygiene',
    tag: 'بهداشت و مراقبت',
    title: 'ست حمام و مراقبت',
    subtitle: 'نظم‌دهی و لطافت روزانه نوزاد',
    categoryId: 'hygiene',
    image: bathKitSvg,
    surfaceGradient: 'from-[#3a4a50] via-[#4f6d78] to-[#3c4d54]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-fereshteha', name: 'تولید مستقیم فرشته‌ها ۲', subtitle: 'سرویس چوب نوزاد و نوجوان' },
  { id: 'b-wood-room', name: 'سرویس اتاق کودک', subtitle: 'تخت، کمد و دراور هماهنگ' },
  { id: 'b-organic-sleep', name: 'منسوجات نخی', subtitle: 'سرویس خواب موسلین و پنبه' },
  { id: 'b-feeding-care', name: 'تجهیزات تغذیه', subtitle: 'شیشه‌شیر و صندلی غذا' },
  { id: 'b-bath-daily', name: 'بهداشت و حمام', subtitle: 'مراقبت روزانه پوست نوزاد' },
  { id: 'b-stroller-line', name: 'حمل‌ونقل و سفر', subtitle: 'کالسکه، کریر و ساک نوزاد' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-iranian', name: 'سیسمونی ایرانی', subtitle: 'انتخاب‌های باکیفیت و کاربردی' },
  { id: 'b-imported', name: 'سیسمونی خارجی', subtitle: 'تنوع مدل‌های برگزیده' },
  { id: 'b-teen', name: 'اتاق نوجوان', subtitle: 'تخت و کمد قابل تبدیل' },
  { id: 'b-hospital', name: 'پک بیمارستان', subtitle: 'آماده‌سازی ساده برای بدو تولد' },
  { id: 'b-lighting', name: 'اکسسوری اتاق', subtitle: 'چراغ خواب و نظم‌دهنده چوبی' },
  { id: 'b-nursing', name: 'آرامش مادر', subtitle: 'صندلی راک و لوازم شیردهی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-wood',
    title: 'سرویس چوب نوزاد و نوجوان',
    subtitle: 'تولید مستقیم با چوب طبیعی و گوشه‌های گرد ایمن',
    categoryId: 'wood-sets',
    image: cribImg,
  },
  {
    id: 'spot-feeding',
    title: 'تغذیه، شیشه‌شیر و صندلی غذا',
    subtitle: 'اقلام کاربردی برای شروع آرام تغذیه کودک',
    categoryId: 'feeding',
    image: feedingImg,
  },
];
