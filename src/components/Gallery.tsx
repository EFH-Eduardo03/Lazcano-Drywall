import { useState } from 'react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import beforeAfter1 from '@/assets/before-after-1.jpg';
import beforeAfter2 from '@/assets/before-after-2.jpg';
import beforeAfter3 from '@/assets/before-after-3.jpg';
import beforeAfter5 from '@/assets/before-after-5.jpg';
import beforeAfter6 from '@/assets/before-after-6.jpg';

const categories = [
  'All Work',
  'Repairs',
  'Texturing',
  'Water Damage',
  'Ceilings',
];

const galleryItems = [
  {
    id: 1,
    beforeImage: beforeAfter1,
    afterImage: beforeAfter1,
    title: 'Hole Repair',
    location: 'Palm Springs',
    category: 'Repairs',
    scope: '6" hole from plumbing',
    time: 'Completed in 4 hours',
  },
  {
    id: 2,
    beforeImage: beforeAfter2,
    afterImage: beforeAfter2,
    title: 'Water Damage Ceiling',
    location: 'Cathedral City',
    category: 'Water Damage',
    scope: '40 sq ft ceiling',
    time: 'Completed in 1 day',
  },
  {
    id: 3,
    beforeImage: beforeAfter3,
    afterImage: beforeAfter3,
    title: 'Popcorn Removal',
    location: 'Indio',
    category: 'Ceilings',
    scope: '200 sq ft ceiling',
    time: 'Completed in 2 days',
  },
  {
    id: 4,
    beforeImage: beforeAfter5,
    afterImage: beforeAfter5,
    title: 'Texture Match',
    location: 'Palm Desert',
    category: 'Texturing',
    scope: 'Full wall blend',
    time: 'Completed in 6 hours',
  },
  {
    id: 5,
    beforeImage: beforeAfter6,
    afterImage: beforeAfter6,
    title: 'Skim Coat',
    location: 'La Quinta',
    category: 'Texturing',
    scope: 'Living room walls',
    time: 'Completed in 3 days',
  },
  {
    id: 6,
    beforeImage: beforeAfter2,
    afterImage: beforeAfter2,
    title: 'Ceiling Repair',
    location: 'Rancho Mirage',
    category: 'Ceilings',
    scope: 'AC leak damage',
    time: 'Completed in 1 day',
  },
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All Work');

  const filteredItems = activeCategory === 'All Work'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="section-padding bg-secondary/50">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            See the Transformation
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our work speaks for itself — from damaged to flawless. Drag the slider to reveal the transformation.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-accent text-accent-foreground shadow-lime'
                  : 'bg-card text-muted-foreground hover:bg-muted border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Before/After Slider */}
              <BeforeAfterSlider
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
                className="aspect-[4/3]"
              />

              {/* Info */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                    {item.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {item.location}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{item.scope}</span>
                  <span>{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
