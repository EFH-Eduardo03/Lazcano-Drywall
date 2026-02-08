import { Phone, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function EmergencyCallout() {
  return (
    <section className="py-12 md:py-16 bg-destructive text-destructive-foreground">
      <div className="container-custom mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          {/* Icon & Text */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <div className="w-16 h-16 rounded-full bg-destructive-foreground/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Need Emergency Drywall Repair?
              </h3>
              <p className="text-destructive-foreground/90 text-lg">
                Water damage? Major hole? We respond fast — 24/7 emergency service available.
              </p>
            </div>
          </div>

          {/* CTA */}
          <a href="tel:7605550911" className="flex-shrink-0">
            <Button
              size="lg"
              className="bg-destructive-foreground text-destructive hover:bg-destructive-foreground/90 shadow-lg text-lg px-8 py-6 font-bold"
            >
              <Phone className="w-5 h-5 mr-2" />
              (760) 555-0911
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
