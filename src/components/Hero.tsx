import { LAYER_COLORS, STACK } from '../data/stack';
import type { Dictionary } from '../i18n';

import { DownloadCvButton } from './DownloadCvButton';
import styles from './Hero.module.css';
import { HeroStack } from './HeroStack';
import { Icon } from './Icon';

export const Hero = ({ dict }: { dict: Dictionary }) => {
  const { hero, skills, profile, contact } = dict.landing;

  // Two short names per block: enough to say what the layer is about
  const layers = STACK.map((group) => ({
    id: group.id,
    color: LAYER_COLORS[group.id],
    label: skills.groups[group.id],
    details: group.items
      .slice(0, 2)
      .map((item) => (item.id ? skills.items[item.id] : item.name)),
  }));

  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.greeting}>{hero.greeting}</p>
          <h1 className={styles.name}>
            Bokor <span>Ármin</span>
          </h1>
          <p className={styles.intro}>{hero.intro}</p>
          <div className={styles.actions}>
            <DownloadCvButton
              className="btn btn-yellow"
              errorLabel={contact.error}
            >
              {dict.footer.downloadCV}
            </DownloadCvButton>
            <a className="btn btn-ghost" href="#contact">
              {hero.ctaContact}
              <Icon name="arrowOut" />
            </a>
          </div>
        </div>
        <HeroStack
          layers={layers}
          label={hero.stackLabel}
          photoAlt={profile.alt}
        />
      </div>
    </section>
  );
};
