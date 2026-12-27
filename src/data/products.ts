import type { CategoryId } from './categories';

import cribImg from '../assets/images/product_wooden_crib_1798380600026.jpg';
import dresserWardrobeImg from '../assets/images/product_dresser_wardrobe_1798380599790.jpg';
import strollerImg from '../assets/images/product_baby_stroller_1798380600723.jpg';
import feedingImg from '../assets/images/product_feeding_bottles_1798380600972.jpg';
import beddingImg from '../assets/images/product_bedding_set_1798380600586.jpg';
import highChairSvg from '../assets/images/product_high_chair.svg';
import bathKitSvg from '../assets/images/product_baby_bath_kit.svg';
import diaperBagSvg from '../assets/images/product_diaper_bag.svg';
import rockingChairSvg from '../assets/images/product_rocking_chair.svg';
import babyMonitorSvg from '../assets/images/product_baby_monitor.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'crib-noor-wood',
    title: 'تخت نوزاد و نوجوان چوبی مدل نور (تولید مستقیم)',
    englishModel: 'Noor Convertible Crib (Sample)',
    brandName: 'تولید مستقیم فرشته‌ها ۲',
    categoryId: 'wood-sets',
    categoryLabel: 'سرویس چوب نوزاد و نوجوان',
    image: cribImg,
    gallery: [cribImg, dresserWardrobeImg, beddingImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'تولید مستقیم',
    bestSellerRank: 1,
    shortDescription:
      'تخت نرده‌ای با چوب راش طبیعی و پنل‌های سفید مات، دارای لبه‌های کاملاً گرد و ایمن مناسب نوزاد تا نوجوان.',
    fullDescription:
      'این محصول نمونه برای نمایش سرویس چوب تولید مستقیم سیسمونی فرشته‌ها ۲ طراحی شده است. ساختار مقاوم چوبی با امکان تغییر ارتفاع کفی تخت در سه سطح و نرده‌های استاندارد، استفاده‌ای راحت و طولانی‌مدت در اتاق کودک و نوجوان را به تصویر می‌کشد. اطلاعات، ابعاد و قیمت‌ها صرفاً نمایشی هستند.',
    variants: [
      {
        id: 'noor-beech-130',
        label: 'راش طبیعی و سفید مات · ۷۰×۱۳۰ سانتی‌متر',
        colorName: 'راش طبیعی / سفید مات',
        colorHex: '#d5b488',
        optionGroupLabel: 'ابعاد تخت',
        optionValue: '۷۰ × ۱۳۰ سانتی‌متر (نوزاد)',
        price: 16800000,
        originalPrice: 18500000,
        stock: 6,
        image: cribImg,
      },
      {
        id: 'noor-ivory-140',
        label: 'عاجی گرم و بلوط روشن · ۸۰×۱۸۰ سانتی‌متر',
        colorName: 'عاجی گرم / بلوط روشن',
        colorHex: '#e7e2d9',
        optionGroupLabel: 'ابعاد تخت',
        optionValue: '۸۰ × ۱۸۰ سانتی‌متر (نوزاد-نوجوان)',
        price: 21400000,
        stock: 4,
        image: cribImg,
      },
      {
        id: 'noor-sage-140',
        label: 'راش طبیعی و سبز سدری · ۸۰×۱۸۰ سانتی‌متر',
        colorName: 'سبز سدری ملایم',
        colorHex: '#6c8d82',
        optionGroupLabel: 'ابعاد تخت',
        optionValue: '۸۰ × ۱۸۰ سانتی‌متر (نوزاد-نوجوان)',
        price: 22200000,
        stock: 0,
        image: cribImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'چوب راش و MDF روکش‌دار با رنگ پایه آب مات' },
      { label: 'تعداد سطح ارتفاع کفی', value: '۳ حالت قابل تنظیم متناسب با سن نوزاد' },
      { label: 'طراحی لبه‌ها', value: 'گرد و سمباده‌خورده جهت کاهش آسیب برخورد' },
      { label: 'ابعاد خارجی تقریبی', value: '۱۳۸ × ۷۷ × ۹۲ سانتی‌متر (مدل نوزادی)' },
      { label: 'وضعیت داده', value: 'مشخصات و قیمت‌های نمونه برای پیش‌نمایش' },
    ],
    faqs: [
      {
        question: 'آیا امکان سفارش سرویس هماهنگ با این تخت وجود دارد؟',
        answer: 'بله، در این مجموعه نمونه کمد و دراور سه‌کشو هم‌رنگ نیز برای ست کردن اتاق کودک در نظر گرفته شده است.',
      },
      {
        question: 'تفاوت ابعاد ۷۰×۱۳۰ با ۸۰×۱۸۰ در چیست؟',
        answer: 'مدل ۷۰×۱۳۰ برای اتاق‌های جمع‌وجور و دوره نوزادی مناسب است و مدل ۸۰×۱۸۰ قابلیت استفاده تا سنین نوجوانی را دارد.',
      },
    ],
  },
  {
    id: 'dresser-wardrobe-aramesh',
    title: 'ست کمد و دراور سه‌کشو چوبی اتاق کودک مدل آرامش',
    englishModel: 'Aramesh Nursery Set (Sample)',
    brandName: 'تولید مستقیم فرشته‌ها ۲',
    categoryId: 'wood-sets',
    categoryLabel: 'سرویس چوب نوزاد و نوجوان',
    image: dresserWardrobeImg,
    gallery: [dresserWardrobeImg, cribImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کمد دودرب همراه با دراور سه‌کشو با ریل آرام‌بند، دستگیره چوبی دایره‌ای و فضای مرتب لباس و سیسمونی.',
    fullDescription:
      'ست کمد و دراور آرامش هماهنگ با تخت چوبی مدل نور طراحی شده تا فضای ذخیره‌سازی کاربردی و آرام برای لباس، پتو و لوازم بهداشتی نوزاد فراهم کند. پایه‌های بلند چوبی نظافت زیر کمد و دراور را بسیار آسان می‌کنند.',
    variants: [
      {
        id: 'aramesh-oak-white',
        label: 'بلوط روشن و سفید مات · ست کامل',
        colorName: 'بلوط روشن / سفید مات',
        colorHex: '#cbb08a',
        optionGroupLabel: 'ترکیب ست',
        optionValue: 'کمد دودرب + دراور ۳ کشو',
        price: 24500000,
        originalPrice: 27000000,
        stock: 5,
        image: dresserWardrobeImg,
      },
      {
        id: 'aramesh-dresser-only',
        label: 'بلوط روشن و سفید مات · فقط دراور',
        colorName: 'سفید مات / دستگیره چوب',
        colorHex: '#ece9e2',
        optionGroupLabel: 'ترکیب ست',
        optionValue: 'فقط دراور سه‌کشو (بدون کمد)',
        price: 10900000,
        stock: 8,
        image: dresserWardrobeImg,
      },
    ],
    specs: [
      { label: 'جنس و رنگ (نمونه)', value: 'بدنه چوب و MDF با پوشش مات کم‌بازتاب' },
      { label: 'ابعاد تقریبی کمد', value: 'ارتفاع ۱۹۰ · عرض ۹۵ · عمق ۵۰ سانتی‌متر' },
      { label: 'ابعاد تقریبی دراور', value: 'ارتفاع ۸۸ · عرض ۹۰ · عمق ۴۸ سانتی‌متر' },
      { label: 'یراق‌آلات نمونه', value: 'لولا و ریل کشو آرام‌بند با دستگیره گرد چوبی' },
    ],
    faqs: [
      {
        question: 'آیا روی دراور می‌توان تشک تعویض قرار داد؟',
        answer: 'بله، ارتفاع ۸۸ سانتی‌متری و سطح صاف بالایی برای استفاده به‌عنوان میز تعویض نوزاد بسیار مناسب طراحی شده است.',
      },
    ],
  },
  {
    id: 'stroller-safar-beige',
    title: 'کالسکه مسافرتی و شهری دسته چرمی مدل نسیم',
    englishModel: 'Nasim Travel Stroller (Sample)',
    brandName: 'انتخاب نمونه خارجی',
    categoryId: 'travel',
    categoryLabel: 'حمل‌ونقل و گردش',
    image: strollerImg,
    gallery: [strollerImg, diaperBagSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کالسکه سبک با فریم آلومینیومی مات، چرخ‌های دارای کمک‌فنر نرم، سایه‌بان گسترده و پارچه قابل تنفس.',
    fullDescription:
      'کالسکه نمونه مدل نسیم برای پیاده‌روی روزمره والدین و سفرهای خانوادگی طراحی شده است. قابلیت تنظیم پشتی در چند زاویه و سبد خرید جادار زیر نشیمن از ویژگی‌های کاربردی آن است.',
    variants: [
      {
        id: 'nasim-oatmeal',
        label: 'کرم جو دوسر / فریم طوسی گرم',
        colorName: 'کرم جو دوسر',
        colorHex: '#c6baaa',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'کالسکه تک با کاور باران',
        price: 19200000,
        originalPrice: 21500000,
        stock: 7,
        image: strollerImg,
      },
      {
        id: 'nasim-taupe-set',
        label: 'بژ خاکی / ست همراه کریر',
        colorName: 'بژ خاکی',
        colorHex: '#9c8f80',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'ست کالسکه + کریر هماهنگ',
        price: 26800000,
        stock: 3,
        image: strollerImg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: 'از بدو تولد تا حدود ۳۶ ماهگی (نمونه)' },
      { label: 'جنس فریم', value: 'آلیاژ آلومینیوم سبک با روکش مات' },
      { label: 'سیستم ایمنی', value: 'کمربند ۵ نقطه‌ای و ترمز پدالی محور عقب' },
      { label: 'نوع پارچه', value: 'الیاف کتان‌نما قابل جداسازی و شست‌وشوی دستی' },
    ],
    faqs: [
      {
        question: 'آیا با یک دست جمع می‌شود؟',
        answer: 'در طراحی این مدل نمونه، مکانیسم تاشو فشرده برای قرارگیری در صندوق خودرو در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'bedding-organic-sage',
    title: 'سرویس خواب نوزادی پنبه‌ای موسلین ۴ تکه طرح برگ',
    englishModel: 'Organic Muslin Bedding Set (Sample)',
    brandName: 'سیسمونی فرشته‌ها ۲',
    categoryId: 'sleep',
    categoryLabel: 'تجهیزات خواب کودک',
    image: beddingImg,
    gallery: [beddingImg, cribImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'لحاف لایت دوزشده، ملحفه کش‌دار، روبالشتی و بالش نرم از پارچه نخ‌پنبه تنفس‌پذیر مناسب پوست حساس نوزاد.',
    fullDescription:
      'این سرویس خواب ۴ تکه نمونه با رنگ‌های آرام‌بخش سبز سدری، عاجی و کرم شنی، به ایجاد فضایی ملایم و لطیف برای خواب نوزاد کمک می‌کند و با ابعاد استاندارد تخت‌های ۷۰×۱۳۰ هماهنگ است.',
    variants: [
      {
        id: 'bedding-sage-70',
        label: 'سبز سدری و عاجی · مناسب تخت ۷۰×۱۳۰',
        colorName: 'سبز سدری و عاجی',
        colorHex: '#93aa9f',
        optionGroupLabel: 'اندازه سرویس',
        optionValue: '۷۰ × ۱۳۰ سانتی‌متر (۴ تکه)',
        price: 3850000,
        originalPrice: 4400000,
        stock: 15,
        image: beddingImg,
      },
      {
        id: 'bedding-oat-80',
        label: 'کرم نباتی · مناسب تخت ۸۰×۱۸۰',
        colorName: 'کرم نباتی',
        colorHex: '#dfd3c1',
        optionGroupLabel: 'اندازه سرویس',
        optionValue: '۸۰ × ۱۸۰ سانتی‌متر (۴ تکه)',
        price: 4950000,
        stock: 9,
        image: beddingImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ‌پنبه موسلین دولایه با الیاف ضدحساسیت داخل لحاف' },
      { label: 'اقلام داخل ست', value: 'لحاف سبک، ملحفه کش‌دار، بالش تخت و روبالشتی' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی ملایم با آب ۳۰ درجه سانتی‌گراد' },
    ],
    faqs: [
      {
        question: 'آیا برای چهار فصل مناسب است؟',
        answer: 'پارچه موسلین تنفس‌پذیر است و برای دمای استاندارد اتاق کودک در اکثر فصل‌ها کاربرد دارد.',
      },
    ],
  },
  {
    id: 'feeding-glass-set',
    title: 'ست تغذیه شیشه‌شیر پیرکس ضدنفخ و کاسه سیلیکونی نوزاد',
    englishModel: 'Borosilicate Feeding Kit (Sample)',
    brandName: 'انتخاب نمونه خارجی',
    categoryId: 'feeding',
    categoryLabel: 'تغذیه و شیردهی',
    image: feedingImg,
    gallery: [feedingImg, highChairSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'دو عدد شیشه‌شیر پیرکس ۱۶۰ و ۲۴۰ میلی‌لیتر با سرشیشه نرم، همراه کاسه چسبان سیلیکونی و قاشق دسته چوبی.',
    fullDescription:
      'این ست تغذیه نمونه برای پاسخ به نیاز ماه‌های ابتدایی شیردهی تا شروع غذای کمکی گردآوری شده است. بدنه شیشه‌ای شفاف و درب‌های سیلیکونی نرم شست‌وشوی سریع و بدون بوی ماندگار را ممکن می‌کنند.',
    variants: [
      {
        id: 'feed-sand-4pc',
        label: 'بژ شنی · ست ۴ تکه کامل',
        colorName: 'بژ شنی',
        colorHex: '#c9b8a5',
        optionGroupLabel: 'نوع ست',
        optionValue: '۲ شیشه‌شیر + کاسه و قاشق',
        price: 2650000,
        originalPrice: 3100000,
        stock: 18,
        image: feedingImg,
      },
      {
        id: 'feed-sage-2pc',
        label: 'سبز ملایم · فقط جفت شیشه‌شیر',
        colorName: 'سبز ملایم',
        colorHex: '#8ba49b',
        optionGroupLabel: 'نوع ست',
        optionValue: 'جفت شیشه‌شیر ۱۶۰ و ۲۴۰ میل',
        price: 1790000,
        stock: 11,
        image: feedingImg,
      },
    ],
    specs: [
      { label: 'جنس شیشه‌شیر', value: 'شیشه بوروسیلیکات مقاوم در برابر حرارت (نمونه)' },
      { label: 'حجم شیشه‌ها', value: '۱۶۰ و ۲۴۰ میلی‌لیتر با درجه‌بندی خوانا' },
      { label: 'جنس کاسه و سری قاشق', value: 'سیلیکون نرم مناسب غذای کمکی' },
      { label: 'مناسب سن', value: 'بدو تولد به بالا (مطابق تغییر سایز سرشیشه)' },
    ],
    faqs: [
      {
        question: 'آیا شیشه‌ها در دستگاه استریل‌کننده قرار می‌گیرند؟',
        answer: 'در توضیحات این مدل نمونه، بدنه شیشه‌ای برای شست‌وشو با آب گرم و استریل بخار مناسب در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'highchair-wood-ergo',
    title: 'صندلی غذای کودک چوبی ارگونومیک با سینی جداشونده',
    englishModel: 'Ergo Wood High Chair (Sample)',
    brandName: 'تولید مستقیم فرشته‌ها ۲',
    categoryId: 'feeding',
    categoryLabel: 'تغذیه و شیردهی',
    image: highChairSvg,
    gallery: [highChairSvg, feedingImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'صندلی غذا با پایه‌های چوب طبیعی، زیرپایی قابل تنظیم و سینی دولایه قابل شست‌وشو همراه کمربند ایمنی.',
    fullDescription:
      'صندلی غذای ارگونومیک با طراحی مدرن و هماهنگ با میز غذاخوری خانواده، به کودک کمک می‌کند از زمان شروع غذای کمکی وضعیت نشستن استاندارد و راحتی داشته باشد.',
    variants: [
      {
        id: 'hc-rose',
        label: 'گلبهی پودری / پایه چوب راش',
        colorName: 'گلبهی پودری',
        colorHex: '#b55d6f',
        optionGroupLabel: 'سایز نشیمن',
        optionValue: 'استاندارد ۶ ماه تا ۳ سال',
        price: 5400000,
        originalPrice: 6100000,
        stock: 9,
        image: highChairSvg,
      },
      {
        id: 'hc-linen',
        label: 'کرم کتان / پایه چوب راش',
        colorName: 'کرم کتان',
        colorHex: '#dcd5c7',
        optionGroupLabel: 'سایز نشیمن',
        optionValue: 'استاندارد ۶ ماه تا ۳ سال',
        price: 5400000,
        stock: 5,
        image: highChairSvg,
      },
    ],
    specs: [
      { label: 'جنس پایه‌ها', value: 'چوب راش طبیعی با پاشنه ضدلغزش' },
      { label: 'سینی غذا', value: 'دولایه قابل جداسازی و شست‌وشوی سریع' },
      { label: 'مهار ایمنی', value: 'کمربند ایمنی چندنقطه‌ای نرم' },
    ],
    faqs: [],
  },
  {
    id: 'bath-kit-gentle',
    title: 'ست بهداشت و مراقبت حمام نوزاد همراه سینی چوبی',
    englishModel: 'Gentle Baby Care Kit (Sample)',
    brandName: 'انتخاب نمونه ایرانی و خارجی',
    categoryId: 'hygiene',
    categoryLabel: 'بهداشت و مراقبت',
    image: bathKitSvg,
    gallery: [bathKitSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'مجموعه نمونه شامل شامپو بدن، لوسیون ملایم، حوله دستی پنبه‌ای و سینی نظم‌دهنده چوبی برای میز تعویض.',
    fullDescription:
      'برای نگهداری منظم وسایل بهداشتی کنار تخت یا میز تعویض نوزاد، این ست نمونه ترکیبی کاربردی و چشم‌نواز از ظروف مراقبتی و حوله نرم پنبه‌ای است. در نسخه واقعی فروشگاه، نام و ترکیبات دقیق برند تولیدکننده درج می‌شود.',
    variants: [
      {
        id: 'bath-kit-std',
        label: 'ست ۴ قلمی بهداشتی با سینی چوبی',
        colorName: 'سفید و آبی ملایم',
        colorHex: '#487080',
        optionGroupLabel: 'محتویات',
        optionValue: 'شامپو، لوسیون، حوله، سینی چوبی',
        price: 2150000,
        originalPrice: 2500000,
        stock: 14,
        image: bathKitSvg,
      },
    ],
    specs: [
      { label: 'اقلام نمونه', value: 'لوسیون پمپی، شامپو ملایم، حوله پنبه‌ای و سینی نظم‌دهنده' },
      { label: 'کاربری', value: 'شست‌وشوی روزانه و چیدمان روی دراور اتاق کودک' },
      { label: 'توضیح نمایشی', value: 'ترکیبات دقیق هنگام ثبت کالای واقعی تکمیل می‌شود' },
    ],
    faqs: [],
  },
  {
    id: 'diaper-bag-hospital',
    title: 'ساک لوازم نوزاد و کوله‌پشتی بیمارستان عایق‌دار',
    englishModel: 'Hospital Organizer Bag (Sample)',
    brandName: 'سیسمونی فرشته‌ها ۲',
    categoryId: 'travel',
    categoryLabel: 'حمل‌ونقل و گردش',
    image: diaperBagSvg,
    gallery: [diaperBagSvg, strollerImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'کوله جادار با جیب‌های مجزای شیشه‌شیر، محفظه دستمال مرطوب و بند نصب روی دسته کالسکه.',
    fullDescription:
      'طراحی سبک و ارگونومیک این ساک نمونه، تمام اقلام ضروری روز زایمان و گردش‌های کوتاه با نوزاد را به‌صورت تفکیک‌شده و سریع در دسترس والدین قرار می‌دهد.',
    variants: [
      {
        id: 'bag-oat-rose',
        label: 'کرم شنی و رز پودری',
        colorName: 'کرم و رز پودری',
        colorHex: '#b55d6f',
        optionGroupLabel: 'ابعاد',
        optionValue: '۴۲ × ۳۰ × ۱۸ سانتی‌متر',
        price: 2890000,
        stock: 12,
        image: diaperBagSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'پارچه برزنتی مقاوم در برابر پاشش آب' },
      { label: 'بخش‌بندی داخلی', value: 'جیب عایق حرارت شیشه‌شیر + محفظه پوشک و لباس' },
      { label: 'حالت حمل', value: 'دستی، کوله‌پشتی و قابل آویز روی دسته کالسکه' },
    ],
    faqs: [],
  },
  {
    id: 'rocking-chair-nursing',
    title: 'صندلی راک شیردهی مادر و کودک با پایه چوب راش',
    englishModel: 'Comfort Nursing Rocker (Sample)',
    brandName: 'تولید مستقیم فرشته‌ها ۲',
    categoryId: 'nursery-decor',
    categoryLabel: 'چیدمان اتاق کودک',
    image: rockingChairSvg,
    gallery: [rockingChairSvg, dresserWardrobeImg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'صندلی آرامش‌بخش با پشتی بلند استاندارد، نشیمن اسفنج گرم و پارچه مخمل لطیف هماهنگ با سرویس چوب.',
    fullDescription:
      'حضور یک صندلی راک راحت در اتاق کودک، لحظات شیردهی و لالایی شبانه را برای مادر و نوزاد دلپذیرتر می‌کند. رنگ پارچه و پایه چوب این مدل نمونه قابل هماهنگ‌سازی با سایر اقلام چوبی است.',
    variants: [
      {
        id: 'rocker-ivory',
        label: 'عاجی با کوسن رز پودری',
        colorName: 'عاجی / رز پودری',
        colorHex: '#e7e2d9',
        optionGroupLabel: 'نوع پارچه',
        optionValue: 'مخمل لطیف قابل نظافت',
        price: 11500000,
        originalPrice: 12800000,
        stock: 4,
        image: rockingChairSvg,
      },
      {
        id: 'rocker-rose',
        label: 'رز پودری با کوسن کرم',
        colorName: 'رز پودری',
        colorHex: '#b55d6f',
        optionGroupLabel: 'نوع پارچه',
        optionValue: 'بوکله نرم',
        price: 12200000,
        stock: 3,
        image: rockingChairSvg,
      },
    ],
    specs: [
      { label: 'جنس کلاف و ریل', value: 'چوب راش با انحنای ملایم و متعادل' },
      { label: 'ارتفاع پشتی', value: 'بلند جهت تکیه‌گاه سر و گردن مادر هنگام شیردهی' },
      { label: 'اقلام همراه', value: 'کوسن کمری هم‌ست' },
    ],
    faqs: [],
  },
  {
    id: 'nightlight-calm-glow',
    title: 'چراغ خواب سیلیکونی پایه چوبی اتاق نوزاد مدل ماه',
    englishModel: 'Moon Glow Nightlight (Sample)',
    brandName: 'انتخاب نمونه خارجی',
    categoryId: 'nursery-decor',
    categoryLabel: 'چیدمان اتاق کودک',
    image: babyMonitorSvg,
    gallery: [babyMonitorSvg],
    hasVariants: false,
    shortDescription:
      'نور آفتابی گرم بدون خیره‌کردن چشم نوزاد، بدنه سیلیکونی نرم و پایه چوبی دکوراتیو مناسب کنار تخت.',
    fullDescription:
      'نور ملایم شب هنگام تعویض پوشک یا شیردهی شبانه، از بیدار شدن کامل نوزاد جلوگیری می‌کند و زیبایی گرم و آرامی به چیدمان اتاق کودک می‌بخشد.',
    variants: [
      {
        id: 'moon-light-std',
        label: 'نور آفتابی گرم · پایه بلوط روشن',
        colorName: 'سفید شیری / چوب بلوط',
        colorHex: '#ead6b2',
        optionGroupLabel: 'نوع نور',
        optionValue: '۳ سطح روشنایی لمسی گرم',
        price: 1290000,
        stock: 20,
        image: babyMonitorSvg,
      },
    ],
    specs: [
      { label: 'جنس حباب و پایه', value: 'سیلیکون نرم مات و پایه چوبی طبیعی' },
      { label: 'شدت نور', value: 'قابل تنظیم در ۳ سطح ملایم مناسب خواب نوزاد' },
      { label: 'نوع تغذیه', value: 'شارژی با کابل USB همراه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
