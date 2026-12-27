export type CategoryId =
  | 'all'
  | 'wood-sets'
  | 'sleep'
  | 'feeding'
  | 'hygiene'
  | 'travel'
  | 'nursery-decor';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اقلام نمونه سیسمونی و سرویس چوب در فروشگاه فرشته‌ها ۲',
  },
  {
    id: 'wood-sets',
    title: 'سرویس چوب نوزاد و نوجوان',
    shortTitle: 'سرویس چوب',
    description: 'تخت دو‌منظوره، کمد و دراور چوبی تولید مستقیم با گوشه‌های ایمن',
  },
  {
    id: 'sleep',
    title: 'تجهیزات خواب کودک',
    shortTitle: 'خواب کودک',
    description: 'سرویس لحاف و ملحفه نخی ارگانیک، محافظ تخت و بالشت طبی',
  },
  {
    id: 'feeding',
    title: 'تغذیه و شیردهی',
    shortTitle: 'تغذیه',
    description: 'ست شیشه‌شیر شیشه‌ای ضدنفخ، ظروف سیلیکونی و صندلی غذای کودک',
  },
  {
    id: 'hygiene',
    title: 'بهداشت و مراقبت',
    shortTitle: 'بهداشت',
    description: 'ست حمام نوزاد، حوله تن‌پوش پنبه‌ای و لوازم مراقبت روزانه',
  },
  {
    id: 'travel',
    title: 'حمل‌ونقل و گردش',
    shortTitle: 'کالسکه و کیف',
    description: 'کالسکه مسافرتی و شهری، کریر و ساک لوازم نوزاد برای بیمارستان و سفر',
  },
  {
    id: 'nursery-decor',
    title: 'چیدمان اتاق کودک',
    shortTitle: 'اتاق کودک',
    description: 'صندلی راک شیردهی مادر و چراغ خواب ملایم اتاق نوزاد',
  },
];
