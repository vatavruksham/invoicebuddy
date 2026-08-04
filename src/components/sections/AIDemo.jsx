import { useState } from 'react';
import { Sparkles, Loader2, Receipt } from 'lucide-react';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SectionHeading from '../ui/SectionHeading';

const clientTypes = [
  { id: 'freelance', label: 'Freelance Client' },
  { id: 'smallbiz', label: 'Small Business' },
  { id: 'agency', label: 'Agency Retainer' },
  { id: 'enterprise', label: 'Enterprise' },
];

const currencies = [
  { id: 'USD', label: '$ USD', symbol: '$', rate: 1 },
  { id: 'EUR', label: '€ EUR', symbol: '€', rate: 0.92 },
  { id: 'GBP', label: '£ GBP', symbol: '£', rate: 0.79 },
  { id: 'CAD', label: 'CA$ CAD', symbol: 'CA$', rate: 1.36 },
];

const samplePrompts = [
  'Website redesign — 2 rounds of revisions, 3 landing pages',
  'Monthly social media management retainer, 12 posts',
  'Logo + brand guide package for a coffee shop',
  'Backend API integration, 20 hours of development',
  'SEO audit and 3-month optimization plan',
];

const taxByClient = {
  freelance: 0,
  smallbiz: 6.5,
  agency: 8.25,
  enterprise: 9,
};

function shorten(text, max = 60) {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (cleaned.length <= max) return cleaned;
  return `${cleaned.slice(0, max - 1).trim()}…`;
}

function buildLineItems(prompt) {
  const base = shorten(prompt, 40) || 'Project scope';
  return [
    { desc: `${base} — Discovery & planning`, qty: 1, rate: 220 },
    { desc: `${base} — Core delivery`, qty: 1, rate: 640 },
    { desc: 'Revisions & QA pass', qty: 2, rate: 85 },
  ];
}

function buildInvoice(prompt, clientType, currencyId) {
  const currency = currencies.find((c) => c.id === currencyId) || currencies[0];
  const taxRate = taxByClient[clientType] ?? 0;
  const items = buildLineItems(prompt).map((item) => ({
    ...item,
    rate: Math.round(item.rate * currency.rate),
  }));
  const subtotal = items.reduce((sum, item) => sum + item.qty * item.rate, 0);
  const tax = Math.round(subtotal * (taxRate / 100));
  const total = subtotal + tax;

  return {
    clientLabel: clientTypes.find((c) => c.id === clientType)?.label || 'Client',
    currency,
    items,
    subtotal,
    tax,
    taxRate,
    total,
    invoiceNumber: `INV-${1000 + Math.floor(Math.random() * 899)}`,
  };
}

