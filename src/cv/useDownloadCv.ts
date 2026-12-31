'use client';

import { useCallback, useState } from 'react';

import { currentTheme } from '../lib/theme';

import { downloadCv } from './downloadCv';

export const useDownloadCv = () => {
  const [generating, setGenerating] = useState(false);
  const [failed, setFailed] = useState(false);

  const download = useCallback(async () => {
    if (generating) return;
    setGenerating(true);
    setFailed(false);
    try {
      await downloadCv(currentTheme());
    } catch (error) {
      console.error('Could not generate the CV', error);
      setFailed(true);
    } finally {
      setGenerating(false);
    }
  }, [generating]);

  return { download, generating, failed };
};
