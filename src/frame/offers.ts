/**
 * Starting prices for the pricing page, before tax. Copied from the client kit's rate card
 * (client-services/kit/src/prices.json, approved 2 December 2026): the lowest price of each offer.
 * Local prices apply to businesses registered and billed in the Philippines; everyone else pays in
 * US dollars. The full rate card is sent after a first call.
 */
export interface Offer {
  name: string
  php: string
  usd: string
  /** Shown after the price, for monthly offers. */
  per?: string
  what: string
}

export const offers: Offer[] = [
  {
    name: 'Websites',
    php: '₱35,000',
    usd: '$2,000',
    what: 'A Starter or Business website, built on the platform that suits you: our own fast build, Squarespace, or WordPress.',
  },
  {
    name: 'Online stores',
    php: '₱90,000',
    usd: '$4,500',
    what: 'A Shopify, WooCommerce or fully custom store with payments, shipping and order emails.',
  },
  {
    name: 'Business systems',
    php: '₱30,000',
    usd: '$1,200',
    what: 'A system built for your own process, from one workflow to a whole department. Sized after a call; the price is fixed before work starts.',
  },
  {
    name: 'Automations and AI helpers',
    php: '₱24,000',
    usd: '$900',
    what: 'Work your team repeats every day, done for them: connected apps, automatic reports, an AI helper that answers from your own information.',
  },
  {
    name: 'Care plans',
    php: '₱3,500',
    usd: '$95',
    per: 'a month',
    what: 'Optional upkeep after launch: updates, backups, uptime watch and a set number of hours for small changes.',
  },
]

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
