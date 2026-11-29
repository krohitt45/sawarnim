import { CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { SKILLS_PROGRESSION_GROUPS } from '../../data/learningJourney';

export function SkillsProgression() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#EFF6FF]/65 py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Competency Growth"
            title="Skills That Grow With Every Project."
            description="Every prototype builds layered capabilities—evolving from early curiosity and digital fluency into independent engineering and clear technical communication."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SKILLS_PROGRESSION_GROUPS.map((group, groupIndex) => (
            <StaggerItem key={group.tier}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE8FF] bg-white p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#2563EB]">
                      {group.tier}
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">{group.grades}</span>
                  </div>

                  {/* Step Indicator Bar (Discrete Tier Marker, No Percentages) */}
                  <div className="mt-3 flex gap-1.5" aria-hidden="true">
                    {[0, 1, 2].map((bar) => (
                      <span
                        key={bar}
                        className={`h-1.5 flex-1 rounded-full ${
                          bar <= groupIndex ? 'bg-[#2563EB]' : 'bg-[#DBEAFE]'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                    {group.description}
                  </p>

                  <ul className="mt-6 space-y-4 border-t border-[#F1F5F9] pt-5">
                    {group.skills.map((skill) => (
                      <li key={skill.name} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-display text-sm font-bold text-[#0B1F4B]">
                            {skill.name}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                            {skill.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
