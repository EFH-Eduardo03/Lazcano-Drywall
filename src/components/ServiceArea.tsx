import { MapPin, Clock } from 'lucide-react';

const serviceAreas = [
  { city: 'Palm Springs', time: '20 min response' },
  { city: 'Palm Desert', time: '25 min response' },
  { city: 'Cathedral City', time: '15 min response' },
  { city: 'Indio', time: '30 min response' },
  { city: 'La Quinta', time: '30 min response' },
  { city: 'Rancho Mirage', time: '25 min response' },
  { city: 'Desert Hot Springs', time: '25 min response' },
  { city: 'Thousand Palms', time: '20 min response' },
];

export function ServiceArea() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Serving All of Coachella Valley
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Service Area List */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {serviceAreas.map((area) => (
                <div
                  key={area.city}
                  className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-accent/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{area.city}</p>
                    <p className="text-sm text-muted-foreground">{area.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency Note */}
            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20 flex items-center gap-3">
              <Clock className="w-6 h-6 text-accent flex-shrink-0" />
              <p className="text-foreground font-medium">
                <span className="text-accent font-bold">Emergency repairs available 24/7</span>{' '}
                — We respond fast when you need us most.
              </p>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative rounded-xl overflow-hidden bg-secondary h-80 lg:h-auto">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                  <MapPin className="w-10 h-10 text-accent" />
                </div>
                <p className="text-lg font-semibold text-foreground mb-1">
                  Coachella Valley Coverage
                </p>
                <p className="text-muted-foreground">
                  From Desert Hot Springs to Indio
                </p>
              </div>
            </div>
            {/* Decorative dots */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="5" cy="5" r="1" fill="currentColor" className="text-foreground" />
                </pattern>
                <rect width="100" height="100" fill="url(#grid)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
