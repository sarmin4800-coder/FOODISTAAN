export type DietaryType = 'veg' | 'non-veg';

export interface DishItem {
  id: string;
  name: string;
  price: number;
  cuisine: string;
  dietary: DietaryType;
  description: string;
  imageSrc?: string;
  imageAlt: string;
  isIllustratedPlate?: boolean;
}

export interface WhyChooseUsItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  cuisineTag: string;
  imageSrc: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  occasion: string;
  rating: number;
  quote: string;
}

export const RESTAURANT_INFO = {
  brand: 'FOODISTAAN RESTRO',
  tagline: 'Swad Jo Dil Jeet Le',
  heroSubtitle:
    "Ahmedabad's Best Multi Cuisine Family Fine Dine Restaurant - Indian, Chinese, Italian, Continental & Tandoor",
  address:
    'FOODISTAAN RESTRO, Near Relief Cinema Complex, Beside Hotel Kamran Palace, GPO Road (Salapose Road), Ahmedabad - 380001',
  shortAddress:
    'Near Relief Cinema Complex, Beside Hotel Kamran Palace, GPO Road (Salapose Road), Ahmedabad - 380001',
  timings: '11:30 AM to 11:30 PM',
  daysOpen: 'Open All 7 Days',
  phoneDisplay: '+91 78780 01166',
  mobileDisplay: '+91 80000 21111',
  whatsappNumber: '917878001166',
  email: 'reservations@foodistaanrestro.in',
};

export const HERO_IMAGE = '/src/assets/images/hero_royal_thali_1796137037109.jpg';

