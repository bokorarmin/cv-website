'use client';

import { useEffect, useState } from 'react';

import { CONTACT } from '../data/contact';

import { DownloadCvButton } from './DownloadCvButton';
import { Icon } from './Icon';

/**
 * Phone-only floating bar with the two main actions. It appears once the hero
 * has scrolled away and hides again when the contact section is on screen.
 */
export const MobileActionBar = ({
  downloadLabel,
  errorLabel,
  emailLabel,
}: {
  downloadLabel: string;
  errorLabel: string;
  emailLabel: string;
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const contact = document.getElementById('contact');
      const contactInView =
        !!contact && contact.getBoundingClientRect().top < window.innerHeight;
      setVisible(pastHero && !contactInView);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="action-bar" data-visible={visible} inert={!visible}>
      <DownloadCvButton className="btn btn-blue" errorLabel={errorLabel}>
        {downloadLabel}
      </DownloadCvButton>
      <a
        className="icon-btn icon-btn-yellow"
        href={`mailto:${CONTACT.email}`}
        aria-label={emailLabel}
      >
        <Icon name="mail" />
      </a>
    </div>
  );
};
