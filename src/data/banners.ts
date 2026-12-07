import type { CategoryId } from './categories';

import heroBeautyImg from '../assets/images/hero_beauty_collection_1796634449081.jpg';
import serumNiacinamideImg from '../assets/images/product_serum_niacinamide_1796634449811.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796634450328.jpg';
import giftBoxLuxuryImg from '../assets/images/product_gift_box_luxury_1796634449896.jpg';
import hairElixirOilImg from '../assets/images/product_hair_elixir_oil_1796634450062.jpg';
import sunscreenFluidImg from '../assets/images/product_sunscreen_fluid_1796634450519.jpg';
import eyeshadowPaletteSvg from '../assets/images/product_eyeshadow_palette.svg';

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
    id: 'slide-beauty-routine',
    eyebrow: 'کالکشن منتخب آرایشی پرنیان',
    title: 'زیبایی طبیعی، درخشش هر روز',
    subtitle: 'سرم‌های روتین پوستی، آرایش مخملی و باکس‌های هدیه شیک در یک فروشگاه تخصصی',
    ctaLabel: 'مشاهده سرم روشن‌کننده',
    targetProductId: 'parnyan-glow-serum',
    image: heroBeautyImg,
    gradientBg: 'from-[#e30073] via-[#c20062] to-[#8f0049]',
  },
  {
    id: 'slide-giftbox',
    eyebrow: 'هدیه‌ای ماندگار و کاربردی',
    title: 'باکس‌های مراقبتی و هدیه پرنیان',
    subtitle: 'ترکیب زیبای میست صورت، کرم آبرسان و رولر رز کوارتز در بسته‌بندی روبان‌دار',
    ctaLabel: 'بررسی باکس هدیه',
    targetProductId: 'parnyan-rose-giftbox',
    image: giftBoxLuxuryImg,
    gradientBg: 'from-[#d1006a] via-[#e30073] to-[#9e0050]',
  },
  {
    id: 'slide-velvet-makeup',
    eyebrow: 'جلوه مخملی و سبک',
    title: 'رژ لب‌ها و پالت‌های روزانه',
    subtitle: 'طیف رنگ‌های رز توتی، نود کاراملی و سایه‌های نود رزگلد با بافت نرم و ماندگار',
    ctaLabel: 'مشاهده محصولات آرایشی',
    targetCategory: 'makeup',
    image: velvetLipstickImg,
    gradientBg: 'from-[#c40063] via-[#e30073] to-[#8a0046]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-skincare',
    tag: 'روتین پوستی',
    title: 'سرم و ضدآفتاب سبک',
    subtitle: 'شفافیت و آبرسانی روزانه',
    categoryId: 'skincare',
    image: serumNiacinamideImg,
    surfaceGradient: 'from-[#e30073] via-[#c90066] to-[#9e0050]',
  },
  {
    id: 'quad-makeup',
    tag: 'آرایش صورت و لب',
    title: 'رژ لب مخملی و پالت سایه',
    subtitle: 'رنگ‌های کاربردی و لطیف',
    categoryId: 'makeup',
    image: eyeshadowPaletteSvg,
    surfaceGradient: 'from-[#c90066] via-[#b8005d] to-[#8f0049]',
  },
  {
    id: 'quad-giftboxes',
    tag: 'پک‌های هدیه',
    title: 'باکس‌های آرایشی و مراقبتی',
    subtitle: 'آماده هدیه با روبان ساتن',
    categoryId: 'giftboxes',
    image: giftBoxLuxuryImg,
    surfaceGradient: 'from-[#e30073] via-[#d1006a] to-[#a60054]',
  },
  {
    id: 'quad-haircare',
    tag: 'سلامت و درخشش مو',
    title: 'روغن آرگان و ماسک کراتین',
    subtitle: 'تغذیه ساقه بدون سنگینی',
    categoryId: 'haircare',
    image: hairElixirOilImg,
    surfaceGradient: 'from-[#b8005d] via-[#cf0069] to-[#8a0046]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-laroche', name: 'La Roche-Posay', subtitle: 'مراقبت تخصصی پوست حساس' },
  { id: 'b-ordinary', name: 'The Ordinary', subtitle: 'سرم‌های فعال پوستی' },
  { id: 'b-cerave', name: 'CeraVe', subtitle: 'شوینده و آبرسان سرامیدی' },
  { id: 'b-maybelline', name: 'Maybelline', subtitle: 'آرایش لب و چشم روزانه' },
  { id: 'b-loreal', name: "L'Oréal Paris", subtitle: 'مراقبت پوست و مو' },
  { id: 'b-bioderma', name: 'Bioderma', subtitle: 'میسلار و شوینده ملایم' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-kiko', name: 'Kiko Milano', subtitle: 'رنگ‌های مدرن آرایشی' },
  { id: 'b-garnier', name: 'Garnier', subtitle: 'پاک‌کننده‌ها و ویتامین C' },
  { id: 'b-olaplex', name: 'Olaplex', subtitle: 'احیا و مراقبت مو' },
  { id: 'b-avene', name: 'Avène', subtitle: 'التیام‌بخش پوست حساس' },
  { id: 'b-vichy', name: 'Vichy', subtitle: 'تقویت‌کننده سد پوستی' },
  { id: 'b-neutrogena', name: 'Neutrogena', subtitle: 'آبرسان‌های سبک و ضدآفتاب' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-skincare',
    title: 'روتین کامل مراقبت از پوست',
    subtitle: 'فلوئید ضدآفتاب، سرم ویتامین C و شوینده ملایم',
    categoryId: 'skincare',
    image: sunscreenFluidImg,
  },
  {
    id: 'spot-giftboxes',
    title: 'باکس‌های هدیه و مراقبتی پرنیان',
    subtitle: 'چیدمان زیبا و کاربردی برای هدیه دادن به عزیزان',
    categoryId: 'giftboxes',
    image: giftBoxLuxuryImg,
  },
];
