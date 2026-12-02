import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { PartnershipModelApproach } from '../../data/schoolsPartnership';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

const MODEL_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.green,
];

interface PartnershipModelCardProps {
  model: PartnershipModelApproach;
}

export function PartnershipModelCard({ model }: PartnershipModelCardProps) {
  const num = Number.parseInt(model.number, 10) || 1;
  const style = MODEL_ACCENTS[(num - 1) % MODEL_ACCENTS.length];

  return (
    <article
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border ${style.border} ${style.cardBg} p-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
    >
      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
      <div className="space-y-4 pt-1">
        <span className={`inline-flex rounded-full px-3 py-0.5 font-mono text-xs font-bold ${style.iconBg} ${style.iconText}`}>
          {model.number}
        </span>
        <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
          {model.title}
        </h3>
        <p className={`font-display text-sm font-semibold ${style.textAccent}`}>{model.summary}</p>
        <p className="text-sm leading-relaxed text-[#475569]">{model.description}</p>

        <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
          <p className="text-xs font-semibold text-[#0F172A]">Well Suited For</p>
          <ul className="space-y-1.5">
            {model.suitableFor.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.textAccent}`} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 border-t border-[#E2E8F0] pt-4">
        <Link
          to="/schools/contact"
          className={`inline-flex items-center gap-1.5 text-sm font-semibold ${style.textAccent}`}
        >
          <span>Discuss This Approach</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
