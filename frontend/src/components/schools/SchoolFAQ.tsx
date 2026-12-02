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
    <section className="relative overflow-hidden border-t border-[#E2E8F0] bg-gradient-to-br from-[#F0FDF4] via-[#F0FDFF] to-[#F5F9FF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </Reveal>

        <div className="mx-auto max-w-3xl divide-y divide-[#E2E8F0] rounded-3xl border border-[#10B981]/25 bg-white/95 px-6 sm:px-8 shadow-[0_18px_40px_-22px_rgba(16,185,129,0.22)]">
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
                  className="flex w-full items-center justify-between gap-4 rounded-lg text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  <span className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 text-[#059669] transition-transform duration-200',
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
