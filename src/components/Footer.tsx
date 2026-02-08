import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const services = [
  'Drywall Repair',
  'Texture Matching',
  'Popcorn Removal',
  'Water Damage',
  'New Installation',
  'Skim Coating',
  'Emergency Service',
];

const quickLinks = [
  { label: 'Home', href: '#' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Free Estimate', href: '#contact' },
  { label: 'Service Area', href: '#service-area' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">PD</span>
              </div>
              <div>
                <p className="font-bold text-lg">Precision Drywall</p>
                <p className="text-sm text-primary-foreground/70">& Finishing</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-4 leading-relaxed">
              Expert drywall repair, installation, and finishing serving Coachella Valley since 2010.
            </p>
            <p className="text-accent font-medium italic">
              "Your walls deserve perfection"
            </p>
            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollToSection('#services')}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:7605550300" className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                  <span>(760) 555-0300</span>
                </a>
              </li>
              <li>
                <a href="tel:7605550911" className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors">
                  <Phone className="w-5 h-5 text-destructive flex-shrink-0" />
                  <span>Emergency: (760) 555-0911</span>
                </a>
              </li>
              <li>
                <a href="mailto:estimates@precisiondrywall.com" className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm">estimates@precisiondrywall.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/80">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  78901 Drywall Drive<br />
                  Cathedral City, CA 92234
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-sm text-primary-foreground/60">
              © 2026 Precision Drywall & Finishing. All rights reserved.
            </p>
            <p className="text-sm text-primary-foreground/60">
              Licensed, Bonded & Insured — CA License #567890
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
