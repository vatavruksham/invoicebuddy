const pricing = [
  {
    id: 1,
    name: 'Starter',
    price: 9,
    period: '/mo',
    description: 'Ideal for freelancers sending a handful of invoices each month.',
    features: [
      '10 AI invoices per month',
      '2 invoice templates',
      'PDF export',
      'Basic tax calculation',
      'Email support',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'Pro',
    price: 29,
    period: '/mo',
    description: 'For growing businesses billing multiple clients every month.',
    features: [
      'Unlimited AI invoices',
      'All premium templates',
      'PDF export + payment links',
      'Automatic tax calculation',
      'Client save & reuse',
      'Custom payment notes',
      'Priority support',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'Business',
    price: 59,
    period: '/mo',
    description: 'For agencies and teams managing invoicing across multiple clients.',
    features: [
      'Everything in Pro',
      'Team workspaces (up to 10 seats)',
      'Branded invoice themes',
      'Recurring invoice scheduling',
      'Bulk export tools',
      'Admin controls',
      'Dedicated success manager',
    ],
    highlighted: false,
  },
];

export const comparisonFeatures = [
  { feature: 'AI invoices', starter: '10 / mo', pro: 'Unlimited', business: 'Unlimited' },
  { feature: 'Invoice templates', starter: '2', pro: 'All', business: 'All + custom' },
  { feature: 'Automatic tax calculation', starter: 'Basic', pro: 'Full', business: 'Full' },
  { feature: 'Payment links', starter: '—', pro: 'Yes', business: 'Yes' },
  { feature: 'Client save & reuse', starter: '—', pro: 'Yes', business: 'Yes' },
  { feature: 'Recurring invoices', starter: '—', pro: '—', business: 'Yes' },
  { feature: 'Team seats', starter: '1', pro: '1', business: 'Up to 10' },
  { feature: 'Support', starter: 'Email', pro: 'Priority', business: 'Dedicated' },
];

export const faqs = [
  {
    question: 'Can I customize the look of my invoices?',
    answer:
      'Yes. Pro and Business plans include branded themes where you can add your logo, brand colors, and custom payment notes to every invoice.',
  },
  {
    question: 'Does InvoiceBuddy calculate tax automatically?',
    answer:
      'Yes. Tax rates apply automatically based on the client type and region you select, so your subtotal, tax, and total are always accurate.',
  },
  {
    question: 'Do you offer a free trial?',
    answer:
      'We do not offer a free trial. Instead, use the live AI Trial demo on the homepage to generate a sample invoice preview before you subscribe.',
  },
  {
    question: 'What formats can I export?',
    answer:
      'Every plan supports polished PDF export. Pro and Business also let you share a payable link your client can pay directly from.',
  },
  {
    question: 'Is there a satisfaction guarantee?',
    answer:
      'Absolutely. If you are not happy within 14 days of purchase, contact support for a full refund — no questions asked.',
  },
  {
    question: 'Can agencies manage multiple clients on one account?',
    answer:
      'Yes. Business includes shared workspaces, seats for your team, and bulk tools designed for agencies managing several clients at once.',
  },
];

export default pricing;