export const SPECIAL_MENU: DishItem[] = [
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    price: 280,
    cuisine: 'North Indian',
    dietary: 'veg',
    description:
      'Velvety tomato-cashew makhani gravy simmered with soft malai paneer cubes, cultured white butter, and roasted kasuri methi.',
    imageSrc: '/src/assets/images/dish_paneer_butter_masala_1796137036275.jpg',
    imageAlt: 'Paneer Butter Masala served in a hammered copper handi with butter naan',
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    price: 380,
    cuisine: 'Mughlai Classic',
    dietary: 'non-veg',
    description:
      'Char-grilled tandoori chicken tikka folded into a rich spiced heirloom tomato reduction finished with fresh cream.',
    imageSrc: '/src/assets/images/dish_butter_chicken_1796137037181.jpg',
    imageAlt: 'Authentic Butter Chicken in handcrafted dark ceramic bowl',
  },
  {
    id: 'veg-biryani',
    name: 'Veg Biryani',
    price: 250,
    cuisine: 'Awadhi Dum',
    dietary: 'veg',
    description:
      'Long-grain aged basmati slow-cooked under pastry seal with saffron milk, roasted cashews, mint, and crisp birista.',
    imageSrc: '/src/assets/images/dish_veg_biryani_1796137038891.jpg',
    imageAlt: 'Saffron Veg Dum Biryani in brass lagan pot with boondi raita',
  },
  {
    id: 'hakka-noodles',
    name: 'Hakka Noodles',
    price: 220,
    cuisine: 'Indo-Chinese',
    dietary: 'veg',
    description:
      'High-flame wok-tossed artisanal noodles with crisp julienned bell peppers, spring scallions, toasted sesame, and house chili oil.',
    imageSrc: '/src/assets/images/dish_hakka_noodles_1796137038511.jpg',
    imageAlt: 'Steaming Veg Hakka Noodles in matte black bowl with chopsticks',
  },
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    price: 299,
    cuisine: 'Wood-Fired Italian',
    dietary: 'veg',
    description:
      'Hand-stretched 48-hour sourdough crust topped with crushed San Marzano tomatoes, fresh mozzarella di bufala, basil, and cold-pressed olive oil.',
    imageAlt: 'Stone-baked Margherita Pizza with melted mozzarella and fresh basil leaves',
    isIllustratedPlate: true,
  },
  {
    id: 'tandoori-platter',
    name: 'Tandoori Platter',
    price: 499,
    cuisine: 'Royal Tandoor',
    dietary: 'non-veg',
    description:
      'Chef-curated cast-iron sizzler featuring smoky chicken tikka, spiced seekh kebab, charred prawns, and malai paneer tikka with mint chutney.',
    imageSrc: '/src/assets/images/dish_tandoori_platter_1796137039374.jpg',
    imageAlt: 'Sizzling Royal Tandoori Platter on cast iron skillet with mint chutney',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'family-seating',
    number: '01',
    title: 'Family Seating',
    subtitle: 'Plush Royal Booths & Private Alcoves',
    description:
      'Thoughtfully spaced velvet banquettes and acoustic family tables designed for multi-generational dinners, anniversaries, and weekend celebrations.',
  },
  {
    id: 'multi-cuisine',
    number: '02',
    title: 'Multi Cuisine',
    subtitle: '5 Authentic Culinary Kitchens',
    description:
      'Indian, Chinese, Italian, Continental, and live charcoal Tandoor crafted by specialist chefs with dedicated Pure Veg & Non-Veg prep zones.',
  },
  {
    id: 'quick-service',
    number: '03',
    title: 'Quick Service',
    subtitle: 'Attentive Courteous Hospitality',
    description:
      'Streamlined table-side service ensures piping-hot courses arrive gracefully on schedule, whether for an unhurried feast or weekday lunch.',
  },
  {
    id: 'best-taste',
    number: '04',
    title: 'Best Taste',
    subtitle: 'Heirloom Spices & Fresh Produce',
    description:
      'Small-batch hand-roasted masalas, farm-fresh dairy, and zero artificial shortcuts deliver unmistakable depth in every signature dish.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-thali',
    title: 'The Royal Maharaja Thali',
    cuisineTag: 'Signature Indian Feast',
    imageSrc: '/src/assets/images/hero_royal_thali_1796137037109.jpg',
    imageAlt: 'Royal Indian Maharaja Thali served on ornate brass platter with candlelight',
  },
  {
    id: 'gal-paneer',
    title: 'Handi Paneer Butter Masala',
    cuisineTag: 'Pure Veg Heritage',
    imageSrc: '/src/assets/images/dish_paneer_butter_masala_1796137036275.jpg',
    imageAlt: 'Creamy Paneer Butter Masala with charred garlic butter naan',
  },
  {
    id: 'gal-butter-chicken',
    title: 'Velvety Murgh Makhani',
    cuisineTag: 'Mughlai Kitchen',
    imageSrc: '/src/assets/images/dish_butter_chicken_1796137037181.jpg',
    imageAlt: 'Rich Butter Chicken garnished with cream and coriander',
  },
  {
    id: 'gal-biryani',
    title: 'Awadhi Saffron Veg Biryani',
    cuisineTag: 'Slow Dum Craft',
    imageSrc: '/src/assets/images/dish_veg_biryani_1796137038891.jpg',
    imageAlt: 'Saffron Veg Biryani sealed in hammered brass pot',
  },
  {
    id: 'gal-noodles',
    title: 'Wok-Fired Hakka Noodles',
    cuisineTag: 'Indo-Chinese Wok',
    imageSrc: '/src/assets/images/dish_hakka_noodles_1796137038511.jpg',
    imageAlt: 'Steaming Hakka Noodles with crisp vegetables and sesame',
  },
  {
    id: 'gal-tandoor',
    title: 'Cast-Iron Tandoori Platter',
    cuisineTag: 'Charcoal Grill',
    imageSrc: '/src/assets/images/dish_tandoori_platter_1796137039374.jpg',
    imageAlt: 'Smoky Tandoori Platter on sizzling cast iron board',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'Meera & Rajesh Patel',
    location: 'Satellite, Ahmedabad',
    occasion: 'Family Anniversary Dinner · Table of 12',
    rating: 5,
    quote:
      'Rarely do we find a fine-dine restaurant in Ahmedabad where grandparents love the Paneer Butter Masala and the kids finish every slice of Margherita Pizza. Separate pure-veg prep gave our whole family complete peace of mind.',
  },
  {
    id: 'rev-2',
    name: 'Kabir Desai',
    location: 'Prahlad Nagar, Ahmedabad',
    occasion: 'Weekend Celebration · 6 Guests',
    rating: 5,
    quote:
      'The Tandoori Platter arrived sizzling with unmistakable charcoal aroma, and the Butter Chicken is among the finest in the city. Warm maroon-and-gold ambience paired with genuinely prompt table service.',
  },
  {
    id: 'rev-3',
    name: 'Ananya Shah',
    location: 'Navrangpura, Ahmedabad',
    occasion: 'Corporate & Family Lunch',
    rating: 5,
    quote:
      'From the saffron-kissed Veg Biryani to crisp wok-tossed Hakka Noodles, every cuisine feels thoughtfully executed rather than an afterthought. Immaculate hygiene and gracious hospitality from arrival to dessert.',
  },
];
