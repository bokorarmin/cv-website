import { getDictionary, type Locale } from '../i18n';
import { buildJsonLd } from '../lib/seo';

import { About } from './About';
import { Contact } from './Contact';
import { Experience } from './Experience';
import { Header } from './Header';
import { Hero } from './Hero';
import { MobileActionBar } from './MobileActionBar';
import { Skills } from './Skills';

export const Home = ({ locale }: { locale: Locale }) => {
  const dict = getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd(locale)).replace(/</g, '\\u003c'),
        }}
      />
      <a className="skip-link" href="#main">
        {dict.header.skipToContent}
      </a>
      <Header locale={locale} dict={dict} />
      <main id="main">
        <Hero dict={dict} />
        <About dict={dict} />
        <Experience dict={dict} />
        <Skills dict={dict} />
        <Contact dict={dict} />
      </main>
      <MobileActionBar
        downloadLabel={dict.footer.downloadCV}
        errorLabel={dict.landing.contact.error}
        emailLabel={dict.footer.socials.email}
      />
    </>
  );
};
