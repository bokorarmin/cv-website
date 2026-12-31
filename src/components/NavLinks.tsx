'use client';

import { useActiveSection } from '../lib/useActiveSection';

import styles from './Header.module.css';

export interface NavItem {
  id: string;
  label: string;
}

export const NavLinks = ({ items }: { items: NavItem[] }) => {
  const active = useActiveSection(items.map((item) => item.id));

  return (
    <nav className={styles.nav}>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-current={active === item.id ? 'location' : undefined}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};
