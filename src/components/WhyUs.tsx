import { Award, ShieldCheck, Sparkles, Target, Clock } from 'lucide-react';

const features = [
  {
    icon: Award,
    number: '15+',
    title: '15+ Years Experience',
    description: 'Over a decade perfecting our craft in Coachella Valley homes and businesses.',
  },
  {
    icon: ShieldCheck,
    number: 'CA #567890',
    title: 'Licensed & Insured',
    description: 'Fully licensed contractor, bonded, and insured for your protection.',
  },
  {
    icon: Sparkles,
    number: 'Dust-Free',
    title: 'Clean Work Environment',
    description: 'We use dustless sanders, protect your furniture, and leave your home cleaner than we found it.',
  },
  {
    icon: Target,
    number: '100%',
    title: 'Texture Matching Experts',
    description: "We can match any existing texture perfectly — you won't be able to tell where we worked.",
  },
  {
    icon: Clock,
    number: '24hr',
    title: 'Same-Day Estimates',
    description: 'Quick response times and most estimates provided within 24 hours.',
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="section-padding bg-background">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Precision Drywall & Finishing?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience, expertise, and attention to detail
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center p-6 lg:p-5 rounded-xl bg-card border border-border hover:border-accent/40 hover:shadow-lg transition-all duration-300 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-8 h-8 text-accent" />
              </div>

              {/* Number */}
              <div className="text-2xl lg:text-3xl font-bold text-accent mb-2">
                {feature.number}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
