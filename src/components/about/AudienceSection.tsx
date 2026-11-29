import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Users, Building2, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

const AUDIENCES = [
  {
    id: 'students',
    title: 'STUDENTS',
    headline: 'Explore technology, develop curiosity and build projects.',
    description:
      'Discover hands-on coding, robotics rovers, breadboard circuits, and AI. Turn your everyday curiosity into working projects you can show with pride.',
    bullets: ['Coding, Python & Web', 'Electronics, IoT & Robotics', 'Real-world student prototypes'],
    cta: 'Explore for Students',
    path: '/students',
    icon: GraduationCap,
  },
  {
    id: 'parents',
    title: 'PARENTS',
    headline: 'Understand the learning journey and practical education approach.',
    description:
      'Help your child turn passive screen time into constructive, creative building habits through a structured Class 6 to 12 technology progression.',
    bullets: ['Structured multi-year roadmap', 'Balanced conceptual & practical depth', 'Future-ready creator mindset'],
    cta: 'Explore for Parents',
    path: '/parents',
    icon: Users,
  },
  {
    id: 'schools',
    title: 'SCHOOLS',
    headline: 'Explore opportunities to introduce technology learning.',
    description:
      'Partner with Swarnim Inotecs to introduce dynamic robotics studios, hands-on workshops, and curriculum-aligned STEM labs directly on your campus.',
    bullets: ['Campus robotics lab concepts', 'Teacher & mentor enablement', 'Hands-on experiential workshops'],
    cta: 'Explore for Schools',
    path: '/schools',
    icon: Building2,
  },
];

export function AudienceSection() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container className="space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Who We Inspire"
            title="Empowering the Entire Learning Community."
            description="Whether you are an aspiring student builder, an encouraging parent, or a visionary school leader, Swarnim Inotecs provides a dedicated path."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {AUDIENCES.map((item) => {
            const Icon = item.icon;

            return (
              <StaggerItem key={item.id}>
                <Link
                  to={item.path}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB] hover:bg-white hover:shadow-xl"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white shadow-xs">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                        {item.title}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1F4B] group-hover:text-[#2563EB] transition-colors">
                        {item.headline}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#64748B]">
                        {item.description}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-[#E5E7EB] pt-4 text-xs font-medium text-[#334155]">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5E7EB] pt-4 text-xs font-semibold text-[#2563EB]">
                    <span>{item.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
