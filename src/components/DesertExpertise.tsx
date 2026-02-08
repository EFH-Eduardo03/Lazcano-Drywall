import { Building2, Sun, Droplet, CloudRain, AirVent, Wind } from 'lucide-react';

const challenges = [
  {
    icon: Building2,
    title: 'Foundation Settlement',
    description: 'Desert soil shifts cause drywall cracks. We repair them right and use flexible compounds to prevent recurrence in high-movement areas.',
  },
  {
    icon: Sun,
    title: 'Extreme Heat & Drying',
    description: '120°F+ temps affect drying times and compound performance. We adjust our materials and schedule for optimal desert results.',
  },
  {
    icon: Droplet,
    title: 'Low Humidity Challenges',
    description: "Desert's dry air requires special techniques for proper mud drying and texture application. We're experts in these conditions.",
  },
  {
    icon: CloudRain,
    title: 'Monsoon Water Damage',
    description: 'Summer monsoons cause roof leaks and water damage. We specialize in complete restoration from moisture issues.',
  },
  {
    icon: AirVent,
    title: 'AC Condensation Issues',
    description: 'AC units in extreme heat can cause ceiling moisture damage. We repair and address the root cause.',
  },
  {
    icon: Wind,
    title: 'Dust Control Methods',
    description: 'Desert dust is everywhere. We use HEPA filtration and dust barriers to keep your home clean during repairs.',
  },
];

export function DesertExpertise() {
  return (
    <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 subtle-texture pointer-events-none" />
      
      <div className="container-custom mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Drywall Challenges in the Desert
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            We understand Coachella Valley's unique conditions
          </p>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge, index) => (
            <div
              key={challenge.title}
              className="p-6 lg:p-8 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-5">
                <challenge.icon className="w-7 h-7 text-accent" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3">
                {challenge.title}
              </h3>

              {/* Description */}
              <p className="text-primary-foreground/80 leading-relaxed">
                {challenge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
