import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const uiHiddenTaskKeys = ['profile'] as const

export const isUiHiddenTask = (key: string) => (uiHiddenTaskKeys as readonly string[]).includes(key)

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'Curated resource discovery',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: 'Curated resource discovery',
    primaryLinks: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    actions: {
      primary: { label: 'Explore collections', href: '/sbm' },
      secondary: { label: 'Suggest a resource', href: '/contact' },
    },
  },
  footer: {
    tagline: 'Collections · Curators',
    description: 'A public library of saved resources, organized collections, and practical references worth revisiting.',
    columns: [
      {
        title: 'Collections',
        links: [
          { label: 'Design', href: '/sbm?category=design' },
          { label: 'Development', href: '/sbm?category=development' },
          { label: 'Research', href: '/sbm?category=research' },
          { label: 'Tools', href: '/sbm?category=tools' },
        ],
      },
      {
        title: 'Site',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
    bottomNote: 'Built for focused resource discovery.',
  },
  commonLabels: {
    readMore: 'Read more',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Published',
  },
} as const
