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
  id: 'parnyan_shop',
  persianName: 'آرایشی پرنیان',
  latinName: 'Parnyan Shop',
  domainTitle: 'آرایشی، بهداشتی و مراقبت از پوست و مو',
  slogan: 'زیبایی طبیعی، درخشش هر روز',
  description:
    'فروشگاه اینترنتی آرایشی پرنیان؛ مجموعه‌ای برگزیده از محصولات آرایشی، بهداشتی، مراقبت از پوست و مو، باکس‌های مراقبتی و پک‌های هدیه زیبا و کاربردی برای روتین روزانه زیبایی و مراقبت فردی.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها، موجودی و شرایط خرید نمونهاند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/409921786_869183428188282_1125131279891121388_n_76d5663c.jpg`,
  palette: {
    primary: '#e30073',
    primaryHover: '#c20062',
    primarySoft: 'rgba(227, 0, 115, 0.1)',
    secondary: '#0f766e',
    background: '#fdf7fa',
    surface: '#ffffff',
    surfaceAlt: '#fceef5',
    text: '#2a0f1e',
    muted: '#6e4b5e',
    border: '#f2d5e4',
    dark: '#e30073',
    darkElevated: '#b8005d',
  },
  searchKeywords: [
    'سرم پوستی',
    'رژ لب مخملی',
    'باکس هدیه',
    'ضدآفتاب سبک',
    'روغن مو آرگان',
    'پالت سایه',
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