export default function AIDemo() {
  const [clientType, setClientType] = useState('smallbiz');
  const [currencyId, setCurrencyId] = useState('USD');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [invoice, setInvoice] = useState(null);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setInvoice(null);

    const nextPrompt = prompt.trim();
    const nextClient = clientType;
    const nextCurrency = currencyId;

    setTimeout(() => {
      setInvoice(buildInvoice(nextPrompt, nextClient, nextCurrency));
      setIsGenerating(false);
    }, 1800);
  };

  return (
    <section id="demo" className="relative scroll-mt-24 overflow-hidden bg-surface-50 py-20">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="AI Trial"
            title="Draft an Invoice Preview Now"
            subtitle="Pick a client type, describe the work, choose a currency, and watch AI draft an itemized invoice with tax and totals."
          />
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="mx-auto max-w-4xl">
            <div className="overflow-hidden rounded-xl border border-primary/10 bg-white/80 shadow-card backdrop-blur-sm">
              <div className="flex items-center gap-2 border-b border-primary/10 bg-surface-100 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-primary/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-secondary/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/30" />
                <span className="ml-3 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  invoicebuddy — invoice studio
                </span>
              </div>

              <div className="p-6 lg:p-8">
                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    Client Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {clientTypes.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setClientType(c.id)}
                        className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                          clientType === c.id
                            ? 'bg-primary text-white shadow-glow'
                            : 'border border-primary/10 bg-surface-100 text-ink-soft hover:border-primary/30'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    Line Items Prompt
                  </label>
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the work you're billing for..."
                    className="w-full rounded-md border border-surface-300 bg-white px-4 py-3 text-ink placeholder-ink-muted transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {samplePrompts.map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setPrompt(sample)}
                        className="rounded-md border border-transparent bg-surface-100 px-3 py-1 text-xs text-ink-soft transition-colors hover:border-primary/20 hover:bg-primary/10 hover:text-primary"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    Currency
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {currencies.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCurrencyId(c.id)}
                        className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                          currencyId === c.id
                            ? 'bg-secondary text-white shadow-md'
                            : 'border border-primary/10 bg-surface-100 text-ink-soft hover:border-secondary/30'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                  className="btn-glow flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark py-3.5 font-semibold text-white transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Generating Invoice...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Generate Invoice
                    </>
                  )}
                </button>

                {isGenerating && (
                  <div className="mt-6 overflow-hidden text-sm text-primary/80">
                    <p className="animate-pulse">▸ Reading “{shorten(prompt, 40)}”...</p>
                    <p className="animate-pulse opacity-70">▸ Drafting line items...</p>
                    <p className="animate-pulse opacity-50">▸ Calculating tax & totals...</p>
                  </div>
                )}

                {invoice && (
                  <div className="mt-8 animate-fade-in">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
                          Generated Invoice Preview
                        </p>
                        <p className="mt-1 text-sm text-ink-soft">
                          For <span className="font-medium text-ink">{invoice.clientLabel}</span>
                          {' · '}
                          {invoice.currency.label}
                        </p>
                      </div>
                      <div className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
                        {invoice.invoiceNumber}
                      </div>
                    </div>

                    <div className="rounded-xl border border-primary/10 bg-white p-5 sm:p-6">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Receipt className="h-5 w-5 text-primary" aria-hidden="true" />
                          <h4 className="font-display text-lg font-bold text-ink">Invoice</h4>
                        </div>
                        <span className="text-xs uppercase tracking-wider text-ink-muted">
                          {invoice.clientLabel}
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-lg border border-surface-200">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="bg-surface-100 text-left text-xs uppercase tracking-wide text-ink-muted">
                              <th className="px-3 py-2 font-semibold">Description</th>
                              <th className="px-3 py-2 text-center font-semibold">Qty</th>
                              <th className="px-3 py-2 text-right font-semibold">Rate</th>
                              <th className="px-3 py-2 text-right font-semibold">Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {invoice.items.map((item, index) => (
                              <tr
                                key={item.desc}
                                className="animate-slide-deck border-t border-surface-200"
                                style={{ animationDelay: `${index * 120}ms` }}
                              >
                                <td className="px-3 py-2.5 text-ink-soft">{item.desc}</td>
                                <td className="px-3 py-2.5 text-center text-ink-soft">{item.qty}</td>
                                <td className="px-3 py-2.5 text-right text-ink-soft">
                                  {invoice.currency.symbol}
                                  {item.rate.toLocaleString()}
                                </td>
                                <td className="px-3 py-2.5 text-right font-medium text-ink">
                                  {invoice.currency.symbol}
                                  {(item.qty * item.rate).toLocaleString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-4 flex justify-end">
                        <div className="w-full max-w-xs space-y-1.5 text-sm">
                          <div className="flex justify-between text-ink-soft">
                            <span>Subtotal</span>
                            <span>
                              {invoice.currency.symbol}
                              {invoice.subtotal.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-ink-soft">
                            <span>Tax ({invoice.taxRate}%)</span>
                            <span>
                              {invoice.currency.symbol}
                              {invoice.tax.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between border-t border-surface-200 pt-1.5 text-base font-bold text-ink">
                            <span>Total Due</span>
                            <span className="text-primary">
                              {invoice.currency.symbol}
                              {invoice.total.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-center text-xs text-ink-muted">
                      Simulated preview personalized to your input. Sign up to export a branded PDF.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
