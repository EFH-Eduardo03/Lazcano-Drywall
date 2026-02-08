import textureSmooth from '@/assets/texture-smooth.jpg';
import textureOrangePeel from '@/assets/texture-orange-peel.jpg';
import textureKnockdown from '@/assets/texture-knockdown.jpg';
import textureSkipTrowel from '@/assets/texture-skip-trowel.jpg';
import textureSpanishLace from '@/assets/texture-spanish-lace.jpg';
import textureCrowsFoot from '@/assets/texture-crows-foot.jpg';

const textures = [
  {
    name: 'Smooth/Level 5',
    description: 'Glass-smooth modern finish',
    image: textureSmooth,
  },
  {
    name: 'Orange Peel',
    description: 'Light, even spray texture - most common',
    image: textureOrangePeel,
  },
  {
    name: 'Knockdown',
    description: 'Flattened peaks for subtle dimension',
    image: textureKnockdown,
  },
  {
    name: 'Skip Trowel',
    description: 'Hand-troweled for Old World look',
    image: textureSkipTrowel,
  },
  {
    name: 'Spanish Lace',
    description: 'Elegant swirl pattern',
    image: textureSpanishLace,
  },
  {
    name: 'Crows Foot',
    description: 'Subtle stomp pattern',
    image: textureCrowsFoot,
  },
];

export function TextureSamples() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Popular Textures & Finishes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect finish for your walls and ceilings
          </p>
        </div>

        {/* Textures Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {textures.map((texture, index) => (
            <div
              key={texture.name}
              className="group relative overflow-hidden rounded-xl bg-card border border-border hover:border-accent/50 shadow-sm hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={texture.image}
                  alt={texture.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <div className="text-center text-primary-foreground">
                  <h3 className="text-lg md:text-xl font-bold mb-2">
                    {texture.name}
                  </h3>
                  <p className="text-sm text-primary-foreground/80">
                    {texture.description}
                  </p>
                </div>
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-primary/90 to-transparent">
                <h3 className="text-sm md:text-base font-semibold text-primary-foreground">
                  {texture.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Match Note */}
        <div className="text-center mt-10 p-6 bg-accent/10 rounded-xl border border-accent/20">
          <p className="text-foreground font-medium">
            <span className="text-accent font-bold">Custom Match Available:</span>{' '}
            We can match any existing texture in your home — guaranteed seamless blending.
          </p>
        </div>
      </div>
    </section>
  );
}
