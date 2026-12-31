'use client';

import { type CSSProperties, type ReactNode, useRef } from 'react';

import styles from './Header.module.css';
import { Icon } from './Icon';
import type { NavItem } from './NavLinks';

/** One block color per menu item, like the hero stack. */
const COLORS = ['var(--yellow)', 'var(--coral)', 'var(--mint)', 'var(--sky)'];

export const MobileMenu = ({
  items,
  menuLabel,
  closeLabel,
  children,
}: {
  items: NavItem[];
  menuLabel: string;
  closeLabel: string;
  children: ReactNode;
}) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        className={styles.menuButton}
        onClick={() => dialog.current?.showModal()}
      >
        {menuLabel}
        <Icon name="menu" />
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-label={menuLabel}>
        <button
          type="button"
          className={`icon-btn ${styles.close}`}
          onClick={close}
          aria-label={closeLabel}
        >
          <Icon name="close" />
        </button>
        <nav className={styles.dialogNav}>
          {items.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={close}
              style={
                {
                  '--tile': COLORS[i % COLORS.length],
                  '--i': i,
                } as CSSProperties
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className={styles.dialogControls}>{children}</div>
      </dialog>
    </>
  );
};
