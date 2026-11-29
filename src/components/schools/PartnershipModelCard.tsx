import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { PartnershipModelApproach } from '../../data/schoolsPartnership';

interface PartnershipModelCardProps {
  model: PartnershipModelApproach;
}

export function PartnershipModelCard({ model }: PartnershipModelCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-3xl border border-[#DCE8FF] bg-white p-7 transition-colors hover:border-[#2563EB]">
      <div className="space-y-4">
        <p className="font-mono text-xs font-bold text-[#2563EB]">{model.number}</p>
        <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B]">
          {model.title}
        </h3>
        <p className="font-display text-sm font-semibold text-[#2563EB]">{model.summary}</p>
        <p className="text-sm leading-relaxed text-[#475569]">{model.description}</p>

        <div className="space-y-2 border-t border-[#F1F5F9] pt-4">
          <p className="text-xs font-semibold text-[#0B1F4B]">Well Suited For</p>
          <ul className="space-y-1.5">
            {model.suitableFor.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 border-t border-[#F1F5F9] pt-4">
        <Link
          to="/schools/contact"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
        >
          <span>Discuss This Approach</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
