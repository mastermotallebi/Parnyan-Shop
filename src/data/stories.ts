import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'heart'
  | 'gift'
  | 'sun'
  | 'droplets'
  | 'palette'
  | 'feather'
  | 'shield';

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
    id: 'story-glow-serum',
    title: 'روتین درخشان',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرم نیاسینامید و ویتامین C',
        caption: 'بافت سبک و زودجذب برای شفافیت و یکنواختی رنگ پوست در روتین صبح و شب.',
        accentLabel: 'مراقبت پوست',
        targetProductId: 'parnyan-glow-serum',
        gradientClass: 'from-[#e30073] via-[#b8005d] to-[#8a0046]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب فرمول متناسب با پوست شما',
        caption: 'در صفحه محصول می‌توانید بین نسخه ۳۰ میل کلاسیک و ۵۰ میل پوست حساس انتخاب کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'parnyan-glow-serum',
        gradientClass: 'from-[#d1006a] via-[#e30073] to-[#9e0050]',
      },
    ],
  },
  {
    id: 'story-velvet-lip',
    title: 'رژ مخملی',
    icon: 'heart',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'رنگ‌های پرطرفدار رز توتی و نود',
        caption: 'پوشش یک‌دست و نرم بدون ایجاد خشکی روی لب در طول روز.',
        accentLabel: 'آرایش لب',
        targetProductId: 'parnyan-velvet-lip',
        gradientClass: 'from-[#c90066] via-[#e30073] to-[#8f0049]',
      },
    ],
  },
  {
    id: 'story-giftbox',
    title: 'باکس هدیه',
    icon: 'gift',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-3-1',
        headline: 'باکس رز کوارتز پرنیان',
        caption: 'هدیه‌ای آماده و شیک شامل میست صورت، کرم آبرسان و رولر سنگ طبیعی.',
        accentLabel: 'پک هدیه',
        targetProductId: 'parnyan-rose-giftbox',
        gradientClass: 'from-[#e30073] via-[#c40063] to-[#9e0050]',
      },
    ],
  },
  {
    id: 'story-sunscreen',
    title: 'ضدآفتاب سبک',
    icon: 'sun',
    slides: [
      {
        id: 'st-4-1',
        headline: 'محافظت روزانه بدون رد سفیدی',
        caption: 'فلوئید SPF50 مناسب استفاده زیر آرایش در دو مدل بی‌رنگ و بژ روشن.',
        accentLabel: 'محافظت پوست',
        targetProductId: 'parnyan-uv-fluid',
        gradientClass: 'from-[#d1006a] via-[#b8005d] to-[#8a0046]',
      },
    ],
  },
  {
    id: 'story-hair-oil',
    title: 'اکسیر آرگان',
    icon: 'droplets',
    slides: [
      {
        id: 'st-5-1',
        headline: 'درخشش و لطافت ساقه مو',
        caption: 'روغن آرگان و ابریشم برای کاهش وز و محافظت در برابر حرارت سشوار.',
        accentLabel: 'مراقبت مو',
        targetProductId: 'parnyan-argan-elixir',
        gradientClass: 'from-[#b8005d] via-[#e30073] to-[#8f0049]',
      },
    ],
  },
  {
    id: 'story-eyeshadow',
    title: 'پالت رزگلد',
    icon: 'palette',
    slides: [
      {
        id: 'st-6-1',
        headline: '۱۲ طیف هماهنگ مات و شاین',
        caption: 'از آرایش ملایم روزانه تا سایه اسموکی مهمانی در یک پالت جمع‌وجور.',
        accentLabel: 'آرایش چشم',
        targetProductId: 'parnyan-eyeshadow-12',
        gradientClass: 'from-[#c40063] via-[#e30073] to-[#9e0050]',
      },
    ],
  },
  {
    id: 'story-cleanser',
    title: 'میسلار فوم',
    icon: 'feather',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شست‌وشوی لطیف با عصاره گلاب',
        caption: 'پاک‌کنندگی ملایم بدون احساس کشیدگی و فاقد سولفات برای روتین صبح و شب.',
        accentLabel: 'پاک‌سازی پوست',
        targetProductId: 'parnyan-micellar-foam',
        gradientClass: 'from-[#e30073] via-[#c90066] to-[#8a0046]',
      },
    ],
  },
  {
    id: 'story-lip-care',
    title: 'بالم و تینت',
    icon: 'shield',
    slides: [
      {
        id: 'st-8-1',
        headline: 'مراقبت و رنگ لطیف روزانه',
        caption: 'پک دوعددی بالم مغذی شی‌باتر و تینت سبک با رایحه‌های میوه‌ای.',
        accentLabel: 'مراقبت فردی',
        targetProductId: 'parnyan-lip-care-duo',
        gradientClass: 'from-[#d1006a] via-[#e30073] to-[#9e0050]',
      },
    ],
  },
];
