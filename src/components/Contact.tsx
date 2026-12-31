import { CONTACT } from '../data/contact';
import type { Dictionary } from '../i18n';

import styles from './Contact.module.css';
import { CopyEmailButton } from './CopyEmailButton';
import { DownloadCvButton } from './DownloadCvButton';
import { Icon, type IconName } from './Icon';
import { LiveValue } from './LiveValue';

const CardContent = ({
  icon,
  label,
  value,
}: {
  icon: IconName;
  label: string;
  value: string;
}) => (
  <>
    <Icon name={icon} size={26} />
    <span className={styles.cardText}>
      <span>{label}</span>
      <strong>{value}</strong>
    </span>
  </>
);

export const Contact = ({ dict }: { dict: Dictionary }) => {
  const { contact } = dict.landing;
  const { socials } = dict.footer;
  const [beforeYear, afterYear] = dict.footer.copyright.split('{{year}}');

  return (
    <section id="contact" className={styles.contact}>
      <div className="wrap">
        <h2 className={styles.title}>
          {contact.title} <span>{contact.titleAccent}</span>
        </h2>
        <p className={styles.subtitle}>{contact.subtitle}</p>

        <div className={styles.email}>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <CopyEmailButton
            email={CONTACT.email}
            label={contact.copy}
            copiedLabel={contact.copied}
          />
        </div>

        <div className={styles.cards}>
          <a href={CONTACT.github} target="_blank" rel="me noopener noreferrer">
            <CardContent
              icon="github"
              label={socials.github}
              value="bokorarmin"
            />
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="me noopener noreferrer"
          >
            <CardContent
              icon="linkedin"
              label={socials.linkedin}
              value="in/barmin"
            />
          </a>
          <a href={CONTACT.phoneHref}>
            <CardContent
              icon="phone"
              label={socials.phone}
              value={CONTACT.phone}
            />
          </a>
          <DownloadCvButton icon={false} errorLabel={contact.error}>
            <CardContent
              icon="download"
              label="PDF"
              value={dict.footer.downloadCV}
            />
          </DownloadCvButton>
        </div>

        <footer className={styles.footer}>
          <p>
            {beforeYear}
            <LiveValue kind="year" />
            {afterYear}
          </p>
          <a href="#main">
            {dict.footer.backToTop}
            <Icon name="arrowUp" size={16} />
          </a>
        </footer>
      </div>
    </section>
  );
};
