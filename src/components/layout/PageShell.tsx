import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { BreadcrumbItem, ProgramIconName } from '../../types';
import { getProgramIcon } from '../../lib/icons';
import { PageLayout } from './PageLayout';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Breadcrumbs } from '../navigation/Breadcrumbs';
import { Reveal } from '../animations/Reveal';

interface RelatedLink {
  label: string;
  description: string;
  path: string;
}

interface PageShellProps {
  seoTitle: string;
  seoDescription: string;
  breadcrumbs: BreadcrumbItem[];
  category?: string;
  metadata?: string[];
  title: string;
  subtitle: string;
  overviewTitle?: string;
  overviewCopy: string;
  highlights?: string[];
  icon?: ProgramIconName;
  image?: string;
  imageAlt?: string;
  primaryCtaLabel?: string;
  primaryCtaPath?: string;
  secondaryCtaLabel?: string;
  secondaryCtaPath?: string;
  relatedLinks?: RelatedLink[];
  extraContent?: ReactNode;
}

export function PageShell({
  seoTitle,
  seoDescription,
  breadcrumbs,
  category,
  metadata = [],
  title,
  subtitle,
  overviewTitle = 'What to Expect on This Track',
  overviewCopy,
  highlights = [],
  icon,
  image,
  imageAlt,
  primaryCtaLabel = 'Book Free Demo',
  primaryCtaPath = '/enroll',
  secondaryCtaLabel = 'Explore All Programs',
  secondaryCtaPath = '/programs',
  relatedLinks = [],
  extraContent,
}: PageShellProps) {
  const Icon = icon ? getProgramIcon(icon) : null;

  return (
    <PageLayout title={seoTitle} description={seoDescription}>
      {/* Page Header Band */}
      <section className="border-b border-[#E5E7EB] bg-[#F3F7FF] py-12 sm:py-16 lg:py-20">
        <Container>
          <Breadcrumbs items={breadcrumbs} />

          <div
            className={
              image
                ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12'
                : 'max-w-3xl'
            }
          >
            <div className={image ? 'lg:col-span-7 space-y-5' : 'space-y-5'}>
              {(category || metadata.length > 0) && (
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-[#2563EB]">
                  {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
                  {category && <span>{category}</span>}
                  {metadata.map((item) => (
                    <span key={item} className="inline-flex items-center gap-2 text-[#64748B]">
                      <span aria-hidden="true">·</span>
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              )}

              <h1 className="type-h1 text-[#0B1F4B]">{title}</h1>
              <p className="type-body-lg max-w-2xl">{subtitle}</p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button to={primaryCtaPath} size="md">
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to={secondaryCtaPath} variant="secondary" size="md">
                  {secondaryCtaLabel}
                </Button>
              </div>
            </div>

            {image && (
              <div className="lg:col-span-5">
                <MediaFrame
                  src={image}
                  alt={imageAlt ?? title}
                  fallbackTitle={title}
                  aspectClassName="aspect-[4/3]"
                  priority
                />
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Main Route Shell Content */}
      <section className="py-14 sm:py-18 lg:py-20">
        <Container className="space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="type-h2 text-[#0B1F4B]">{overviewTitle}</h2>
                <p className="type-body-lg">{overviewCopy}</p>

                {highlights.length > 0 && (
                  <ul className="space-y-3 pt-2">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[0.95rem] text-[#111827]">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="lg:col-span-5">
                <Card surface="subtle" padding="lg" className="h-full flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="type-label text-[#2563EB]">Upcoming Curriculum Release</p>
                    <h3 className="type-h3 text-[#0B1F4B]">
                      Detailed modules & cohort schedules are being finalized
                    </h3>
                    <p className="type-body">
                      Complete syllabus breakdowns, project milestones, and session calendars for{' '}
                      <span className="font-semibold text-[#0B1F4B]">{title}</span> are being
                      prepared for upcoming student batches. Reserve a guided demo session to walk
                      through the track with our academic team.
                    </p>
                  </div>

                  <div className="border-t border-[#DCE8FF] pt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#64748B]">
                      Online & Studio Batches · Classes 6–12
                    </span>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>Ask a question</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              </div>
            </div>
          </Reveal>

          {extraContent}

          {relatedLinks.length > 0 && (
            <Reveal>
              <div className="border-t border-[#E5E7EB] pt-12">
                <h2 className="type-h3 text-[#0B1F4B]">Continue Exploring</h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedLinks.map((link) => (
                    <Link key={link.path} to={link.path} className="group block">
                      <Card interactive padding="md" className="h-full flex flex-col justify-between gap-4">
                        <div className="space-y-1.5">
                          <h3 className="type-h4 text-[#0B1F4B] group-hover:text-[#2563EB] transition-colors">
                            {link.label}
                          </h3>
                          <p className="type-small text-[#64748B]">{link.description}</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                          <span>Open page</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </Container>
      </section>
    </PageLayout>
  );
}
