export type DishCategory = 'burgers' | 'chicken' | 'sides' | 'drinks';

export interface DishItem {
  code: string;
  name: string;
  price: number;
  prepMinutes: number;
  category: DishCategory;
  description: string;
  image: string;
  isFeaturedSet?: boolean;
}

export interface CategoryOption {
  id: 'all' | DishCategory;
  label: string;
}

export const HERO_COMMANDS: string[] = [
  'zineddine.craft("Wagyu Smash", { oakSmoke: true })',
  'zineddine.reserve({ zone: "Open Kitchen", time: "21:30" })',
  'zineddine.glaze("Saffron Crispy", { truffle: "black" })',
];

export const SIGNATURE_HERO_DISH: DishItem = {
  code: 'ZN-00',
  name: 'دبل واغيو ترافل سماش',
  price: 92,
  prepMinutes: 8,
  category: 'burgers',
  description: 'برغر واغيو سماش مزدوج مع جبن كومتي المعتق وصلصة الكمأة.',
  image: '/src/assets/images/hero_wagyu_burger_1797583691050.jpg',
};

export const INTERIOR_DINING_IMAGE = '/src/assets/images/interior_dining_1797583694087.jpg';

export const MENU_CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'الكل' },
  { id: 'burgers', label: 'برغر الواغيو' },
  { id: 'chicken', label: 'دجاج كريسبي' },
  { id: 'sides', label: 'مقبلات الكمأة' },
  { id: 'drinks', label: 'مشروبات مميزة' },
];

export const MENU_DISHES: DishItem[] = [
  {
    code: 'ZN-01',
    name: 'واغيو سماش كلاسيك',
    price: 85,
    prepMinutes: 7,
    category: 'burgers',
    description: 'شريحتا واغيو مشويتان على الصاج مع جبن كومتي المعتق وصلصة الفلفل المدخن.',
    image: '/src/assets/images/dish_truffle_burger_1797583691579.jpg',
  },
  {
    code: 'ZN-02',
    name: 'كريسبي الزعفران والعسل',
    price: 68,
    prepMinutes: 8,
    category: 'chicken',
    description: 'صدر دجاج مقرمش متبل باللبن والزعفران مع جليز العسل الحار وسلطة الملفوف.',
    image: '/src/assets/images/dish_crispy_chicken_1797583692499.jpg',
  },
  {
    code: 'ZN-03',
    name: 'ترافل فرايز المقرمشة',
    price: 42,
    prepMinutes: 5,
    category: 'sides',
    description: 'بطاطس مقلية ثلاثية الطهي مع مبشور الكمأة السوداء وجبن البارميزان المعتق.',
    image: '/src/assets/images/dish_truffle_fries_1797583692565.jpg',
  },
  {
    code: 'ZN-04',
    name: 'زين الدين بلاك أنغوس',
    price: 96,
    prepMinutes: 9,
    category: 'burgers',
    description: 'لحم أنغوس معتق 28 يوماً مع البصل المكرمل، جبن الغرويير، وخبز البريوش المحمص.',
    image: '/src/assets/images/hero_wagyu_burger_1797583691050.jpg',
  },
  {
    code: 'ZN-05',
    name: 'موكتيل الكركديه المدخن',
    price: 34,
    prepMinutes: 3,
    category: 'drinks',
    description: 'مزيج الكركديه البارد والبرتقال الأحمر مع رذاذ الدخان العطري والثلج الكريستالي.',
    image: '/src/assets/images/dish_signature_drink_1797583692992.jpg',
  },
  {
    code: 'ZN-06',
    name: 'بوكس تجربة الشيف',
    price: 145,
    prepMinutes: 10,
    category: 'burgers',
    description: 'برغر واغيو سماش + ترافل فرايز + موكتيل الكركديه بتغليف حراري فاخر.',
    image: '/src/assets/images/dish_truffle_fries_1797583692565.jpg',
    isFeaturedSet: true,
  },
];

export const GUEST_COUNT_OPTIONS = [
  { value: '2', label: '2 ضيوف' },
  { value: '4', label: '4 ضيوف' },
  { value: '6', label: '6 ضيوف' },
  { value: '8+', label: '8+ ضيوف' },
];

export const TIME_SLOT_OPTIONS = [
  { value: '20:00', label: '8:00 م' },
  { value: '21:30', label: '9:30 م' },
  { value: '23:00', label: '11:00 م' },
];

export const TRUFFLE_BOOST_PRICE = 18;
