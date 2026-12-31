import type { CSSProperties } from 'react';

import { SPOKEN_LANGUAGES } from '../data/skills';
import { LAYER_COLORS, STACK } from '../data/stack';
import type { Dictionary } from '../i18n';

import styles from './Skills.module.css';

export const Skills = ({ dict }: { dict: Dictionary }) => {
  const { skills } = dict.landing;

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2 className="title">{skills.title}</h2>
        <p className="subtitle">{skills.subtitle}</p>
        <p className={styles.legend}>
          <span aria-hidden /> {skills.core}
        </p>

        <div className={styles.stack}>
          {STACK.map((group) => (
            <div
              key={group.id}
              id={`skills-${group.id}`}
              className={styles.layer}
              style={{ '--tile': LAYER_COLORS[group.id] } as CSSProperties}
            >
              <h3>{skills.groups[group.id]}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name} data-core={item.core}>
                    {item.id ? skills.items[item.id] : item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className={styles.languagesTitle}>{skills.languagesTitle}</h3>
        <dl className={styles.languages}>
          {SPOKEN_LANGUAGES.map((lang) => (
            <div key={lang.id}>
              <dt>{skills.languages[lang.id]}</dt>
              <dd>{skills.levels[lang.level]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
