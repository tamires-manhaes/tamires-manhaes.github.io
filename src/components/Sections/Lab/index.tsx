'use client';

import { useI18n } from '@/components/providers/i18n-provider';
import { useToast } from '@/components/providers/toast-provider';

export default function Lab() {
  const { t } = useI18n();
  const { show } = useToast();

  const startProject = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent('tamires:contact-topic', { detail: 'consulting' }),
    );
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(t.lab.how.status.endpoint);
      show(t.lab.cta.copied);
    } catch {
      show(t.lab.cta.copyLink);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.contact.email);
      show(t.contact.copied);
    } catch {
      show(t.contact.copyFail);
    }
  };

  const statusRows: { key: string; value: string }[] = [
    { key: 'endpoint', value: t.lab.how.status.endpoint },
    { key: 'availability', value: t.lab.how.status.availability },
    { key: 'engagement', value: t.lab.how.status.engagement },
    { key: 'timezone', value: t.lab.how.status.timezone },
    { key: 'languages', value: t.lab.how.status.languages },
  ];

  return (
    <section id="lab" className="py-24">
      <div className="wrap px-7">
        <p className="kicker">{t.lab.kicker}</p>
        <div className="section-head">
          <h2 className="font-serif text-[clamp(34px,4.4vw,46px)] font-medium leading-tight tracking-tight">
            {t.lab.title}
          </h2>
        </div>
        <p className="intro mt-5 max-w-[680px] text-soft">{t.lab.subtitle}</p>

        <div className="lab-grid mt-12 grid grid-cols-1 gap-px border border-hair bg-hair lg:grid-cols-2">
          {t.lab.packages.map((pkg) => (
            <article
              key={pkg.code}
              className="lab-card flex flex-col gap-4 bg-background p-7 lg:p-8"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="num font-serif text-[24px] italic text-gold">
                  {pkg.code}
                </p>
                <p className="font-mono text-xs text-faint">{pkg.timeline}</p>
              </div>
              <h3 className="font-serif text-[26px] font-medium leading-snug tracking-tight">
                {pkg.title}
              </h3>
              <div className="space-y-3 text-soft">
                <p>
                  <span className="font-mono text-xs uppercase tracking-widest text-faint">
                    {pkg.forLabel}:{' '}
                  </span>
                  {pkg.for}
                </p>
                <p>
                  <span className="font-mono text-xs uppercase tracking-widest text-faint">
                    {pkg.deliverablesLabel}:{' '}
                  </span>
                  {pkg.deliverables}
                </p>
              </div>
              <ul className="stack mt-auto flex flex-wrap gap-2 pt-2 font-mono text-xs text-soft">
                {pkg.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-[2px] border border-hair bg-sink px-2 py-1"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-gold">
              {t.lab.how.title}
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-px border border-hair bg-hair md:grid-cols-3">
              {t.lab.how.steps.map((step) => (
                <div key={step.code} className="bg-background p-6">
                  <p className="font-mono text-sm text-gold">{step.code}</p>
                  <p className="mt-3 text-soft">{step.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={startProject}
                className="btn btn-gold"
              >
                {t.lab.cta.start}
              </a>
              <a href="#work" className="btn btn-line">
                {t.lab.cta.proof}
              </a>
              <button
                type="button"
                onClick={copyLink}
                className="icon-btn font-mono text-sm text-soft"
              >
                {t.lab.cta.copyLink}
              </button>
              <button
                type="button"
                onClick={copyEmail}
                className="icon-btn font-mono text-sm text-soft"
              >
                {t.lab.cta.copyEmail}
              </button>
            </div>
          </div>

          <aside
            className="term self-start overflow-hidden rounded border border-hair bg-sink font-mono text-sm leading-relaxed"
            aria-label={t.lab.title}
          >
            <div
              className="term-bar flex items-center gap-2 border-b border-hair bg-raise px-4 py-3"
              aria-hidden="true"
            >
              <i
                className="block h-2.5 w-2.5 rounded-full"
                style={{ background: '#c2683d' }}
              />
              <i
                className="block h-2.5 w-2.5 rounded-full"
                style={{ background: '#8f9055' }}
              />
              <i
                className="block h-2.5 w-2.5 rounded-full"
                style={{ background: '#c79a5b' }}
              />
              <span className="ml-2 text-xs text-faint">~/tamires/lab</span>
            </div>
            <div className="term-body p-5 pb-6">
              <p className="prompt mb-3 text-soft">
                <b className="text-gold">$</b>{' '}
                <span>{t.lab.how.status.prompt}</span>
              </p>
              <dl className="grid grid-cols-[96px_minmax(0,1fr)] gap-x-3 gap-y-1.5">
                {statusRows.map((row) => (
                  <div key={row.key} className="contents">
                    <dt className="text-faint">{row.key}</dt>
                    <dd className="text-foreground">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
