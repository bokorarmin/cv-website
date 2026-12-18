import { useTheme } from '@mui/material';
import { useCallback, useState } from 'react';

import { downloadCv } from './downloadCv';

export const useDownloadCv = () => {
  const theme = useTheme();
  const [generating, setGenerating] = useState(false);

  const download = useCallback(async () => {
    if (generating) return;
    setGenerating(true);
    try {
      await downloadCv(theme);
    } catch (error) {
      console.error('Could not generate the CV', error);
    } finally {
      setGenerating(false);
    }
  }, [generating, theme]);

  return { download, generating };
};
