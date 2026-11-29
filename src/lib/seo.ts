import type { PageSeoConfig } from '../types';

export const SITE_NAME = 'Swarnim Inotecs';
export const DEFAULT_TITLE = "Swarnim Inotecs — Don't Just Learn Technology. Build It.";
export const DEFAULT_DESCRIPTION =
  'Swarnim Inotecs prepares students in Classes 6–12 to build real technology through coding, robotics, web development, networking, electronics, IoT, and AI.';

export function formatPageTitle(pageTitle?: string): string {
  if (!pageTitle || pageTitle === SITE_NAME) {
    return DEFAULT_TITLE;
  }
  if (pageTitle.includes(SITE_NAME)) {
    return pageTitle;
  }
  return `${pageTitle} | ${SITE_NAME}`;
}

export function applyDocumentSeo(config: PageSeoConfig): void {
  const fullTitle = formatPageTitle(config.title);
  document.title = fullTitle;

  const setMeta = (selector: string, attribute: 'name' | 'property', key: string, value: string) => {
    let element = document.querySelector<HTMLMetaElement>(selector);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }
    element.setAttribute('content', value);
  };

  setMeta('meta[name="description"]', 'name', 'description', config.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
  setMeta('meta[property="og:description"]', 'property', 'og:description', config.description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);

  const canonicalUrl = `${window.location.origin}${config.path}`;
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);
}
