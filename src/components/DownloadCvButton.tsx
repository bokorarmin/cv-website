'use client';

import type { ReactNode } from 'react';

import { useDownloadCv } from '../cv/useDownloadCv';

import { Icon } from './Icon';

interface DownloadCvButtonProps {
  errorLabel: string;
  className?: string;
  /** Full name for screen readers when the visible text is short. */
  label?: string;
  /** Custom content; the default is the label with an icon. */
  children: ReactNode;
  icon?: boolean;
}

/** Builds the CV as a PDF in the current theme and downloads it. */
export const DownloadCvButton = ({
  errorLabel,
  className,
  label,
  children,
  icon = true,
}: DownloadCvButtonProps) => {
  const { download, generating, failed } = useDownloadCv();

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={download}
        aria-label={label}
        title={label}
        aria-busy={generating || undefined}
      >
        {children}
        {icon &&
          (generating ? (
            <span className="spinner" aria-hidden />
          ) : (
            <Icon name="download" />
          ))}
      </button>
      {failed && (
        <span role="alert" className="toast">
          {errorLabel}
        </span>
      )}
    </>
  );
};
