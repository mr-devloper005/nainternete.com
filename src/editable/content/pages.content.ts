import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Curated resources and collections',
      description: 'Explore saved links, resource shelves, and practical references through a focused public library.',
      openGraphTitle: 'Curated resources and collections',
      openGraphDescription: 'A focused public library for saved links, resource shelves, and practical references.',
      keywords: ['resource discovery', 'curated links', 'collections', 'bookmarks'],
    },
    hero: {
      badge: 'Collections · Curators',
      title: ['A public library for', 'links worth keeping.'],
      description: 'Discover useful resources, organized collections, and reference links that are easier to search, scan, and revisit.',
      primaryCta: { label: 'Browse collections', href: '/sbm' },
      secondaryCta: { label: 'Search resources', href: '/search' },
      searchPlaceholder: 'Search resources, tools, guides, and topics',
      focusLabel: 'Focus',
      featureCardBadge: 'Featured resource',
      featureCardTitle: 'The most useful links stay close to the surface.',
      featureCardDescription: 'Fresh resources shape the public library without changing the underlying platform behavior.',
    },
    intro: {
      badge: 'About the library',
      title: 'Built for saving, organizing, and rediscovering useful references.',
      paragraphs: [
        'The public experience centers on resources: saved links, collection shelves, tags, and clear detail pages.',
        'Visitors can move from a collection to a resource brief, then out to the original source with minimal friction.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Resource-first homepage with shelves and search.',
        'Collection links in the footer and home sections.',
        'Clean detail pages with source domains and visit actions.',
        'Private identity records stay reachable only by direct URL.',
      ],
      primaryLink: { label: 'Browse collections', href: '/sbm' },
      secondaryLink: { label: 'Search resources', href: '/search' },
    },
    cta: {
      badge: 'Suggest a find',
      title: 'Found a resource worth saving?',
      description: 'Add useful links, guides, tools, and references so the public library keeps getting sharper.',
      primaryCta: { label: 'Add resource', href: '/create' },
      secondaryCta: { label: 'Contact', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest resources in this collection.',
    },
  },
  about: {
    badge: 'About',
    title: 'A calmer way to collect the web.',
    description: `${slot4BrandConfig.siteName} is a focused public library for saved resources, organized collections, and practical references.`,
    paragraphs: [
      'The site is designed around the moment someone needs to find a useful link again. Cards are scannable, detail pages are direct, and search stays close at hand.',
      'Collections keep related resources together without turning the experience into a generic feed or a marketing dashboard.',
    ],
    values: [
      { title: 'Resource-first', description: 'Every public page points visitors toward saved links, clear summaries, and original sources.' },
      { title: 'Curated shelves', description: 'Collections create a browsing rhythm that helps people compare and revisit useful references.' },
      { title: 'Quiet trust', description: 'Simple facts, domains, and direct visit actions make each resource easier to evaluate.' },
    ],
  },
  contact: {
    eyebrow: `Contact ${slot4BrandConfig.siteName}`,
    title: 'Send a resource note, collection idea, or partnership question.',
    description: 'Use the form for submissions, corrections, collection suggestions, and resource partnerships. Keep the link, context, and desired shelf in the message.',
    formTitle: 'Send a message',
  },
  search: {
    metadata: { title: 'Search', description: 'Search resources, topics, categories, and saved links across the site.' },
    hero: {
      badge: 'Search the library',
      title: 'Find saved links and resources faster.',
      description: 'Use keywords, categories, and collection filters to discover useful references from the public library.',
      placeholder: 'Search by keyword, topic, category, or title',
    },
    resultsTitle: 'Latest searchable resources',
  },
  create: {
    metadata: { title: 'Create', description: 'Create and submit a new resource for the site.' },
    locked: {
      badge: 'Contributor access',
      title: 'Login to suggest a resource.',
      description: 'Use your account to open the submission workspace and add useful links to the public library.',
    },
    hero: {
      badge: 'Submission workspace',
      title: 'Add a useful resource to the library.',
      description: 'Choose the public resource type, add a source URL, and write the context that helps someone decide why it is worth saving.',
    },
    formTitle: 'Resource details',
    submitLabel: 'Submit resource',
    successTitle: 'Resource submitted successfully.',
  },
  auth: {
    login: {
      metadataDescription: 'Login page for this site.',
      badge: 'Contributor access',
      title: 'Return to your resource workspace.',
      description: 'Login to continue submitting useful links and managing saved resource drafts.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account matched these details. Create an account first, then login.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Signup page for this site.',
      badge: 'Contributor access',
      title: 'Create an account to suggest resources.',
      description: 'Create an account to submit links, draft resource notes, and contribute to the library.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: { relatedTitle: 'Related articles', fallbackTitle: 'Article details' },
    listing: { relatedTitle: 'Related listings', fallbackTitle: 'Listing details' },
    image: { relatedTitle: 'Related visuals', fallbackTitle: 'Image details' },
  },
} as const
