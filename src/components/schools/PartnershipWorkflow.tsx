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
              {WHO_CAN_COLLABORATE.map((group) => (
                <StaggerItem key={group.title}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] border border-[#DCE8FF]">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                        {group.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">{group.detail}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}

        {/* 5-Step Collaboration Workflow */}
        <div className={showCollaborators ? 'space-y-10 border-t border-[#E5E7EB] pt-16' : 'space-y-10'}>
          <Reveal>
            <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-5">
            {steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-5 transition-colors hover:border-[#2563EB] hover:bg-white">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1F4B] font-mono text-xs font-bold text-white tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0B1F4B]">{step.title}</h3>
                  <p className="text-xs leading-relaxed text-[#475569]">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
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
