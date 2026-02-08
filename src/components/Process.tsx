import { ClipboardCheck, Wrench, PaintBucket, Search } from 'lucide-react';

const steps = [
  {
    number: 1,
    icon: ClipboardCheck,
    title: 'Free Estimate',
    description: 'We visit your property to assess the work needed. Most estimates provided same-day or within 24 hours. No obligation.',
  },
  {
    number: 2,
    icon: Wrench,
    title: 'Preparation',
    description: 'We protect your furniture, floors, and belongings with drop cloths and plastic barriers. Dust control systems set up.',
  },
  {
    number: 3,
    icon: PaintBucket,
    title: 'Expert Work',
    description: 'Our skilled crew completes the repair, installation, or texturing with precision. Multiple coats as needed for perfect finish.',
  },
  {
    number: 4,
    icon: Search,
    title: 'Final Inspection',
    description: "We walk through with you to ensure you're 100% satisfied. Touch-ups done on the spot. We clean up completely before leaving.",
  },
];

export function Process() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Simple 4-Step Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From estimate to final inspection, we make it easy
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-1 bg-gradient-to-r from-accent via-accent to-accent rounded-full" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative text-center"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step Number & Icon */}
                <div className="relative z-10 mx-auto mb-6">
                  <div className="w-20 h-20 mx-auto rounded-full bg-accent flex items-center justify-center shadow-lime">
                    <step.icon className="w-9 h-9 text-accent-foreground" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shadow-md">
                    {step.number}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
