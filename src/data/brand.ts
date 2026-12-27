export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'fereshteha2',
  persianName: 'سیسمونی فرشته‌ها ۲',
  latinName: 'Fereshteha2',
  domainTitle: 'لوازم سیسمونی و سرویس چوب نوزاد و نوجوان',
  slogan: 'آغازی گرم و لطیف برای دنیای کودک تو',
  description:
    'فروشگاه سیسمونی فرشته‌ها ۲ (Fereshteha2) ارائه‌دهنده انواع لوازم سیسمونی ایرانی و خارجی، تجهیزات خواب، تغذیه، بهداشت و مراقبت کودک و تولیدکننده مستقیم سرویس چوب نوزاد و نوجوان با تمرکز بر طراحی زیبا، راحتی و کاربردی بودن محصولات.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و موجودی‌ها نمایشی و نمونه هستند.',
  palette: {
    primary: '#b55d6f',
    primaryHover: '#994959',
    primarySoft: 'rgba(181, 93, 111, 0.11)',
    secondary: '#487080',
    background: '#fcf8f6',
    surface: '#ffffff',
    surfaceAlt: '#f6efec',
    text: '#2f2626',
    muted: '#6c605f',
    border: '#eadfd9',
    dark: '#3d3436',
    darkElevated: '#4c4144',
  },
  searchKeywords: [
    'سرویس چوب نوزاد',
    'تخت نوزاد و نوجوان',
    'کالسکه و کریر',
    'سرویس خواب کتان',
    'شیشه‌شیر و تغذیه',
    'صندلی غذای کودک',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
