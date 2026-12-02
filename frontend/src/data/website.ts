import type { SocialLinkItem } from '../types';

export const WEBSITE_CONFIG = {
  brandName: 'Swarnim Inotecs',
  primaryTagline: "Don't Just Learn Technology. Build It.",
  secondaryTagline: 'Learn. Experiment. Create. Innovate.',
  footerDescription:
    'Empowering students to explore technology, develop practical skills and build the future.',
  copyrightText: '© 2026 Swarnim Inotecs. All rights reserved.',
  contactEmail: 'hello@swarniminotecs.com',
  schoolsEmail: 'schools@swarniminotecs.com',
  ctaLabel: 'Book Free Demo',
  ctaPath: '/book-demo',
  heroImage: '/src/assets/images/hero_stem_lab_1795880510765.jpg',
  heroImageAlt: 'Students and mentors building robotics and hardware prototypes inside the Swarnim Inotecs innovation lab',
  schoolsImage: '/src/assets/images/schools_stem_studio_1795880514165.jpg',
  schoolsImageAlt: 'Modern school STEM and robotics lab outfitted with modular workbenches and prototyping equipment',
  socialLinks: [
    {
      name: 'Instagram',
      href: 'https://instagram.com/swarniminotecs',
      handle: '@swarniminotecs',
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com/@swarniminotecs',
      handle: 'Swarnim Inotecs',
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/company/swarniminotecs',
      handle: 'Swarnim Inotecs',
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com/swarniminotecs',
      handle: 'Swarnim Inotecs',
    },
  ] as SocialLinkItem[],
  legalLinks: [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  ],
};
