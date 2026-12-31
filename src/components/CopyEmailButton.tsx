'use client';

import { useEffect, useState } from 'react';

import { Icon } from './Icon';

export const CopyEmailButton = ({
  email,
  label,
  copiedLabel,
}: {
  email: string;
  label: string;
  copiedLabel: string;
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address is right there to select by hand
    }
  };

  return (
    <button type="button" className="btn btn-ink" onClick={copy}>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
      <Icon name={copied ? 'check' : 'copy'} />
    </button>
  );
};
