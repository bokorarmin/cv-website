import type { CSSProperties } from 'react';

import type { Dictionary } from '../i18n';

import styles from './About.module.css';
import { LiveValue } from './LiveValue';

/** Splits off the first sentence so it can be set as a large lead. */
const splitLead = (text: string) => {
  const match = text.match(/^(.+?[.!?])\s+(.*)$/s);
  return match ? [match[1], match[2]] : [text, ''];
};

const INK = 'var(--ink)';

/** Sketch → build → launch, as steps going up. */
const StepsArt = () => (
  <svg viewBox="0 0 160 96" aria-hidden>
    <rect
      x="8"
      y="66"
      width="44"
      height="24"
      rx="6"
      fill="none"
      stroke={INK}
      strokeWidth="3"
      strokeDasharray="6 6"
    />
    <rect x="58" y="42" width="44" height="48" rx="6" fill="#fff" />
    <rect x="108" y="14" width="44" height="76" rx="6" fill={INK} />
    <path
      d="M130 62V34m0 0-10 10m10-10 10 10"
      fill="none"
      stroke="var(--yellow)"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** A browser window with a phone in front. */
const ScreensArt = () => (
  <svg viewBox="0 0 160 96" aria-hidden>
    <rect x="8" y="8" width="116" height="82" rx="10" fill="#fff" />
    <path d="M8 18A10 10 0 0 1 18 8h96a10 10 0 0 1 10 10v8H8Z" fill={INK} />
    <circle cx="20" cy="17" r="3" fill="var(--coral)" />
    <circle cx="30" cy="17" r="3" fill="var(--yellow)" />
    <rect x="20" y="38" width="46" height="8" rx="4" fill={INK} />
    <rect x="20" y="54" width="62" height="6" rx="3" fill="var(--mint)" />
    <rect x="20" y="66" width="50" height="6" rx="3" fill="var(--mint)" />
    <rect x="100" y="28" width="48" height="66" rx="10" fill={INK} />
    <rect x="106" y="36" width="36" height="46" rx="4" fill="var(--yellow)" />
  </svg>
);

/** Two mirrored servers feeding each other: no single point of failure. */
const ServersArt = () => (
  <svg viewBox="0 0 160 96" aria-hidden>
    {[8, 104].map((x) => (
      <g key={x}>
        <rect x={x} y="18" width="48" height="26" rx="6" fill={INK} />
        <rect x={x} y="50" width="48" height="26" rx="6" fill="#fff" />
        <circle cx={x + 12} cy="31" r="4" fill="var(--mint)" />
        <circle cx={x + 12} cy="63" r="4" fill="var(--coral)" />
      </g>
    ))}
    <path
      d="M64 31h30m0 0-8-7m8 7-8 7M96 63H66m0 0 8-7m-8 7 8 7"
      fill="none"
      stroke={INK}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const About = ({ dict }: { dict: Dictionary }) => {
  const { profile } = dict.landing;
  const [lead, rest] = splitLead(profile.aboutMe);
  const [beforeAge, afterAge] = lead.split('{{age}}');

  const traits = [
    { ...profile.traits.endToEnd, color: 'var(--coral)', art: <StepsArt /> },
    { ...profile.traits.webMobile, color: 'var(--sky)', art: <ScreensArt /> },
    { ...profile.traits.devops, color: 'var(--pink)', art: <ServersArt /> },
  ];

  return (
    <section id="about" className="section">
      <div className="wrap">
        <h2 className="title">{profile.title}</h2>
        <div className={styles.text}>
          <p className={styles.lead}>
            {beforeAge}
            <LiveValue kind="age" />
            {afterAge}
          </p>
          <p className={styles.rest}>{rest}</p>
        </div>
        <ul className={styles.traits}>
          {traits.map((trait) => (
            <li
              key={trait.title}
              style={{ '--tile': trait.color } as CSSProperties}
            >
              {trait.art}
              <h3>{trait.title}</h3>
              <p>{trait.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
