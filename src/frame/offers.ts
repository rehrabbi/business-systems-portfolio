/**
 * The services page, from the client kit's rate card (client-services/kit/src/01-rate-card.md,
 * revision of 2 December 2026). No prices: each project's fixed price is sent in a written
 * proposal after we review what it needs.
 */
export interface Service {
  name: string
  what: string
  /** What you get, one line each. */
  includes: string[]
  /** Rounds of changes, free support and usual timeline. */
  facts: string[]
}

export const services: Service[] = [
  {
    name: 'Websites',
    what: 'Designed and built by us, fast on phones, with a simple editor for your news and blog posts.',
    includes: [
      'Starter: up to 5 pages, a contact form and search basics.',
      'Business: up to 12 pages, news or blog posts you add yourself, and an inquiry or booking request form.',
      'No hosting fee. You pay only for your domain and business email.',
    ],
    facts: [
      '2 rounds of changes',
      '30 days of free support',
      '2 weeks (Starter) or 4 weeks (Business)',
    ],
  },
  {
    name: 'Online stores',
    what: 'A Shopify store set up by us, or a custom store built by us.',
    includes: [
      'Up to 100 products with up to 3 options each, such as size or colour.',
      'Payments on your own account, shipping for up to 3 zones, order emails, discount codes and policy pages.',
      'A custom store adds an order dashboard, customer accounts and refunds.',
    ],
    facts: [
      '2 rounds of changes',
      '30 days of free support (Shopify) or 60 days (custom)',
      '3 weeks (Shopify) or 6 to 8 weeks (custom)',
    ],
  },
  {
    name: 'Business systems',
    what: 'A system built by us for your own process, in four sizes.',
    includes: [
      'Small: one workflow for your staff and an admin, up to 3 screens.',
      'Medium: one workflow built around your process, up to about 8 screens, 2 or 3 kinds of user and simple reports.',
      'Large: 2 to 4 connected workflows with approvals, notifications, reports and one connection to another service.',
      'Company: a whole department or company with several modules, released in phases.',
    ],
    facts: [
      '1 to 3 rounds of changes, by size',
      '30 to 90 days of free support, by size',
      'Medium and larger systems start with paid scoping or a planning phase, credited to the build',
    ],
  },
  {
    name: 'Automations and AI helpers',
    what: 'Work your team repeats every day, done for them.',
    includes: [
      'Connected apps and automatic reports, run on n8n on your own small server or n8n Cloud, or on Zapier if you already use it.',
      'AI helpers that answer from your own information, on your own AI account with a monthly spending limit.',
    ],
    facts: ['2 rounds of changes', '30 days of free support'],
  },
  {
    name: 'Care plans',
    what: 'Optional monthly upkeep once the free support ends. You can stop at the end of any month.',
    includes: [
      'Basic Care: uptime watch, updates, backups, a monthly summary and up to 1 hour of small changes.',
      'Business Care: Basic Care plus up to 4 hours, a monthly speed and security check, and a reply by the next working day.',
      'System Care: Business Care plus up to 10 hours, error monitoring, data fixes and a same-day reply.',
      'Automation Care: up to 3 workflows watched, with error alerts, a daily run check, renewed logins and up to 2 hours of fixes.',
    ],
    facts: ['Billed monthly in advance', 'Unused hours do not carry over'],
  },
]

/** What every project includes, whatever the service. */
export const everyProject: string[] = [
  'A fixed price, agreed in writing before work starts. It does not change if the work takes us longer.',
  'Every account in your own name: domain, hosting or platform, payments and email.',
  'Quality checks before you see the test link: fast on phones, usable with a keyboard and a screen reader, secure logins, current browsers and search basics in place.',
  'A handover with your logins, a short guide, a video walkthrough, the code and a tested backup.',
  'Free support for defects after launch.',
]

/** How payment works. Terms only; amounts are in each written proposal. */
export const payment: string[] = [
  'Your price comes in a written proposal after we review what your project needs.',
  'Most projects: 50% when you sign and 50% after you approve the test link. Large and company systems: 40% when you sign, 30% at the mid-build milestone and 30% after approval.',
  'We launch after the final payment clears.',
  'Running costs, such as your domain and platform plan, are paid by you directly to each provider. Every one is listed in your proposal.',
]

/** What no package includes. */
export const notIncluded =
  'Copywriting, photography, logos, advertising, ongoing SEO, paid themes and apps, booking calendars, translations, hardware and mobile apps.'

/** The steps every project follows, in order. Same wording as the client kit's "How we work". */
export const steps: Array<{ name: string; what: string }> = [
  {
    name: 'Discovery call',
    what: 'We learn what is going wrong, who it affects and what fixed looks like. No charge.',
  },
  {
    name: 'Review',
    what: "We don't give a price on the call. Afterwards we work out the parts and the process your project needs. Websites, stores and small systems are then priced from our standard packages. Bigger systems start with paid scoping or a planning phase, credited to the build.",
  },
  {
    name: 'Proposal',
    what: 'We send the fixed price in writing, with a scope document that lists exactly what we build and what is left out, every running cost and the timeline.',
  },
  {
    name: 'Start',
    what: 'You sign, make the first payment and open the accounts in your own name.',
  },
  {
    name: 'Build',
    what: 'We show progress links at the milestones. You send content and answers by the dates in the scope.',
  },
  {
    name: 'Test link',
    what: 'A private, password-protected copy of the finished work. You send the included rounds of changes.',
  },
  {
    name: 'Approval',
    what: 'You approve in writing, checked against the acceptance tests in the scope.',
  },
  {
    name: 'Launch',
    what: 'After the final payment, we move everything to your accounts and domain, test forms, emails and payments, and switch it on.',
  },
  {
    name: 'Handover',
    what: 'You get the account list, your logins, a short guide, a video walkthrough, the code and a tested backup.',
  },
  {
    name: 'Support and care',
    what: 'We fix defects free for the period in your package. After that, a monthly care plan is optional.',
  },
]
