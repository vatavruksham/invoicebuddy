import { Sparkles, LayoutTemplate, Calculator, FileDown, Users, StickyNote } from 'lucide-react';

const features = [
  {
    id: 1,
    title: 'AI Line Items',
    description:
      'Describe the work in plain language and AI drafts clear, itemized line items with quantities and rates your clients instantly understand.',
    icon: Sparkles,
    image: '/images/features/ai-line-items.jpg',
  },
  {
    id: 2,
    title: 'Invoice Templates',
    description:
      'Choose from clean, professional invoice layouts that fit freelancers, small businesses, agencies, and enterprise billing needs.',
    icon: LayoutTemplate,
    image: '/images/features/invoice-templates.jpg',
  },
  {
    id: 3,
    title: 'Automatic Tax Calculation',
    description:
      'Tax rates apply automatically based on client type and region, so subtotals, tax, and totals are always accurate — no manual math.',
    icon: Calculator,
    image: '/images/features/tax-calculation.jpg',
  },
  {
    id: 4,
    title: 'One-Click PDF Export',
    description:
      'Download a polished, branded PDF the moment your invoice is ready, or share a link your client can pay from directly.',
    icon: FileDown,
    image: '/images/features/pdf-export.jpg',
  },
  {
    id: 5,
    title: 'Client Save & Reuse',
    description:
      'Save client details once and reuse them for future invoices — no retyping names, addresses, or billing preferences.',
    icon: Users,
    image: '/images/features/client-save.jpg',
  },
  {
    id: 6,
    title: 'Payment Notes',
    description:
      'Add custom payment terms, late fee policies, and thank-you notes that keep every invoice on-brand and clear.',
    icon: StickyNote,
    image: '/images/features/payment-notes.jpg',
  },
];

export default features;
