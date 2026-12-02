import { BRAND_VALUES } from '../../data/aboutPage';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';

export function ValuesSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Our Values"
            title="What We Stand For."
            description="Seven guiding principles that shape every class, project, conversation, and partnership at Swarnim Inotecs."
          />
        </Reveal>

        {/* Clean Editorial Typographic List — zero generic stock imagery */}
        <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {BRAND_VALUES.map((value) => (
            <Reveal key={value.number}>
              <div className="grid grid-cols-1 gap-4 py-6 sm:py-7 md:grid-cols-12 md:items-baseline">
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-mono text-xs font-bold text-[#2563EB] tabular-nums">
                    {value.number}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B]">
                    {value.name}
                  </h3>
                </div>

                <div className="md:col-span-3">
                  <p className="font-display text-sm font-semibold text-[#2563EB]">
                    {value.principle}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                    {value.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
