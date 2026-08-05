import useDocumentTitle from '../hooks/useDocumentTitle';
import team from '../data/team';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import SectionHeading from '../components/ui/SectionHeading';

export default function About() {
  useDocumentTitle(
    'About',
    "Learn about InvoiceBuddy's mission to make clean, professional invoicing accessible to every freelancer and small business through AI."
  );

  return (
    <div className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="About InvoiceBuddy"
            title="Making Professional Invoicing Effortless"
            subtitle="We believe every freelancer and small business deserves fast, accurate invoicing — without spreadsheets or billing software headaches."
          />
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="max-w-3xl mx-auto mb-20">
            <div className="glass-card rounded-2xl p-8 lg:p-10">
              <h3 className="text-xl font-bold font-display text-ink mb-4">Our Story</h3>
              <p className="text-ink-soft leading-relaxed mb-4">
                InvoiceBuddy was founded in Chicago, Illinois in 2024 by freelancers, bookkeepers,
                and AI engineers who shared one frustration: billing clients took longer than the
                work itself. Spreadsheets broke, templates looked unprofessional, and tax math was
                a constant source of errors.
              </p>
              <p className="text-ink-soft leading-relaxed mb-4">
                We watched independent professionals lose hours every month formatting line items,
                double-checking totals, and chasing overdue payments because invoices went out late
                or looked unpolished.
              </p>
              <p className="text-ink-soft leading-relaxed">
                So we built an AI invoice studio that understands billing conventions, tax rules,
                and client expectations. Our mission is simple: help people get paid faster with
                invoices that look professional every single time.
              </p>
            </div>
          </div>
        </AnimateOnScroll>


        <AnimateOnScroll delay={150}>
          <div className="max-w-3xl mx-auto mb-20">
            <div className="glass-card rounded-2xl p-8 lg:p-10">
              <h3 className="text-xl font-bold font-display text-ink mb-4">Our AI</h3>
              <p className="text-ink-soft leading-relaxed">
                InvoiceBuddy applies NLP and document-understanding models to turn plain descriptions into structured invoices with line items, tax, and totals. Formatting and extraction inference are productized for freelancers and small businesses — billing software, not bookkeeping consultancy.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <SectionHeading
            eyebrow="Our Team"
            title="The People Behind InvoiceBuddy"
            subtitle="A Chicago-based team united by the belief that getting paid should never be complicated."
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <AnimateOnScroll key={member.id} delay={index * 100}>
              <div className="glass-card rounded-xl p-6 text-center h-full hover:scale-[1.02] hover:shadow-card-hover transition-all duration-300">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-primary/20"
                  loading="lazy"
                />
                <h4 className="font-semibold font-display text-ink text-lg">{member.name}</h4>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-ink-soft leading-relaxed">{member.bio}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
