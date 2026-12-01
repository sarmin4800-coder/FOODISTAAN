import { RESTAURANT_INFO } from '../data/restaurantData';

export function WhatsAppFloatingButton() {
  const prefilledMessage = encodeURIComponent(
    'Namaste FOODISTAAN RESTRO! I would like to book a family dining table in Ahmedabad.'
  );

  return (
    <a
      href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${prefilledMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book a table on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-[#062111] shadow-lg shadow-black/50 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE6]"
    >
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.906-.125-.453-.141-1.031-.328-1.766-.641-3.078-1.328-5.078-4.438-5.234-4.641-.156-.203-1.25-1.656-1.25-3.156s.781-2.25 1.063-2.563c.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
      </svg>
      <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
        Book Table
      </span>
    </a>
  );
}
