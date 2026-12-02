import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { ProgramFaq } from '../../types';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';
import { cn } from '../../lib/cn';

const FAQ_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.green,
  DOMAIN_ACCENTS.orange,
];

interface FAQSectionProps {
  programName: string;
  faqs: ProgramFaq[];
}

export function FAQSection({ programName, faqs }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-[#E2E8F0] bg-gradient-to-br from-[#F8F5FF] via-[#F5F9FF] to-[#F0FDFF] py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#7C3AED]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-[#06B6D4]/10 blur-3xl"
      />
      <Container size="narrow" className="relative space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title={`Common Questions About ${programName}`}
            description="Straightforward answers for students, parents, and school coordinators."
          />
        </Reveal>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const style = FAQ_ACCENTS[index % FAQ_ACCENTS.length];
            return (
              <div
                key={faq.question}
                className={cn(
                  'relative overflow-hidden rounded-2xl border transition-all duration-250',
                  isOpen
                    ? cn(style.cardBg, style.border, 'shadow-[0_14px_30px_-18px_rgba(37,99,235,0.24)]')
                    : cn('bg-white/95', style.border, style.hoverBorder),
                )}
              >
                {isOpen && (
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                )}
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold',
                        style.iconBg,
                        style.iconText,
                      )}
                    >
                      Q{index + 1}
                    </span>
                    <span className="font-display text-sm font-bold text-[#0F172A] sm:text-base">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200',
                      isOpen && cn('rotate-180', style.textAccent),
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
