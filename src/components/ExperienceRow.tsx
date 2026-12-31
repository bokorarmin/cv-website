'use client';

import {
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
  useState,
} from 'react';

/** Height of the top bar (--bar-height) plus some air. */
const HEADER_OFFSET = 84;

/**
 * After a row opens (and the one above it has closed), scroll so the opened
 * row starts at the top of the screen. Waits until the rows stop moving.
 */
const scrollToWhenSettled = (el: HTMLElement) => {
  const startedAt = performance.now();
  let lastTop = el.getBoundingClientRect().top;
  let stillFrames = 0;

  const step = () => {
    const top = el.getBoundingClientRect().top;
    stillFrames = Math.abs(top - lastTop) < 0.5 ? stillFrames + 1 : 0;
    lastTop = top;
    if (stillFrames < 5 && performance.now() - startedAt < 1500) {
      requestAnimationFrame(step);
      return;
    }
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: window.scrollY + top - HEADER_OFFSET,
      behavior: reduceMotion ? 'instant' : 'smooth',
    });
  };
  // Start after the browser has toggled the rows and they begin to move
  setTimeout(() => requestAnimationFrame(step), 50);
};

/**
 * One row of the accordion. The shared `name` makes the browser close the
 * others, and a closed row's text is still in the HTML for search engines.
 */
export const ExperienceRow = ({
  defaultOpen,
  className,
  style,
  summary,
  children,
}: {
  defaultOpen: boolean;
  className: string;
  style: CSSProperties;
  summary: ReactNode;
  children: ReactNode;
}) => {
  // Mirrors the DOM, so a re-render never fights the browser's own toggling
  const [open, setOpen] = useState(defaultOpen);

  const onSummaryClick = (event: MouseEvent<HTMLElement>) => {
    const row = event.currentTarget.parentElement as HTMLDetailsElement;
    if (!row.open) scrollToWhenSettled(row);
  };

  return (
    <details
      name="experience"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      className={className}
      style={style}
    >
      <summary onClick={onSummaryClick}>{summary}</summary>
      {children}
    </details>
  );
};
