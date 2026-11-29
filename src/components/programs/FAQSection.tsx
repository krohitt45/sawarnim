import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { ProgramFaq } from '../../types';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { cn } from '../../lib/cn';

interface FAQSectionProps {
  programName: string;
  faqs: ProgramFaq[];
}

export function FAQSection({ programName, faqs }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-t border-[#E5E7EB] bg-[#F3F7FF] py-16 sm:py-20">
      <Container size="narrow" className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title={`Common Questions About ${programName}`}
            description="Straightforward answers for students, parents, and school coordinators."
          />
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={cn(
                  'rounded-2xl border bg-white transition-colors duration-150',
                  isOpen ? 'border-[#2563EB]/50' : 'border-[#DCE8FF]',
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                >
                  <span className="font-display text-sm font-bold text-[#0B1F4B] sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150',
                      isOpen && 'rotate-180 text-[#2563EB]',
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#F1F5F9] px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#475569]">
                        {faq.answer}
                      </div>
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
