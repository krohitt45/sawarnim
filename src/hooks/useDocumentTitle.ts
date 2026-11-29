import { useEffect } from 'react';
import { applyDocumentSeo } from '../lib/seo';
import type { PageSeoConfig } from '../types';

export function useDocumentTitle(config: PageSeoConfig): void {
  useEffect(() => {
    applyDocumentSeo(config);
  }, [config.title, config.description, config.path]);
}
