import type { ThemeName } from '../lib/site';

import { getCvContent } from './cvContent';
import type { CvColors } from './CvDocument';

export const CV_FILE_NAME = 'Bokor_Armin_CV.pdf';

/** Same values as globals.css; the PDF cannot read CSS variables. */
const CV_COLORS: Record<ThemeName, CvColors> = {
  light: {
    page: '#FFFFFF',
    headerBg: '#2337E6',
    card: '#EFF3FF',
    accent: '#2337E6',
    text: '#10143A',
    textMuted: '#4B5179',
  },
  dark: {
    page: '#0D1130',
    headerBg: '#2431B0',
    card: '#1B2258',
    accent: '#9CCBFF',
    text: '#F1F3FF',
    textMuted: '#B4BBE3',
  },
};

/** Builds a fresh CV PDF in the current theme and downloads it. */
export const downloadCv = async (theme: ThemeName) => {
  // Loaded on demand so the PDF engine never weighs down the page itself
  const [{ pdf }, { CvDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./CvDocument'),
  ]);

  const blob = await pdf(
    <CvDocument
      content={getCvContent()}
      colors={CV_COLORS[theme]}
      origin={window.location.origin}
    />
  ).toBlob();

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = CV_FILE_NAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
};
