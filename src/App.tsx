import {
  Award,
  CheckCircle2,
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { Header } from './components/Header';
import { MargheritaPlateArt } from './components/MargheritaPlateArt';
import { ResilientImage } from './components/ResilientImage';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import {
  DietaryType,
  GALLERY_ITEMS,
  HERO_IMAGE,
  RESTAURANT_INFO,
  SPECIAL_MENU,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from './data/restaurantData';

function DietaryMark({ type }: { type: DietaryType }) {
  const isVeg = type === 'veg';
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide">
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center w-3.5 h-3.5 border ${
          isVeg ? 'border-emerald-500' : 'border-rose-500'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isVeg ? 'bg-emerald-500' : 'bg-rose-500'
          }`}
        />
      </span>
      <span className={isVeg ? 'text-emerald-300' : 'text-rose-300'}>
        {isVeg ? 'Pure Veg' : 'Non-Veg'}
      </span>
    </span>
  );
}

export default function App() {
  const [menuFilter, setMenuFilter] = useState<'all' | DietaryType>('all');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedDishForBooking, setSelectedDishForBooking] = useState<string | undefined>(
    undefined
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Inline Visit Us form state
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitGuests, setVisitGuests] = useState('4');
  const [visitTime, setVisitTime] = useState('8:00 PM');
  const [visitError, setVisitError] = useState('');
  const [visitConfirmed, setVisitConfirmed] = useState(false);

  const filteredDishes =
    menuFilter === 'all'
      ? SPECIAL_MENU
      : SPECIAL_MENU.filter((dish) => dish.dietary === menuFilter);

  const openBookingWithDish = (dishName?: string) => {
    setSelectedDishForBooking(dishName);
    setBookingModalOpen(true);
  };

  const handleVisitFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = visitPhone.replace(/\D/g, '');
    if (visitName.trim().length < 2) {
      setVisitError('Please enter your name.');
      return;
    }
    if (cleaned.length < 10) {
      setVisitError('Please enter a valid 10-digit phone number.');
      return;
    }
    setVisitError('');
    setVisitConfirmed(true);
  };

  const whyIcons = [Users, UtensilsCrossed, Clock, Award];

  return (
    <div className="min-h-screen bg-[#0B0809] text-[#F5EFE6] flex flex-col">
      {/* 1. Top Header */}
      <Header onOpenBooking={() => openBookingWithDish()} />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section
          id="home"
          className="relative min-h-[84vh] flex items-center border-b border-[#D4AF37]/20 overflow-hidden"
        >
          {/* Full-bleed Indian Royal Thali Photography */}
          <div className="absolute inset-0">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Grand Royal Indian Maharaja Thali served on brass platter in candlelight"
              fallbackLabel="Royal Indian Maharaja Thali"
              className="w-full h-full object-cover object-center"
            />
            {/* Measured Contrast Scrim for >= 4.5:1 WCAG AA readability */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(11,8,9,0.94) 0%, rgba(21,12,14,0.82) 48%, rgba(42,10,18,0.52) 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(11,8,9,0.35) 0%, transparent 35%, rgba(11,8,9,0.92) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#D4AF37] font-medium mb-4">
                Ahmedabad, Gujarat · Royal Family Fine Dining
              </p>

              <h1
                className="font-serif font-semibold text-[#F5EFE6] leading-[1.08] tracking-tight"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4.35rem)',
                  textWrap: 'balance',
                }}
              >
                {RESTAURANT_INFO.tagline}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#E4D8C8] leading-relaxed max-w-xl">
                {RESTAURANT_INFO.heroSubtitle}
              </p>

              {/* Two Primary Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-md border border-[#D4AF37]/60 bg-[#150C0E]/75 hover:bg-[#2A0A12] text-[#F5EFE6] text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors duration-200 whitespace-nowrap"
                >
                  View Menu
                </a>
                <button
                  type="button"
                  onClick={() => openBookingWithDish()}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-md bg-[#D4AF37] hover:bg-[#E6C766] text-[#0B0809] text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  Book A Table
                </button>
              </div>

              {/* Clean Unboxed Metadata Strip */}
              <div className="mt-10 pt-6 border-t border-[#D4AF37]/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#C2B4A3]">
                <span>Pure Veg &amp; Non-Veg Kitchens</span>
                <span aria-hidden="true" className="text-[#D4AF37]/60">
                  ·
                </span>
                <span className="tabular-nums">Daily {RESTAURANT_INFO.timings}</span>
                <span aria-hidden="true" className="text-[#D4AF37]/60">
                  ·
                </span>
                <span>GPO Road (Salapose Road)</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. About Section */}
        <section id="about" className="py-20 sm:py-24 bg-[#10090B] border-b border-[#D4AF37]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              {/* Editorial Story */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 flex flex-col justify-center"
              >
                <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium">
                  Our Heritage &amp; Craft
                </p>
                <h2
                  className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5EFE6] mt-3 leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  A Royal Gathering Table Built for Ahmedabad Families
                </h2>
                <p className="mt-5 text-[#D2C5B4] text-base leading-relaxed max-w-2xl">
                  At FOODISTAAN RESTRO, every evening begins with warm brass hospitality, the aroma
                  of slow-roasted spices, and recipes crafted to bring three generations around a
                  single table. Whether your family craves creamy North Indian handis, smoky
                  charcoal tandoor platters, wok-fired Indo-Chinese, or wood-fired Italian classics,
                  every dish is prepared fresh to order.
                </p>
                <p className="mt-4 text-[#C2B4A3] text-base leading-relaxed max-w-2xl">
                  We honour Ahmedabad&apos;s dining traditions with strictly segregated culinary
                  stations, dedicated utensils for Pure Veg and Non-Veg preparations, plush private
                  family seating booths, and transparent hotel-grade kitchen hygiene.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#D4AF37]/20">
                  <div>
                    <div className="flex items-center gap-2 text-[#D4AF37]">
                      <Flame className="w-4 h-4 shrink-0" />
                      <h3 className="font-serif text-xl text-[#F5EFE6]">Pure Veg &amp; Non-Veg</h3>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#C2B4A3] leading-relaxed">
                      Dedicated vegetarian &amp; non-vegetarian prep lines with separate cookware.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[#D4AF37]">
                      <Users className="w-4 h-4 shrink-0" />
                      <h3 className="font-serif text-xl text-[#F5EFE6]">Family Seating</h3>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#C2B4A3] leading-relaxed">
                      Spacious maroon velvet booths &amp; quiet tables for 4 to 20+ family guests.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[#D4AF37]">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <h3 className="font-serif text-xl text-[#F5EFE6]">Certified Hygiene</h3>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#C2B4A3] leading-relaxed">
                      RO-purified culinary prep, sanitized serviceware, and daily fresh sourcing.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Balanced Visual Carrier */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 relative min-h-[340px] lg:min-h-full rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-[#150C0E]"
              >
                <ResilientImage
                  src="/src/assets/images/dish_veg_biryani_1796137038891.jpg"
                  alt="Slow-cooked Saffron Veg Dum Biryani in hammered brass pot"
                  fallbackLabel="Awadhi Saffron Dum Craft"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0809]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs tracking-widest uppercase text-[#D4AF37] font-medium">
                    Royal Kitchen Standard
                  </p>
                  <p className="font-serif text-2xl text-[#F5EFE6] mt-1">
                    Separate Veg &amp; Non-Veg Culinary Brigades
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. Our Special Menu Section */}
        <section id="menu" className="py-20 sm:py-24 bg-[#0B0809] border-b border-[#D4AF37]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium">
                  Chef&apos;s Signature Selections
                </p>
                <h2
                  className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5EFE6] mt-2"
                  style={{ textWrap: 'balance' }}
                >
                  Our Special Menu
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#C2B4A3]">
                  Six guest-favourite creations across Indian, Tandoor, Indo-Chinese, and Italian
                  kitchens.
                </p>
              </div>

              {/* Interactive Dietary Filter Controls */}
              <div
                role="group"
                aria-label="Filter special menu by dietary preference"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#150C0E] border border-[#D4AF37]/20 self-start md:self-auto"
              >
                {[
                  { key: 'all' as const, label: 'All Dishes (6)' },
                  { key: 'veg' as const, label: 'Pure Veg (4)' },
                  { key: 'non-veg' as const, label: 'Non-Veg (2)' },
                ].map((tab) => {
                  const active = menuFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setMenuFilter(tab.key)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37] text-[#0B0809]'
                          : 'text-[#C2B4A3] hover:text-[#F5EFE6]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6 Dish Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredDishes.map((dish, idx) => (
                <motion.article
                  key={dish.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col bg-[#150C0E] border border-[#D4AF37]/20 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/45"
                >
                  {/* Uniform 4:3 Media Frame */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#10090B]">
                    {dish.isIllustratedPlate ? (
                      <MargheritaPlateArt />
                    ) : (
                      <ResilientImage
                        src={dish.imageSrc}
                        alt={dish.imageAlt}
                        fallbackLabel={dish.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    {/* Unboxed Metadata Row */}
                    <div className="flex items-center justify-between gap-3">
                      <DietaryMark type={dish.dietary} />
                      <span className="text-xs text-[#C2B4A3] tracking-wide">{dish.cuisine}</span>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6]">
                        {dish.name}
                      </h3>
                      <span className="font-sans text-lg font-semibold text-[#D4AF37] tabular-nums whitespace-nowrap shrink-0">
                        Rs {dish.price}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm text-[#C2B4A3] leading-relaxed flex-1">
                      {dish.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between">
                      <span className="text-xs text-[#C2B4A3]/80">Freshly prepared to order</span>
                      <button
                        type="button"
                        onClick={() => openBookingWithDish(dish.name)}
                        className="text-xs font-semibold tracking-wider uppercase text-[#D4AF37] hover:text-[#E6C766] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Reserve Table →
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Why Choose Us */}
        <section className="py-20 sm:py-24 bg-[#180B10] border-b border-[#D4AF37]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium">
                The Foodistaan Promise
              </p>
              <h2
                className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5EFE6] mt-2"
                style={{ textWrap: 'balance' }}
              >
                Why Ahmedabad Families Choose Us
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_US.map((item, idx) => {
                const Icon = whyIcons[idx] || Sparkles;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="bg-[#0F090B] border border-[#D4AF37]/20 rounded-xl p-6 flex flex-col justify-between hover:border-[#D4AF37]/45 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-lg bg-[#2A0A12] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-serif text-lg text-[#D4AF37]/70 tabular-nums">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl text-[#F5EFE6] font-semibold">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#D4AF37] mt-1 font-medium">{item.subtitle}</p>
                      <p className="mt-3 text-sm text-[#C2B4A3] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Gallery Section */}
        <section id="gallery" className="py-20 sm:py-24 bg-[#0B0809] border-b border-[#D4AF37]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium">
                  Culinary Showcase
                </p>
                <h2
                  className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5EFE6] mt-2"
                  style={{ textWrap: 'balance' }}
                >
                  From Our Royal Kitchens
                </h2>
              </div>
              <p className="text-sm text-[#C2B4A3]">
                Select any dish photograph to inspect full presentation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4AF37]/20 bg-[#150C0E] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <ResilientImage
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0809]/90 via-[#0B0809]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-[11px] tracking-widest uppercase text-[#D4AF37]">
                      {item.cuisineTag}
                    </p>
                    <p className="font-serif text-xl sm:text-2xl text-[#F5EFE6] mt-0.5">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Testimonials */}
        <section className="py-20 sm:py-24 bg-[#140A0D] border-b border-[#D4AF37]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium">
                Guest Voices
              </p>
              <h2
                className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5EFE6] mt-2"
                style={{ textWrap: 'balance' }}
              >
                Cherished by Families Across Ahmedabad
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              {TESTIMONIALS.map((review, idx) => (
                <motion.blockquote
                  key={review.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-[#0B0809] border border-[#D4AF37]/20 rounded-xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#D4AF37] mb-4"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-base text-[#E4D8C8] leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="mt-6 pt-5 border-t border-[#D4AF37]/15">
                    <p className="font-serif text-xl text-[#F5EFE6] font-semibold">
                      {review.name}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#C2B4A3]">
                      <span>{review.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{review.occasion}</span>
                    </div>
                  </footer>
                </motion.blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Visit Us Section */}
        <section id="contact" className="py-20 sm:py-24 bg-[#0B0809]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Location & Hours Details */}
              <div className="lg:col-span-6 bg-[#150C0E] border border-[#D4AF37]/25 rounded-xl p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium">
                    Visit Us in Ahmedabad
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#F5EFE6] mt-2">
                    Dine With Your Family Tonight
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#C2B4A3] leading-relaxed">
                    Convenient valet parking, wheelchair-accessible family dining hall, and
                    dedicated banquet space for birthday and anniversary gatherings.
                  </p>

                  <dl className="mt-8 space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#2A0A12] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-[#D4AF37] font-medium">
                          Address
                        </dt>
                        <dd className="text-sm sm:text-base text-[#F5EFE6] mt-1 leading-relaxed">
                          {RESTAURANT_INFO.address}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#2A0A12] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-[#D4AF37] font-medium">
                          Dining Hours
                        </dt>
                        <dd className="text-sm sm:text-base text-[#F5EFE6] mt-1 tabular-nums">
                          {RESTAURANT_INFO.timings}
                        </dd>
                        <dd className="text-xs text-[#C2B4A3] mt-0.5">
                          {RESTAURANT_INFO.daysOpen}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#2A0A12] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-[#D4AF37] font-medium">
                          Reservation Desk
                        </dt>
                        <dd className="text-sm sm:text-base text-[#F5EFE6] mt-1 tabular-nums">
                          <a
                            href={`tel:${RESTAURANT_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                            className="hover:text-[#D4AF37] transition-colors"
                          >
                            {RESTAURANT_INFO.phoneDisplay}
                          </a>
                          <span className="mx-2 text-[#C2B4A3]">/</span>
                          <a
                            href={`tel:${RESTAURANT_INFO.mobileDisplay.replace(/\s+/g, '')}`}
                            className="hover:text-[#D4AF37] transition-colors"
                          >
                            {RESTAURANT_INFO.mobileDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 pt-6 border-t border-[#D4AF37]/20 flex flex-wrap gap-3">
                  <a
                    href={`tel:${RESTAURANT_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#D4AF37]/40 text-xs font-semibold tracking-wider uppercase text-[#F5EFE6] hover:bg-[#2A0A12] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#D4AF37]" />
                    Call Desk
                  </a>
                  <a
                    href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                      'Namaste FOODISTAAN RESTRO! I would like to inquire about table availability.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#25D366] hover:bg-[#1ebe5d] text-xs font-semibold tracking-wider uppercase text-[#062111] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Booking
                  </a>
                </div>
              </div>

              {/* Inline Table Reservation Card */}
              <div className="lg:col-span-6 bg-[#150C0E] border border-[#D4AF37]/25 rounded-xl p-7 sm:p-10 flex flex-col justify-center">
                {visitConfirmed ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-[#2A0A12] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-serif text-3xl text-[#F5EFE6]">
                      Reservation Request Confirmed
                    </h3>
                    <p className="text-sm text-[#C2B4A3] max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="text-[#F5EFE6] font-medium">{visitName}</span>.
                      Your request for{' '}
                      <span className="text-[#F5EFE6] font-medium">{visitGuests} guests</span> at{' '}
                      <span className="text-[#F5EFE6] font-medium tabular-nums">{visitTime}</span>{' '}
                      has been logged. Our host desk will confirm shortly.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setVisitConfirmed(false);
                          setVisitName('');
                          setVisitPhone('');
                        }}
                        className="px-6 py-2.5 rounded-md border border-[#D4AF37]/40 text-xs font-semibold tracking-wider uppercase text-[#D4AF37] hover:bg-[#2A0A12] transition-colors cursor-pointer"
                      >
                        Make Another Booking
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium">
                      Quick Table Request
                    </p>
                    <h3 className="font-serif text-3xl text-[#F5EFE6] mt-1">
                      Book A Table Directly
                    </h3>
                    <p className="text-sm text-[#C2B4A3] mt-1">
                      Reserve your family booth in under 30 seconds.
                    </p>

                    <form onSubmit={handleVisitFormSubmit} className="mt-6 space-y-4">
                      {visitError && (
                        <div
                          role="alert"
                          className="p-3 rounded-md bg-[#4C1220]/75 border border-[#D4AF37]/30 text-xs text-[#F5EFE6]"
                        >
                          {visitError}
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="visit-name"
                          className="block text-xs font-medium text-[#C2B4A3] mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="visit-name"
                          type="text"
                          required
                          value={visitName}
                          onChange={(e) => setVisitName(e.target.value)}
                          placeholder="e.g. Meera Patel"
                          className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] placeholder:text-[#C2B4A3]/45 focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="visit-phone"
                          className="block text-xs font-medium text-[#C2B4A3] mb-1.5"
                        >
                          Phone Number
                        </label>
                        <input
                          id="visit-phone"
                          type="tel"
                          required
                          value={visitPhone}
                          onChange={(e) => setVisitPhone(e.target.value)}
                          placeholder="+91 78780 01166"
                          className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] placeholder:text-[#C2B4A3]/45 tabular-nums focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="visit-guests"
                            className="block text-xs font-medium text-[#C2B4A3] mb-1.5"
                          >
                            Party Size
                          </label>
                          <select
                            id="visit-guests"
                            value={visitGuests}
                            onChange={(e) => setVisitGuests(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] tabular-nums focus:outline-none focus:border-[#D4AF37]"
                          >
                            {['2', '4', '6', '8', '10', '12+'].map((count) => (
                              <option key={count} value={count}>
                                {count} Guests
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="visit-time"
                            className="block text-xs font-medium text-[#C2B4A3] mb-1.5"
                          >
                            Preferred Time
                          </label>
                          <select
                            id="visit-time"
                            value={visitTime}
                            onChange={(e) => setVisitTime(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] tabular-nums focus:outline-none focus:border-[#D4AF37]"
                          >
                            {[
                              '11:30 AM',
                              '12:30 PM',
                              '1:30 PM',
                              '7:30 PM',
                              '8:00 PM',
                              '8:30 PM',
                              '9:30 PM',
                              '10:30 PM',
                            ].map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-2 py-3.5 px-6 rounded-md bg-[#D4AF37] hover:bg-[#E6C766] text-[#0B0809] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                      >
                        Request Table Booking
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 9. Footer */}
      <footer className="bg-[#080506] border-t border-[#D4AF37]/20 py-12 pb-20 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-[#D4AF37]/15">
            <div>
              <p className="font-serif text-2xl font-semibold tracking-wider text-[#D4AF37]">
                {RESTAURANT_INFO.brand}
              </p>
              <p className="text-sm text-[#C2B4A3] mt-2 max-w-xs leading-relaxed">
                {RESTAURANT_INFO.tagline} — Multi Cuisine Family Fine Dine Restaurant in Ahmedabad,
                Gujarat.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                Explore
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#C2B4A3]">
                <li>
                  <a href="#home" className="hover:text-[#F5EFE6] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-[#F5EFE6] transition-colors">
                    Our Special Menu
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#F5EFE6] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#F5EFE6] transition-colors">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F5EFE6] transition-colors">
                    Visit Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                Hours &amp; Location
              </h4>
              <p className="mt-3 text-sm text-[#F5EFE6] leading-relaxed">
                {RESTAURANT_INFO.address}
              </p>
              <p className="mt-2 text-sm text-[#C2B4A3] tabular-nums">
                {RESTAURANT_INFO.timings} · {RESTAURANT_INFO.daysOpen}
              </p>
              <p className="mt-1.5 text-sm text-[#C2B4A3] tabular-nums">
                <a
                  href={`tel:${RESTAURANT_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
                <span className="mx-2 text-[#D4AF37]/60">/</span>
                <a
                  href={`tel:${RESTAURANT_INFO.mobileDisplay.replace(/\s+/g, '')}`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {RESTAURANT_INFO.mobileDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C2B4A3]/80">
            <p>© {new Date().getFullYear()} FOODISTAAN RESTRO, Ahmedabad. All rights reserved.</p>
            <p>Indian · Chinese · Italian · Continental · Tandoor</p>
          </div>
        </div>
      </footer>

      {/* Green Floating WhatsApp Table Booking Button (Bottom Right) */}
      <WhatsAppFloatingButton />

      {/* Interactive Table Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        initialDish={selectedDishForBooking}
        onClose={() => {
          setBookingModalOpen(false);
          setSelectedDishForBooking(undefined);
        }}
      />

      {/* Interactive Gallery Lightbox */}
      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
