import { Search, X } from 'lucide-react';

interface ProjectSearchProps {
  value: string;
  onChange: (value: string) => void;
  quickQueries?: string[];
}

export function ProjectSearch({
  value,
  onChange,
  quickQueries = ['robot', 'sensor', 'python', 'web'],
}: ProjectSearchProps) {
  return (
    <div className="space-y-2.5">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search projects by name, technology, or topic (e.g. robot, sensor, Python)..."
          aria-label="Search student technology projects"
          className="h-12 w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-10 text-sm text-[#0B1F4B] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search query"
            className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0B1F4B] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#64748B]">
        <span>Try searching:</span>
        {quickQueries.map((term, index) => (
          <span key={term} className="inline-flex items-center gap-2.5">
            {index > 0 && (
              <span aria-hidden="true" className="text-[#CBD5E1]">
                ·
              </span>
            )}
            <button
              type="button"
              onClick={() => onChange(term)}
              className="font-medium text-[#2563EB] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              {term}
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
