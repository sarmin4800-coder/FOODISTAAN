import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface BookingModalProps {
  isOpen: boolean;
  initialDish?: string;
  onClose: () => void;
}

const TIME_SLOTS = [
  '11:30 AM',
  '12:30 PM',
  '1:30 PM',
  '2:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
  '10:30 PM',
  '11:00 PM',
];

export function BookingModal({ isOpen, initialDish, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('4');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('8:00 PM');
  const [seatingPreference, setSeatingPreference] = useState('Pure Veg Family Section');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialDish) {
      setNotes(`Special Dish Request: ${initialDish}`);
    }
  }, [initialDish]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    const refCode = `FDR-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(refCode);
  };

  const handleResetAndClose = () => {
    setConfirmedRef(null);
    setError('');
    onClose();
  };

  const whatsappText = encodeURIComponent(
    `Namaste FOODISTAAN RESTRO! I would like to confirm a table booking:\n` +
      `• Name: ${name || 'Guest'}\n` +
      `• Phone: ${phone || 'Provided'}\n` +
      `• Guests: ${guests}\n` +
      `• Date: ${date} at ${timeSlot}\n` +
      `• Seating: ${seatingPreference}` +
      (notes ? `\n• Notes: ${notes}` : '')
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-[#150C0E] border border-[#D4AF37]/30 rounded-xl p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close reservation dialog"
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center rounded-md text-[#C2B4A3] hover:text-[#F5EFE6] hover:bg-[#2A0A12] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmedRef ? (
          <div className="py-4 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#2A0A12] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#D4AF37] font-semibold">
                Table Request Received · {confirmedRef}
              </p>
              <h3 id="booking-modal-title" className="font-serif text-3xl text-[#F5EFE6] mt-2">
                We Look Forward to Hosting You
              </h3>
              <p className="text-sm text-[#C2B4A3] mt-2 leading-relaxed">
                Reserved for <span className="text-[#F5EFE6] font-medium">{name}</span> ({guests}{' '}
                guests) on <span className="text-[#F5EFE6] font-medium tabular-nums">{date}</span>{' '}
                at <span className="text-[#F5EFE6] font-medium tabular-nums">{timeSlot}</span> in
                our <span className="text-[#F5EFE6] font-medium">{seatingPreference}</span>.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#25D366] hover:bg-[#1ebe5d] text-[#081C0E] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send via WhatsApp
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="flex-1 py-3 px-4 rounded-md border border-[#D4AF37]/30 text-[#F5EFE6] hover:bg-[#2A0A12] text-sm font-medium transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs tracking-widest uppercase text-[#D4AF37] font-medium">
              FOODISTAAN RESTRO · Ahmedabad
            </p>
            <h3 id="booking-modal-title" className="font-serif text-3xl text-[#F5EFE6] mt-1">
              Reserve Your Family Table
            </h3>
            <p className="text-sm text-[#C2B4A3] mt-1">
              Open daily {RESTAURANT_INFO.timings}. Instant confirmation for family & group dining.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-md bg-[#4C1220]/70 border border-[#D4AF37]/30 text-xs text-[#F5EFE6]"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-medium text-[#C2B4A3] mb-1.5">
                    Guest Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Patel"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] placeholder:text-[#C2B4A3]/45 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-medium text-[#C2B4A3] mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 78780 01166"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] placeholder:text-[#C2B4A3]/45 tabular-nums focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="modal-guests" className="block text-xs font-medium text-[#C2B4A3] mb-1.5">
                    Guests
                  </label>
                  <select
                    id="modal-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] tabular-nums focus:outline-none focus:border-[#D4AF37]"
                  >
                    {['2', '4', '6', '8', '10', '12+ Family Group'].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt} {opt.includes('Group') ? '' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-date" className="block text-xs font-medium text-[#C2B4A3] mb-1.5">
                    Date
                  </label>
                  <input
                    id="modal-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] tabular-nums focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label htmlFor="modal-time" className="block text-xs font-medium text-[#C2B4A3] mb-1.5">
                    Time Slot
                  </label>
                  <select
                    id="modal-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] tabular-nums focus:outline-none focus:border-[#D4AF37]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="modal-seating" className="block text-xs font-medium text-[#C2B4A3] mb-1.5">
                  Dining Section Preference
                </label>
                <select
                  id="modal-seating"
                  value={seatingPreference}
                  onChange={(e) => setSeatingPreference(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Pure Veg Family Section">Pure Veg Family Section</option>
                  <option value="Multi-Cuisine Main Lounge">Multi-Cuisine Main Lounge</option>
                  <option value="Private Celebration Booth">Private Celebration Booth</option>
                </select>
              </div>

              <div>
                <label htmlFor="modal-notes" className="block text-xs font-medium text-[#C2B4A3] mb-1.5">
                  Special Requests (Optional)
                </label>
                <input
                  id="modal-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Jain preparation, birthday cake table, high chair..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0809] border border-[#D4AF37]/25 text-sm text-[#F5EFE6] placeholder:text-[#C2B4A3]/45 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 rounded-md bg-[#D4AF37] hover:bg-[#E6C766] text-[#0B0809] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Confirm Reservation
                </button>
                <a
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md border border-[#25D366]/50 text-[#F5EFE6] hover:bg-[#25D366]/15 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  Book on WhatsApp
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
