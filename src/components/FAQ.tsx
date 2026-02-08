import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How much does drywall repair cost?',
    answer: 'Small repairs (nail pops, small holes) typically $150-300. Medium repairs (larger holes, water damage) $300-800. Large projects (room-size) $800-3,000+. We provide free detailed estimates.',
  },
  {
    question: 'Can you match my existing texture?',
    answer: "Yes! We're experts at matching any texture - orange peel, knockdown, skip trowel, or custom patterns. We bring samples to ensure perfect matching before starting.",
  },
  {
    question: 'How long does drywall repair take?',
    answer: "Most small-to-medium repairs are completed in 1 day. Larger projects may take 2-3 days due to drying time between coats. We'll give you an exact timeline with your estimate.",
  },
  {
    question: 'Will you be able to match my wall color?',
    answer: "We prime all repairs with white primer. You'll need to paint over it to match your wall color, or we can coordinate with a painter for you.",
  },
  {
    question: 'Do you do popcorn ceiling removal?',
    answer: 'Yes! We safely remove popcorn ceilings and can finish with smooth or textured surfaces. If your home was built before 1980, we recommend asbestos testing first.',
  },
  {
    question: 'How do you prevent dust during sanding?',
    answer: 'We use dustless vacuum sanders that capture 95%+ of dust. We also seal off work areas with plastic barriers and use HEPA filtration.',
  },
  {
    question: 'Can you repair water damage?',
    answer: 'Yes! We handle water-damaged drywall from leaks, floods, or AC condensation. We ensure the moisture source is fixed first, then replace or repair damaged sections.',
  },
  {
    question: 'Do you work with insurance companies?',
    answer: 'Yes, we frequently work with homeowners\' insurance for water damage, storm damage, and other covered repairs. We can provide documentation for your claim.',
  },
  {
    question: "What's the difference between drywall levels?",
    answer: "Level 3 is basic (for textured walls), Level 4 is standard (smooth for paint/wallpaper), Level 5 is premium (glass-smooth for critical lighting). We'll recommend the right level for your project.",
  },
  {
    question: 'Do you offer warranties?',
    answer: "Yes! We guarantee our workmanship for 1 year. If you have any issues with our work, we'll come back and fix it at no charge.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="section-padding bg-secondary/30">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Common Drywall Questions
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border border-border px-6 shadow-sm data-[state=open]:shadow-md data-[state=open]:border-accent/50 transition-all"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
