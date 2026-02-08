import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    id: 1,
    quote: "Had a huge hole from plumbing work and you literally cannot tell where it was. The texture match is perfect. Very impressed with the quality and how clean they left everything!",
    author: "Rebecca M.",
    location: "Palm Springs",
    service: "Wall Repair & Texture Match",
    rating: 5,
  },
  {
    id: 2,
    quote: "Our ceiling had water damage from an AC leak. They fixed it perfectly and even helped coordinate with our insurance. Professional and communicative throughout.",
    author: "James & Linda K.",
    location: "Cathedral City",
    service: "Water Damage Repair",
    rating: 5,
  },
  {
    id: 3,
    quote: "Finally got rid of our popcorn ceilings! The house looks 20 years newer. They were careful, clean, and the smooth finish is exactly what we wanted.",
    author: "Carlos R.",
    location: "Palm Desert",
    service: "Popcorn Ceiling Removal",
    rating: 5,
  },
  {
    id: 4,
    quote: "Used them for our room addition drywall. Perfect finish, ready for paint. Our painter said it was some of the best prep work he's seen.",
    author: "Michelle T.",
    location: "Indio",
    service: "New Drywall Installation",
    rating: 5,
  },
  {
    id: 5,
    quote: "Fast, affordable, and the cracks in our living room are completely gone. They explained the desert foundation movement and how they prevent it from coming back.",
    author: "David & Sarah L.",
    location: "La Quinta",
    service: "Crack Repair",
    rating: 5,
  },
  {
    id: 6,
    quote: "We're a general contractor and use them for all our drywall jobs. Reliable, skilled, and always on schedule. Highly recommend.",
    author: "Desert Builders Inc.",
    location: "Rancho Mirage",
    service: "Commercial/Residential Subcontracting",
    rating: 5,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="section-padding bg-secondary/30">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by homeowners and contractors across the valley
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-accent flex items-center justify-center shadow-lime">
              <Quote className="w-6 h-6 text-accent-foreground" />
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-8">
              "{currentTestimonial.quote}"
            </blockquote>

            {/* Author Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-foreground text-lg">
                  {currentTestimonial.author}
                </p>
                <p className="text-muted-foreground">
                  {currentTestimonial.location}
                </p>
              </div>
              <span className="px-4 py-2 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                {currentTestimonial.service}
              </span>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-6">
              <Button
                variant="outline"
                size="icon"
                onClick={goToPrevious}
                className="rounded-full w-10 h-10 md:w-12 md:h-12 bg-card shadow-md hover:bg-accent hover:text-accent-foreground hover:border-accent"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-6">
              <Button
                variant="outline"
                size="icon"
                onClick={goToNext}
                className="rounded-full w-10 h-10 md:w-12 md:h-12 bg-card shadow-md hover:bg-accent hover:text-accent-foreground hover:border-accent"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-accent w-8'
                    : 'bg-border hover:bg-muted-foreground'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
