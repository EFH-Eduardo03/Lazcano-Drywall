import { 
  Hammer, 
  Paintbrush, 
  ArrowUpFromLine, 
  LayoutGrid, 
  Droplets, 
  Home, 
  Palette, 
  Square, 
  PaintBucket,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Hammer,
    title: 'Drywall Repair',
    description: 'Holes, cracks, water damage, and dents repaired to perfection. You\'ll never know there was damage.',
    highlight: 'Most repairs completed same day',
  },
  {
    icon: Paintbrush,
    title: 'Texture Matching',
    description: 'Expert matching of existing textures - knockdown, orange peel, skip trowel, and custom patterns.',
    highlight: 'Seamless blending guaranteed',
  },
  {
    icon: ArrowUpFromLine,
    title: 'Popcorn Ceiling Removal',
    description: 'Safe removal of outdated popcorn ceilings, followed by smooth or textured finishing.',
    highlight: 'Asbestos testing available',
  },
  {
    icon: LayoutGrid,
    title: 'Drywall Installation',
    description: 'New construction, room additions, and remodels. We hang, tape, mud, and finish to perfection.',
    highlight: 'Level 5 finish available',
  },
  {
    icon: Droplets,
    title: 'Water Damage Restoration',
    description: 'Complete repair of water-damaged drywall, including mold remediation coordination and moisture testing.',
    highlight: 'Insurance claim assistance',
  },
  {
    icon: Home,
    title: 'Ceiling Repair & Finishing',
    description: 'Sagging ceilings, cracks, texture damage, and ceiling replacements done right.',
    highlight: 'Smooth or textured options',
  },
  {
    icon: Palette,
    title: 'Custom Texturing',
    description: 'Knockdown, orange peel, skip trowel, Spanish lace, and custom decorative finishes.',
    highlight: 'Color matching included',
  },
  {
    icon: Square,
    title: 'Skim Coating',
    description: 'Transform textured walls to smooth modern finishes, or resurface damaged walls.',
    highlight: 'Glass-smooth results',
  },
  {
    icon: PaintBucket,
    title: 'Patch & Paint Prep',
    description: 'Perfect surface preparation for painting - smooth, primed, and ready.',
    highlight: 'Painter-ready guarantee',
  },
];

export function Services() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Drywall Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From new construction to repairs, we handle it all with precision
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-xl p-6 lg:p-8 border border-border hover:border-accent/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-7 h-7 text-accent" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Highlight */}
              <div className="flex items-center gap-2 text-sm font-semibold text-accent">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {service.highlight}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lime"
          >
            Get a Free Estimate
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
