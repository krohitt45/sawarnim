import { Building2 } from 'lucide-react';
import {
  PARTNERSHIP_WORKFLOW_STEPS,
  WHO_CAN_COLLABORATE,
  type SchoolProcessStep,
} from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

const WORKFLOW_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.green,
  DOMAIN_ACCENTS.orange,
];

interface PartnershipWorkflowProps {
  showCollaborators?: boolean;
  eyebrow?: string;
  title?: string;
  description?: string;
  steps?: SchoolProcessStep[];
  disclaimer?: string;
}

export function PartnershipWorkflow({
  showCollaborators = true,
  eyebrow = 'How Collaboration Starts',
  title = 'A Clear, Consultative Partnership Process.',
  description = 'Submitting an inquiry starts an exploratory conversation—not an obligation. Scope, programs, and timelines are discussed transparently before any commitment.',
  steps = PARTNERSHIP_WORKFLOW_STEPS,
  disclaimer = 'Note: Submitting an inquiry opens a mutual discussion. Partnerships and implementation plans are confirmed only after requirements and terms are agreed upon separately.',
}: PartnershipWorkflowProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-16">
        {/* Who Can Collaborate (Institutional Audiences) */}
        {showCollaborators && (
          <div className="space-y-10">
            <Reveal>
              <SectionHeading
                eyebrow="Institutional Stakeholders"
                title="Who Can Collaborate With Swarnim Inotecs?"
                description="We welcome introductory conversations with school leadership, academic coordinators, and technology faculty exploring practical student learning."
              />
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHO_CAN_COLLABORATE.map((group, idx) => {
                const style = WORKFLOW_ACCENTS[idx % WORKFLOW_ACCENTS.length];
                return (
                  <StaggerItem key={group.title}>
                    <div
                      className={`relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-6 transition-all duration-250 hover:-translate-y-1 ${style.hoverBorder} ${style.hoverShadow}`}
                    >
                      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText}`}>
                        <Building2 className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="space-y-1.5">
                        <h3 className="font-display text-base font-bold text-[#0F172A]">
                          {group.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#475569]">{group.detail}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        )}

        {/* 5-Step Collaboration Workflow */}
        <div className={showCollaborators ? 'space-y-10 border-t border-[#E2E8F0] pt-16' : 'space-y-10'}>
          <Reveal>
            <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-5">
            {steps.map((step, idx) => {
              const style = WORKFLOW_ACCENTS[idx % WORKFLOW_ACCENTS.length];
              return (
                <StaggerItem key={step.number}>
                  <div
                    className={`relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-5 transition-all duration-250 hover:-translate-y-1 ${style.hoverBorder} ${style.hoverShadow}`}
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText} font-mono text-xs font-bold tabular-nums`}>
                      {step.number}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#0F172A]">{step.title}</h3>
                    <p className="text-xs leading-relaxed text-[#475569]">{step.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {disclaimer && (
            <Reveal>
              <p className="text-xs leading-relaxed text-[#64748B]">{disclaimer}</p>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
