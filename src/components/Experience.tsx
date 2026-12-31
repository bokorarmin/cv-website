import type { CSSProperties } from 'react';

import { getExperiences } from '../data/experiences';
import type { Dictionary } from '../i18n';

import styles from './Experience.module.css';
import { ExperienceRow } from './ExperienceRow';
import { Icon } from './Icon';

const COLORS = ['var(--yellow)', 'var(--mint)', 'var(--pink)', 'var(--sky)'];

export const Experience = ({ dict }: { dict: Dictionary }) => {
  const { title, subtitle } = dict.landing.experience;

  return (
    <section id="experience" className="section section-tint">
      <div className="wrap">
        <h2 className="title">{title}</h2>
        <p className="subtitle">{subtitle}</p>
        <div className={styles.list}>
          {getExperiences(dict).map((job, i) => (
            <ExperienceRow
              key={job.id}
              defaultOpen={i === 0}
              className={styles.row}
              style={{ '--tile': COLORS[i % COLORS.length] } as CSSProperties}
              summary={
                <>
                  <span className={styles.head}>
                    <h3>{job.position}</h3>
                    <span className={styles.company}>{job.company}</span>
                  </span>
                  <span className={styles.period}>{job.period}</span>
                  <span className={styles.toggle}>
                    <Icon name="plus" />
                    <Icon name="minus" />
                  </span>
                </>
              }
            >
              <div className={styles.body}>
                <p className={styles.description}>{job.description}</p>
                <div>
                  <ul className={styles.points}>
                    {job.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <ul className={styles.tech}>
                    {job.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </ExperienceRow>
          ))}
        </div>
      </div>
    </section>
  );
};
