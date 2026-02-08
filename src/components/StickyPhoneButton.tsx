import { Phone } from 'lucide-react';

export function StickyPhoneButton() {
  return (
    <a
      href="tel:7605550300"
      className="fixed bottom-6 right-6 z-50 md:hidden w-14 h-14 rounded-full bg-accent text-accent-foreground shadow-lime flex items-center justify-center hover:scale-110 transition-transform animate-pulse"
      aria-label="Call now"
    >
      <Phone className="w-6 h-6" />
    </a>
  );
}
