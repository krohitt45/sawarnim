import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { STUDENT_PROJECT_SKILLS } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { cn } from '../../lib/cn';

export function WhatStudentsLearn() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSkillId, setActiveSkillId] = useState<string>(STUDENT_PROJECT_SKILLS[0].id);

  const activeSkill =
    STUDENT_PROJECT_SKILLS.find((skill) => skill.id === activeSkillId) ??
    STUDENT_PROJECT_SKILLS[0];

  return (
    <section className="border-y border-[#E5E7EB] bg-[#EFF6FF]/60 py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Skills Beyond Hardware & Code"
            title="The Project Is Only the Beginning."
            description="Every build strengthens lasting engineering habits. Select any skill below to see how hands-on student projects cultivate it."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive 9-Skill Selector Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
            {STUDENT_PROJECT_SKILLS.map((skill, index) => {
              const isSelected = skill.id === activeSkill.id;

              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveSkillId(skill.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    'flex h-full flex-col justify-between gap-2.5 rounded-2xl border p-5 text-left transition-all duration-150 cursor-pointer',
                    isSelected
                      ? 'border-[#2563EB] bg-[#0B1F4B] text-white shadow-[0_18px_36px_-24px_rgba(11,31,75,0.45)]'
                      : 'border-[#DCE8FF] bg-white text-[#0B1F4B] hover:border-[#2563EB] hover:-translate-y-0.5',
                  )}
                >
                  <div className="space-y-1.5">
                    <p
                      className={cn(
                        'font-mono text-xs font-semibold tabular-nums',
                        isSelected ? 'text-[#93C5FD]' : 'text-[#2563EB]',
                      )}
                    >
                      0{index + 1}
                    </p>
                    <h3 className="font-display text-base font-bold">{skill.name}</h3>
                    <p
                      className={cn(
                        'text-xs leading-relaxed',
                        isSelected ? 'text-[#DBEAFE]/90' : 'text-[#64748B]',
                      )}
                    >
                      {skill.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Skill Spotlight Detail Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-[#DCE8FF] bg-white p-6 sm:p-7 shadow-[0_20px_45px_-30px_rgba(11,31,75,0.2)] space-y-5"
              >
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#2563EB]">Selected Capability</p>
                  <h3 className="font-display text-2xl font-bold text-[#0B1F4B]">
                    {activeSkill.name}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#475569]">
                  {activeSkill.howProjectsBuildIt}
                </p>

                <div className="border-t border-[#E5E7EB] pt-4 space-y-2">
                  <p className="text-xs font-medium text-[#64748B]">See it in action</p>
                  <Link
                    to={`/projects/${activeSkill.exampleSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Explore {activeSkill.exampleName}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
