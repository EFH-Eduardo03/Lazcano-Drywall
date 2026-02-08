import { Phone, Clock, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-drywall.jpg';

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Professional drywall finishing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom mx-auto px-4 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Trust Badges */}
          <div className="flex flex-wrap gap-3 mb-6 animate-fade-in">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent/20 backdrop-blur-sm text-accent-foreground rounded-full text-sm font-medium border border-accent/30">
              <ShieldCheck className="w-4 h-4" />
              Licensed & Insured
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground rounded-full text-sm font-medium border border-primary-foreground/20">
              <Zap className="w-4 h-4" />
              Same-Day Estimates
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-slide-up">
            Expert Drywall & Finishing Services in{' '}
            <span className="text-accent">Coachella Valley</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-2xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Flawless walls, seamless repairs, and professional texturing for your home or business. 
            We make damaged walls disappear.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button
              onClick={() => scrollToSection('#contact')}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lime text-lg px-8 py-6 font-semibold"
            >
              Get Free Estimate
            </Button>
            <Button
              onClick={() => scrollToSection('#gallery')}
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6 font-semibold bg-transparent"
            >
              See Our Work
            </Button>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <a
              href="tel:7605550300"
              className="flex items-center gap-3 text-primary-foreground hover:text-accent transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-primary-foreground/70">Call or Text</p>
                <p className="font-bold text-lg">(760) 555-0300</p>
              </div>
            </a>
            <div className="flex items-center gap-3 text-primary-foreground">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-primary-foreground/70">Business Hours</p>
                <p className="font-medium">Mon-Fri 7AM-4PM • Sat 8AM-2PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/40 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
