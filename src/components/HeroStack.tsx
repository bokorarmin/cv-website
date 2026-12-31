import Image from 'next/image';
import type { CSSProperties } from 'react';

import styles from './Hero.module.css';

interface Layer {
  id: string;
  color: string;
  label: string;
  details: string[];
}

/** How far each block leans, from -1 (left) to 1 (right). */
const OFFSETS = [-0.35, 0.7, -0.8, 0.45, -0.1];
const PHOTO_OFFSET = 0.15;

const cssVars = (vars: Record<string, string | number>) =>
  vars as CSSProperties;

/** The tech stack as an actual stack. Blocks link to their skill group. */
export const HeroStack = ({
  layers,
  label,
  photoAlt,
}: {
  layers: Layer[];
  label: string;
  photoAlt: string;
}) => (
  <div className={styles.stack}>
    <div
      className={styles.drop}
      style={cssVars({ '--x': PHOTO_OFFSET, '--i': layers.length })}
    >
      <div className={styles.photo}>
        <Image
          src="/profile-480.webp"
          alt={photoAlt}
          width={480}
          height={480}
          preload
        />
      </div>
    </div>
    <ul className={styles.blocks} aria-label={label}>
      {layers.map((layer, i) => (
        <li
          key={layer.id}
          className={styles.drop}
          style={cssVars({ '--x': OFFSETS[i], '--i': layers.length - 1 - i })}
        >
          <a
            href={`#skills-${layer.id}`}
            className={styles.block}
            style={{ background: layer.color }}
          >
            <strong>{layer.label}</strong>
            <span className={styles.details}>
              {layer.details.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);
