import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { SchoolFaqItem } from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { cn } from '../../lib/cn';

interface SchoolFAQProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  faqs: SchoolFaqItem[];
}

export function SchoolFAQ({
  eyebrow = 'Institutional FAQ',
  title = 'Frequently Asked Questions.',
  description = 'Straightforward answers for principals, academic directors, and STEM coordinators.',
  faqs,
}: SchoolFAQProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </Reveal>

        <div className="mx-auto max-w-3xl divide-y divide-[#E5E7EB] rounded-3xl border border-[#DCE8FF] bg-white px-6 sm:px-8">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `school-faq-panel-${index}`;
            const buttonId = `school-faq-button-${index}`;

            return (
              <div key={faq.question} className="py-5">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 rounded-lg text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <span className="font-display text-base font-bold text-[#0B1F4B] sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200',
                      isOpen && 'rotate-180',
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="pr-8 pt-3 text-sm leading-relaxed text-[#475569]"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
