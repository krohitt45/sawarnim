import { Award, CheckCircle2, FileText, FolderKanban } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';

const SAMPLE_PORTFOLIO_ENTRIES = [
  {
    title: 'Obstacle Avoiding Robot',
    tech: 'Robotics · Ultrasonic Sensors · Control Logic',
    stage: 'Class 10 · Technology Innovator',
    description:
      'Engineered an autonomous rover chassis that measures distance continuously and navigates studio barriers without manual control.',
    skills: 'Sensor calibration, motor drivers, embedded conditionals',
    reflection:
      'Adjusting the ultrasonic polling delay eliminated false turns near angled walls.',
    image: '/src/assets/images/program_robotics_showcase_1795880513024.jpg',
    imageAlt: 'Sample student portfolio build: autonomous obstacle avoiding robot prototype',
  },
  {
    title: 'Smart Irrigation Prototype',
    tech: 'Electronics · Soil Sensor · Micro-Pump Automation',
    stage: 'Class 9 · Technology Creator',
    description:
      'Built a moisture-triggered watering loop that reads soil hydration thresholds and runs a compact water pump only when dry.',
    skills: 'Analog sensor reading, breadboard wiring, threshold tuning',
    reflection:
      'Testing wet vs dry soil baselines helped prevent over-watering cycles.',
    image: '/src/assets/images/project_smart_irrigation_1795881427982.jpg',
    imageAlt: 'Sample student portfolio build: smart irrigation hardware prototype',
  },
];

export function StudentPortfolioPreview() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#0B1F4B] py-16 sm:py-20 lg:py-24 text-white">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Student Portfolio Concept"
            title="Every Project Becomes Part of Your Story."
            description="Students can document their ideas, projects, experiments, achievements and learning progress as they grow."
          />
        </Reveal>

        {/* Conceptual Portfolio Workspace Preview (Visual Preview Only) */}
        <Reveal>
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-5 sm:p-7 lg:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <FolderKanban className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-white">
                    Student Build Portfolio · Concept Preview
                  </p>
                  <p className="text-xs text-slate-300">
                    Illustrative example of how projects, reflections, and milestones come together
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#93C5FD]">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Build Reflections</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Milestone Certificates</span>
                </span>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Two Sample Project Portfolio Cards */}
              <div className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {SAMPLE_PORTFOLIO_ENTRIES.map((entry) => (
                  <div
                    key={entry.title}
                    className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-white text-[#111827]"
                  >
                    <div className="p-2.5 pb-0">
                      <MediaFrame
                        src={entry.image}
                        alt={entry.imageAlt}
                        fallbackTitle={entry.title}
                        aspectClassName="aspect-[16/10]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                      <div className="space-y-2">
                        <p className="font-mono text-[11px] font-semibold text-[#2563EB]">
                          {entry.tech}
                        </p>
                        <h3 className="type-h4 text-[#0B1F4B]">{entry.title}</h3>
                        <p className="text-xs leading-relaxed text-[#64748B]">
                          {entry.description}
                        </p>
                      </div>

                      <div className="space-y-2.5 border-t border-[#F1F5F9] pt-3.5 text-xs">
                        <div>
                          <span className="font-semibold text-[#0B1F4B]">Skills Practiced: </span>
                          <span className="text-[#475569]">{entry.skills}</span>
                        </div>
                        <div className="rounded-lg bg-[#EFF6FF] p-3 text-[#1E3A8A]">
                          <span className="block font-semibold text-[#0B1F4B]">
                            Student Reflection
                          </span>
                          <span className="mt-0.5 block leading-relaxed">
                            &ldquo;{entry.reflection}&rdquo;
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Side: Learning Progress & Milestones Panel */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-5 rounded-2xl border border-white/12 bg-white/[0.06] p-6">
                <div className="space-y-5">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#60A5FA]">
                      Journey Snapshot
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      Documented Growth Across Grades
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: 'Explorer Foundations', stage: 'Classes 6–7' },
                      { label: 'Coding & Web Builder', stage: 'Classes 8–9' },
                      { label: 'Robotics & IoT Innovator', stage: 'Class 10' },
                      { label: 'AI & Capstone Portfolio', stage: 'Classes 11–12' },
                    ].map((milestone) => (
                      <div
                        key={milestone.label}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                      >
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-white">
                          <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                          <span>{milestone.label}</span>
                        </span>
                        <span className="font-mono text-[11px] text-slate-300">
                          {milestone.stage}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#60A5FA]/25 bg-[#2563EB]/20 p-4 space-y-1.5">
                  <p className="font-display text-xs font-bold text-white">
                    Certificates &amp; Project Logs
                  </p>
                  <p className="text-xs leading-relaxed text-slate-200">
                    Each completed module and showcase presentation contributes to a clear record
                    of what a student built and understood.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
