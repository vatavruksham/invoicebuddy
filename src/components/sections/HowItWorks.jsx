import { FileEdit, Sparkles, Send } from 'lucide-react';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SectionHeading from '../ui/SectionHeading';

const steps = [
  {
    number: '01',
    title: 'Describe the Work',
    description:
      'Tell AI who the client is and what you delivered. Paste rough notes or a scope summary — no need to format anything.',
    icon: FileEdit,
  },
  {
    number: '02',
    title: 'AI Builds Your Invoice',
    description:
      'AI drafts itemized line items, applies the right tax rate, and totals everything in your chosen currency and template.',
    icon: Sparkles,
  },
  {
    number: '03',
    title: 'Send & Get Paid',
    description:
      'Review the numbers, add payment notes, then export a polished PDF or send a payment link straight to your client.',
    icon: Send,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden bg-surface-100 py-20">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="How It Works"
            title="From Scope to Paid Invoice in 3 Steps"
            subtitle="A simple flow that turns billable work into a polished, ready-to-send invoice."
          />
        </AnimateOnScroll>

        <div className="relative mt-4 grid gap-8 md:grid-cols-3">
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden h-px bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 lg:block"
            aria-hidden="true"
          />

          {steps.map((step, index) => (
            <AnimateOnScroll key={step.number} delay={index * 120}>
              <div className="relative text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-white shadow-glow">
                  <step.icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-primary">
                  {step.number}
                </p>
                <h3 className="mb-3 font-display text-xl font-bold text-ink">{step.title}</h3>
                <p className="mx-auto max-w-sm text-sm leading-relaxed text-ink-soft">
                  {step.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
