import type { CategoryId } from './categories';

import serumNiacinamideImg from '../assets/images/product_serum_niacinamide_1796634449811.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796634450328.jpg';
import giftBoxLuxuryImg from '../assets/images/product_gift_box_luxury_1796634449896.jpg';
import hairElixirOilImg from '../assets/images/product_hair_elixir_oil_1796634450062.jpg';
import sunscreenFluidImg from '../assets/images/product_sunscreen_fluid_1796634450519.jpg';
import micellarCleanserSvg from '../assets/images/product_micellar_cleanser.svg';
import eyeshadowPaletteSvg from '../assets/images/product_eyeshadow_palette.svg';
import hydratingCreamSvg from '../assets/images/product_hydrating_cream.svg';
import hairMaskJarSvg from '../assets/images/product_hair_mask_jar.svg';
import makeupBrushesSvg from '../assets/images/product_makeup_brushes.svg';
import lipBalmDuoSvg from '../assets/images/product_lip_balm_duo.svg';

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
    id: 'parnyan-glow-serum',
    title: 'سرم روشن‌کننده و آبرسان نیاسینامید و ویتامین C',
    englishModel: 'Glow Niacinamide + Vit-C Serum',
    brandName: 'Parnyan Selection',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: serumNiacinamideImg,
    gallery: [serumNiacinamideImg, hydratingCreamSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'سرم سبک با بافت زودجذب برای شفافیت، یکنواختی رنگ پوست و تکمیل روتین صبح و شب (مشخصات نمونه).',
    fullDescription:
      'این محصول نمونه برای نمایش انتخاب حجم و فرمولاسیون در دسته‌بندی مراقبت از پوست طراحی شده است. بافت سرم بدون ایجاد حس چسبندگی روی پوست می‌نشیند و برای استفاده پیش از کرم آبرسان و ضدآفتاب مناسب است.',
    variants: [
      {
        id: 'serum-30ml-balanced',
        label: 'حجم ۳۰ میلی‌لیتر · پوست نرمال و مختلط',
        colorName: 'طلایی روشن (فرمول کلاسیک)',
        colorHex: '#e6c280',
        optionGroupLabel: 'حجم و فرمول',
        optionValue: '۳۰ میلی‌لیتر · نیاسینامید ۱۰٪',
        price: 540000,
        originalPrice: 630000,
        stock: 14,
        image: serumNiacinamideImg,
      },
      {
        id: 'serum-50ml-sensitive',
        label: 'حجم ۵۰ میلی‌لیتر · پوست خشک و حساس',
        colorName: 'عسلی ملایم (فرمول التیام‌بخش)',
        colorHex: '#d4a359',
        optionGroupLabel: 'حجم و فرمول',
        optionValue: '۵۰ میلی‌لیتر · نیاسینامید ۵٪ + هیالورونیک',
        price: 790000,
        originalPrice: 890000,
        stock: 7,
        image: serumNiacinamideImg,
      },
      {
        id: 'serum-50ml-intensive',
        label: 'حجم ۵۰ میلی‌لیتر · فرمول ضدلک قوی',
        colorName: 'کهربایی (فرمول متمرکز)',
        colorHex: '#b8843b',
        optionGroupLabel: 'حجم و فرمول',
        optionValue: '۵۰ میلی‌لیتر · ویتامین C + آلفا آربوتین',
        price: 860000,
        stock: 0,
        image: serumNiacinamideImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'سرم مراقبتی روز و شب صورت (نمونه)' },
      { label: 'بافت و جذب', value: 'مایع سبک و زودجذب بدون رد چربی' },
      { label: 'مناسب برای', value: 'انواع پوست در روتین روشن‌کنندگی و آبرسانی' },
      { label: 'ترکیبات شاخص نمونه', value: 'نیاسینامید، مشتق پایدار ویتامین C، اسید هیالورونیک' },
      { label: 'بسته‌بندی', value: 'بطری شیشه‌ای مات همراه قطره‌چکان بهداشتی' },
    ],
    faqs: [
      {
        question: 'در چه مرحله‌ای از روتین پوستی استفاده می‌شود؟',
        answer: 'در روتین نمونه، پس از شست‌وشوی صورت با فوم یا میسلار و پیش از زدن کرم مرطوب‌کننده استفاده می‌شود.',
      },
      {
        question: 'تفاوت نسخه ۳۰ و ۵۰ میلی‌لیتری چیست؟',
        answer: 'علاوه بر حجم بطری، درصد نیاسینامید و ترکیبات کمکی برای پوست‌های حساس یا نیاز به روشن‌کنندگی بیشتر متفاوت است.',
      },
    ],
  },
  {
    id: 'parnyan-velvet-lip',
    title: 'رژ لب جامد مخملی با ماندگاری بالا و بافت نرم',
    englishModel: 'Velvet Matte Lipstick',
    brandName: 'Parnyan Beauty',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: velvetLipstickImg,
    gallery: [velvetLipstickImg, lipBalmDuoSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'رژ لب جامد با پیگمنت غنی، جلوه مخملی نیمه‌مات و عصاره نرم‌کننده بدون خشک‌کردن لب.',
    fullDescription:
      'مدل نمونه رژ لب مخملی برای نمایش دقیق انتخاب کد رنگ و بافت در صفحه کالا آماده شده است. این محصول با پوشش‌دهی یک‌دست از همان لایه اول و حس سبک روی لب، برای آرایش روزانه و مهمانی کاربرد دارد.',
    variants: [
      {
        id: 'lip-berry-04',
        label: 'کد ۰۴ · رز توتی کلاسیک',
        colorName: 'رز توتی (۰۴)',
        colorHex: '#9e3b52',
        optionGroupLabel: 'کد رنگ و جلوه',
        optionValue: 'No. 04 · Velvet Matte',
        price: 385000,
        originalPrice: 450000,
        stock: 18,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-nude-01',
        label: 'کد ۰۱ · نود کاراملی روزانه',
        colorName: 'نود کاراملی (۰۱)',
        colorHex: '#b8766a',
        optionGroupLabel: 'کد رنگ و جلوه',
        optionValue: 'No. 01 · Velvet Matte',
        price: 385000,
        originalPrice: 450000,
        stock: 11,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-plum-07',
        label: 'کد ۰۷ · آلبالویی مخملی',
        colorName: 'آلبالویی (۰۷)',
        colorHex: '#6e2238',
        optionGroupLabel: 'کد رنگ و جلوه',
        optionValue: 'No. 07 · Deep Velvet',
        price: 410000,
        stock: 5,
        image: velvetLipstickImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'رژ لب جامد آرایشی' },
      { label: 'جلوه نهایی', value: 'مخملی نیمه‌مات بدون ایجاد پوسته' },
      { label: 'وزن خالص نمونه', value: '۳.۸ گرم' },
      { label: 'ویژگی بافت', value: 'پوشش بالا در یک حرکت و حاوی موم نرم‌کننده' },
    ],
    faqs: [
      {
        question: 'آیا قبل از استفاده نیاز به بالم لب است؟',
        answer: 'برای لب‌های خیلی خشک، زدن یک لایه نازک بالم لب چند دقیقه قبل از رژ به نرمی بیشتر کمک می‌کند.',
      },
    ],
  },
  {
    id: 'parnyan-rose-giftbox',
    title: 'باکس هدیه مراقبت پوست و زیبایی رز کوارتز پرنیان',
    englishModel: 'Rose Quartz Routine Gift Box',
    brandName: 'Parnyan Gift',
    categoryId: 'giftboxes',
    categoryLabel: 'باکس و پک هدیه',
    image: giftBoxLuxuryImg,
    gallery: [giftBoxLuxuryImg, serumNiacinamideImg, hydratingCreamSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پک هدیه',
    bestSellerRank: 3,
    shortDescription:
      'باکس هدیه روبان‌پیچ‌شده شامل میست صورت، کرم آبرسان و رولر سنگ رز کوارتز در جعبه اختصاصی.',
    fullDescription:
      'باکس‌های هدیه پرنیان برای مناسبت‌های ویژه، تولد و هدیه دادن یک روتین مراقبتی کامل طراحی شده‌اند. اقلام داخل جعبه به‌صورت منظم در پد محافظ مخملی قرار دارند و آماده تقدیم هستند.',
    variants: [
      {
        id: 'box-standard-3pc',
        label: 'پک سه‌تکه استاندارد (میست + کرم + رولر)',
        colorName: 'صورتی پاستلی و کرم',
        colorHex: '#eab8c6',
        optionGroupLabel: 'نوع پک هدیه',
        optionValue: 'پک ۳ تکه + جعبه روبان‌دار',
        price: 1680000,
        originalPrice: 1950000,
        stock: 8,
        image: giftBoxLuxuryImg,
      },
      {
        id: 'box-deluxe-4pc',
        label: 'پک ویژه چهارتکه (همراه سرم روشن‌کننده)',
        colorName: 'رزگلد و کرم',
        colorHex: '#d49a9e',
        optionGroupLabel: 'نوع پک هدیه',
        optionValue: 'پک ۴ تکه کامل + کارت تبریک',
        price: 2180000,
        stock: 4,
        image: giftBoxLuxuryImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'باکس هدیه مراقبت از پوست (نمونه)' },
      { label: 'اقلام پک سه‌تکه', value: 'میست آبرسان ۱۰۰ میل، کرم مرطوب‌کننده ۵۰ میل، رولر رز کوارتز' },
      { label: 'بسته‌بندی', value: 'جعبه سخت مغناطیسی با روبان ساتن' },
      { label: 'مناسب برای', value: 'هدیه تولد، مناسبت‌ها و شروع روتین پوستی' },
    ],
    faqs: [
      {
        question: 'آیا باکس با بسته‌بندی آماده هدیه ارسال می‌شود؟',
        answer: 'بله، این نمونه با جعبه سخت روبان‌دار و چیدمان داخلی آماده هدیه طراحی شده است.',
      },
    ],
  },
  {
    id: 'parnyan-argan-elixir',
    title: 'روغن ترمیم‌کننده و درخشان‌کننده مو آرگان و ابریشم',
    englishModel: 'Argan Silk Hair Elixir',
    brandName: 'Parnyan Hair',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو',
    image: hairElixirOilImg,
    gallery: [hairElixirOilImg, hairMaskJarSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'اکسیر سبک مو با عصاره آرگان برای کاهش وز، محافظت در برابر حرارت سشوار و درخشش ساقه مو.',
    fullDescription:
      'روغن موی آرگان و ابریشم با بافت غیرچسبناک و جذب سریع، موخوره و خشکی ساقه مو را کاهش می‌دهد و پس از حمام یا پیش از براشینگ قابل استفاده است.',
    variants: [
      {
        id: 'argan-50ml',
        label: 'حجم ۵۰ میلی‌لیتر · مناسب کیف روزانه',
        colorName: 'کهربایی طلایی',
        colorHex: '#b46914',
        optionGroupLabel: 'حجم بطری',
        optionValue: '۵۰ میلی‌لیتر · پمپی',
        price: 495000,
        originalPrice: 580000,
        stock: 16,
        image: hairElixirOilImg,
      },
      {
        id: 'argan-100ml',
        label: 'حجم ۱۰۰ میلی‌لیتر · صرفه اقتصادی',
        colorName: 'کهربایی تیره',
        colorHex: '#8a4c0b',
        optionGroupLabel: 'حجم بطری',
        optionValue: '۱۰۰ میلی‌لیتر · شیشه‌ای',
        price: 780000,
        stock: 9,
        image: hairElixirOilImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'سرم و روغن مراقبتی ساقه مو' },
      { label: 'مناسب موهای', value: 'خشک، رنگ‌شده، دکلره و مستعد وز' },
      { label: 'نحوه مصرف نمونه', value: '۲ تا ۳ قطره روی ساقه نمدار یا خشک مو' },
      { label: 'ویژگی', value: 'بدون نیاز به آبکشی با رایحه ملایم گرم' },
    ],
    faqs: [
      {
        question: 'آیا باعث سنگینی یا چرب‌شدن موهای نازک می‌شود؟',
        answer: 'در صورت استفاده ۱ تا ۲ قطره فقط روی نوک و ساقه مو (دور از ریشه)، بافت سبک آن مو را چرب نمی‌کند.',
      },
    ],
  },
  {
    id: 'parnyan-uv-fluid',
    title: 'فلوئید ضدآفتاب سبک و مرطوب‌کننده SPF50',
    englishModel: 'Weightless Daily UV Fluid SPF50',
    brandName: 'Parnyan Skin',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: sunscreenFluidImg,
    gallery: [sunscreenFluidImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ضدآفتاب فلوئیدی بسیار سبک بدون رد سفیدی، مناسب استفاده زیر کرم‌پودر و روتین روزانه.',
    fullDescription:
      'فلوئید ضدآفتاب نمونه برای حفاظت روزانه در برابر پرتوهای UVA و UVB با بافت فوق‌العاده سبک طراحی شده تا روی پوست‌های مختلط و چرب نیز احساس سنگینی ایجاد نکند.',
    variants: [
      {
        id: 'uv-invisible-50',
        label: 'بی‌رنگ نامرئی · ۵۰ میلی‌لیتر',
        colorName: 'بی‌رنگ (نامرئی)',
        colorHex: '#f4e4de',
        optionGroupLabel: 'رنگ و نوع',
        optionValue: 'بی‌رنگ · بافت فلوئیدی ۵۰ میل',
        price: 520000,
        originalPrice: 610000,
        stock: 20,
        image: sunscreenFluidImg,
      },
      {
        id: 'uv-natural-beige',
        label: 'بژ روشن طبیعی · ۵۰ میلی‌لیتر',
        colorName: 'بژ روشن طبیعی',
        colorHex: '#e2b99b',
        optionGroupLabel: 'رنگ و نوع',
        optionValue: 'تینت سبک · بافت فلوئیدی ۵۰ میل',
        price: 560000,
        stock: 11,
        image: sunscreenFluidImg,
      },
    ],
    specs: [
      { label: 'شاخص محافظت نمونه', value: 'SPF50+ / PA++++' },
      { label: 'جلوه روی پوست', value: 'طبیعی و مات‌نمای لطیف بدون سفیدی' },
      { label: 'حجم', value: '۵۰ میلی‌لیتر' },
      { label: 'سازگاری با آرایش', value: 'مناسب برای استفاده زیر محصولات آرایشی' },
    ],
    faqs: [
      {
        question: 'آیا برای پوست‌های مستعد جوش مناسب است؟',
        answer: 'بافت فلوئیدی بدون روغن سنگین طراحی شده است؛ با این حال همیشه انتخاب ضدآفتاب را بر اساس نوع پوست خود تطبیق دهید.',
      },
    ],
  },
  {
    id: 'parnyan-eyeshadow-12',
    title: 'پالت سایه چشم ۱۲ رنگ نود و رزگلد مخملی',
    englishModel: 'Rosewood 12-Shade Eyeshadow Palette',
    brandName: 'Parnyan Beauty',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: eyeshadowPaletteSvg,
    gallery: [eyeshadowPaletteSvg, makeupBrushesSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      '۱۲ رنگ هماهنگ مات و شاین با پیگمنت نرم و قابلیت فید آسان برای آرایش چشم روزانه و مجلسی.',
    fullDescription:
      'پالت سایه ۱۲ رنگ شامل طیف کاملی از رنگ‌های کرم، نود، صورتی چرک، برنزی و قهوه‌ای تیره است که همراه با آینه داخلی کامل در کیف آرایش جای می‌گیرد.',
    variants: [
      {
        id: 'eye-rosegold-warm',
        label: 'پالت ۰۱ · طیف گرم نود و رزگلد',
        colorName: 'رزگلد و نود گرم',
        colorHex: '#c97c78',
        optionGroupLabel: 'تم رنگی پالت',
        optionValue: '۱۲ رنگ مات و شیمر (۰۱)',
        price: 690000,
        originalPrice: 790000,
        stock: 9,
        image: eyeshadowPaletteSvg,
      },
      {
        id: 'eye-berry-smoky',
        label: 'پالت ۰۲ · طیف اسموکی و آلویی',
        colorName: 'آلویی و اسموکی',
        colorHex: '#7d3b4f',
        optionGroupLabel: 'تم رنگی پالت',
        optionValue: '۱۲ رنگ مات و متالیک (۰۲)',
        price: 715000,
        stock: 6,
        image: eyeshadowPaletteSvg,
      },
    ],
    specs: [
      { label: 'تعداد رنگ', value: '۱۲ رنگ (۷ مات مخملی + ۵ شیمر درخشان)' },
      { label: 'بافت پودر', value: 'نرم و کم‌ریزش با ترکیب‌پذیری بالا' },
      { label: 'امکانات جعبه', value: 'دارای آینه سراسری با درب مگنتی' },
    ],
    faqs: [
      {
        question: 'چطور ماندگاری رنگ‌های شیمر را بیشتر کنیم؟',
        answer: 'استفاده از پرایمر چشم یا زدن رنگ‌های شاین با نوک انگشت تمیز درخشش رنگ را دوچندان می‌کند.',
      },
    ],
  },
  {
    id: 'parnyan-micellar-foam',
    title: 'فوم و میسلار شست‌وشوی ملایم صورت با عصاره گلاب',
    englishModel: 'Gentle Rose Micellar Cleanser',
    brandName: 'Parnyan Skin',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: micellarCleanserSvg,
    gallery: [micellarCleanserSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'شوینده پمپی ملایم بدون ایجاد حس کشیدگی، مناسب پاک‌کردن آلودگی و آرایش روزانه.',
    fullDescription:
      'شوینده ملایم با pH متعادل برای استفاده صبح و شب طراحی شده تا بدون آسیب به سد دفاعی پوست، آلودگی‌های روزمره و باقی‌مانده ضدآفتاب را پاک کند.',
    variants: [
      {
        id: 'micellar-200ml',
        label: 'حجم ۲۰۰ میلی‌لیتر · پمپی',
        colorName: 'شفاف صورتی ملایم',
        colorHex: '#f0bfd2',
        optionGroupLabel: 'حجم',
        optionValue: '۲۰۰ میلی‌لیتر · فاقد سولفات',
        price: 365000,
        originalPrice: 430000,
        stock: 22,
        image: micellarCleanserSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'فوم و ژل پاک‌کننده ملایم صورت' },
      { label: 'حجم', value: '۲۰۰ میلی‌لیتر' },
      { label: 'فرمولاسیون نمونه', value: 'فاقد سولفات و الکل خشک‌کننده' },
    ],
    faqs: [
      {
        question: 'آیا برای شست‌وشوی روزانه پوست خشک مناسب است؟',
        answer: 'بله، فرمولاسیون ملایم و فاقد سولفات آن طوری تعریف شده که پس از آبکشی حس کشیدگی ندهد.',
      },
    ],
  },
  {
    id: 'parnyan-ceramide-cream',
    title: 'کرم آبرسان و تقویت‌کننده سد پوستی حاوی سرامید',
    englishModel: 'Barrier Repair Ceramide Cream',
    brandName: 'Parnyan Skin',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: hydratingCreamSvg,
    gallery: [hydratingCreamSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'آبرسان روز و شب با سرامید و پانتنول برای حفظ رطوبت عمیق و نرمی پوست.',
    fullDescription:
      'کرم آبرسان سرامید برای تکمیل روتین مراقبت از پوست و قفل‌کردن رطوبت پس از سرم‌ها تهیه شده و بافت خامه‌ای و سبک دارد.',
    variants: [
      {
        id: 'cream-50ml',
        label: 'جار شیشه‌ای ۵۰ میلی‌لیتر',
        colorName: 'سفید مرواریدی',
        colorHex: '#f5e9ee',
        optionGroupLabel: 'حجم و بسته‌بندی',
        optionValue: '۵۰ میلی‌لیتر · جار لوکس',
        price: 480000,
        stock: 15,
        image: hydratingCreamSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کرم مرطوب‌کننده و ترمیم‌کننده صورت' },
      { label: 'ترکیبات شاخص نمونه', value: 'سرامید، پانتنول (B5)، گلیسیرین گیاهی' },
      { label: 'وزن / حجم', value: '۵۰ میلی‌لیتر' },
    ],
    faqs: [
      {
        question: 'بهترین زمان استفاده چه موقع است؟',
        answer: 'صبح پیش از ضدآفتاب و شب روی پوست کمی نمدار بعد از سرم مراقبتی.',
      },
    ],
  },
  {
    id: 'parnyan-keratin-mask',
    title: 'ماسک موی احیاکننده کراتین و پروتئین بدون سولفات',
    englishModel: 'Keratin Silk Repair Hair Mask',
    brandName: 'Parnyan Hair',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو',
    image: hairMaskJarSvg,
    gallery: [hairMaskJarSvg, hairElixirOilImg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'ماسک داخل حمام برای نرم‌کنندگی عمیق، شانه‌پذیری آسان و تقویت موهای آسیب‌دیده و رنگ‌شده.',
    fullDescription:
      'ماسک موی کراتین با فرمولاسیون فاقد سولفات برای ترمیم ساقه موهای خشک و کدر مناسب است و پس از ۵ تا ۱۰ دقیقه مکث در حمام آبکشی می‌شود.',
    variants: [
      {
        id: 'mask-colored-300',
        label: 'مخصوص موهای رنگ‌شده و خشک · ۳۰۰ میلی‌لیتر',
        colorName: 'کرم طلایی',
        colorHex: '#d7a875',
        optionGroupLabel: 'نوع مو و حجم',
        optionValue: '۳۰۰ میل · موهای خشک و رنگ‌شده',
        price: 590000,
        originalPrice: 680000,
        stock: 10,
        image: hairMaskJarSvg,
      },
      {
        id: 'mask-normal-300',
        label: 'مناسب موهای نرمال · ۳۰۰ میلی‌لیتر',
        colorName: 'عاجی نرم',
        colorHex: '#ebd8c5',
        optionGroupLabel: 'نوع مو و حجم',
        optionValue: '۳۰۰ میل · آبرسانی روزانه',
        price: 540000,
        stock: 7,
        image: hairMaskJarSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ماسک مراقبتی ساقه مو (داخل حمام)' },
      { label: 'حجم', value: '۳۰۰ میلی‌لیتر' },
      { label: 'فاقد مواد مضر نمونه', value: 'فاقد سولفات و پارابن' },
    ],
    faqs: [
      {
        question: 'چند بار در هفته استفاده شود؟',
        answer: 'معمولاً ۱ تا ۲ بار در هفته به جای نرم‌کننده معمولی روی ساقه مو کافی است.',
      },
    ],
  },
  {
    id: 'parnyan-brush-set',
    title: 'ست براش آرایشی ۵ عددی پرنیان همراه کیف مخملی',
    englishModel: 'Velvet Pouch 5-Piece Brush Set',
    brandName: 'Parnyan Tools',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: makeupBrushesSvg,
    gallery: [makeupBrushesSvg],
    hasVariants: false,
    shortDescription:
      'پنج قلم‌موی ضروری پودر، رژگونه، کانتور، محو سایه و خط لب با الیاف مصنوعی فوق‌نرم.',
    fullDescription:
      'ست براش ۵ عددی با دسته‌های خوش‌دست و کیف مخملی همرنگ، تمام نیازهای آرایش صورت و چشم را در خانه و سفر پوشش می‌دهد و به‌آسانی شست‌وشو می‌شود.',
    variants: [
      {
        id: 'brush-5pc-plum',
        label: 'ست ۵ عددی · کیف مخملی زرشکی',
        colorName: 'آلویی و رزگلد',
        colorHex: '#5d2b4c',
        optionGroupLabel: 'تعداد اقلام',
        optionValue: '۵ براش + کیف مخملی',
        price: 620000,
        stock: 13,
        image: makeupBrushesSvg,
      },
    ],
    specs: [
      { label: 'اقلام بسته', value: 'براش پودر، رژگونه، کانتور، سایه چشم و لب' },
      { label: 'جنس الیاف', value: 'میکروفایبر مصنوعی نرم و بدون ریزش' },
      { label: 'کیف همراه', value: 'کیف مخملی مسافرتی دکمه‌دار' },
    ],
    faqs: [
      {
        question: 'نحوه شست‌وشوی براش‌ها چگونه است؟',
        answer: 'با شامپو بچه یا شوینده ملایم در آب ولرم بشویید و به‌صورت افقی روی حوله خشک کنید.',
      },
    ],
  },
  {
    id: 'parnyan-lip-care-duo',
    title: 'پک دوعددی بالم لب مغذی و تینت مراقبتی پرنیان',
    englishModel: 'Lip Care Balm & Sheer Tint Duo',
    brandName: 'Parnyan Care',
    categoryId: 'personalcare',
    categoryLabel: 'بهداشتی و مراقبت فردی',
    image: lipBalmDuoSvg,
    gallery: [lipBalmDuoSvg, velvetLipstickImg],
    hasVariants: true,
    shortDescription:
      'بالم ترمیم‌کننده لب به همراه تینت مایع ملایم با عصاره شی‌باتر برای طراوت و رنگ طبیعی روزانه.',
    fullDescription:
      'این پک دوعددی ترکیب مراقبت و زیبایی روزانه است؛ بالم لب خشکی و ترک‌های سطحی را تسکین می‌دهد و تینت سبک رنگی طبیعی و شاداب به لب و گونه می‌بخشد.',
    variants: [
      {
        id: 'duo-berry-honey',
        label: 'رایحه توت‌فرنگی و عسل',
        colorName: 'صورتی توت‌فرنگی',
        colorHex: '#d9487b',
        optionGroupLabel: 'رایحه و تناژ',
        optionValue: 'توت‌فرنگی + عسل (۲ عدد)',
        price: 340000,
        originalPrice: 410000,
        stock: 17,
        image: lipBalmDuoSvg,
      },
      {
        id: 'duo-peach-vanilla',
        label: 'رایحه هلو و وانیل',
        colorName: 'مرجانی هلویی',
        colorHex: '#e87e70',
        optionGroupLabel: 'رایحه و تناژ',
        optionValue: 'هلو + وانیل (۲ عدد)',
        price: 340000,
        stock: 9,
        image: lipBalmDuoSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پک بهداشتی و مراقبت روزانه لب' },
      { label: 'ترکیبات نرم‌کننده نمونه', value: 'شی‌باتر، روغن بادام شیرین، ویتامین E' },
      { label: 'تعداد در پک', value: '۱ عدد بالم لب + ۱ عدد تینت مایع' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
