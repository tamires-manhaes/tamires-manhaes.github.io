'use client';

import Header from '../Header';
import Footer from '../Footer';
import { I18nProvider, useI18n } from '@/components/providers/i18n-provider';
import { Locale, defaultLocale } from '@/lib/i18n/config';

function LayoutInner({ children }: { readonly children: React.ReactNode }) {
  const { t } = useI18n();

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Header />
      <main id="main" className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}

export default function Layout({
  children,
  locale = defaultLocale,
}: {
  readonly children: React.ReactNode;
  readonly locale?: Locale;
}) {
  return (
    <I18nProvider initialLocale={locale}>
      <LayoutInner>{children}</LayoutInner>
    </I18nProvider>
  );
}
