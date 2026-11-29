import type { BreadcrumbItem } from '../../types';

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  className?: string;
}

/**
 * Breadcrumbs navigation path has been disabled per design request.
 */
export function Breadcrumbs(_props: BreadcrumbsProps) {
  return null;
}
