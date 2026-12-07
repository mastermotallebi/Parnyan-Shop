export type CategoryId =
  | 'all'
  | 'makeup'
  | 'skincare'
  | 'haircare'
  | 'giftboxes'
  | 'personalcare';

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
    description: 'نمایش تمام محصولات آرایشی، مراقبتی و باکس‌های هدیه در آرایشی پرنیان',
  },
  {
    id: 'makeup',
    title: 'آرایش صورت و لب',
    shortTitle: 'آرایشی',
    description: 'رژ لب‌های مخملی، پالت‌های سایه و ابزارهای کاربردی آرایش',
  },
  {
    id: 'skincare',
    title: 'مراقبت از پوست',
    shortTitle: 'پوست',
    description: 'سرم‌های روشن‌کننده، ضدآفتاب سبک، فوم شست‌وشو و کرم آبرسان',
  },
  {
    id: 'haircare',
    title: 'مراقبت از مو',
    shortTitle: 'مو',
    description: 'روغن‌های تغذیه‌کننده آرگان و ماسک موی بدون سولفات',
  },
  {
    id: 'giftboxes',
    title: 'باکس و پک هدیه',
    shortTitle: 'باکس هدیه',
    description: 'باکس‌های آرایشی، پک‌های روتین پوستی و هدایای بسته‌بندی‌شده',
  },
  {
    id: 'personalcare',
    title: 'بهداشتی و مراقبت فردی',
    shortTitle: 'مراقبت فردی',
    description: 'بالم‌های مغذی، تینت و محصولات لطیف برای مراقبت روزمره',
  },
];
