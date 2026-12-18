import { Theme } from '@mui/material';

import { getCvContent } from './cvContent';
import type { CvColors } from './CvDocument';

export const CV_FILE_NAME = 'Bokor_Armin_CV.pdf';

const colorsFromTheme = ({ palette }: Theme): CvColors => {
  const dark = palette.mode === 'dark';
  return {
    page: dark ? palette.background.default : '#FFFFFF',
    // On the dark page a light band would glare, so it uses the raised surface
    headerBg: dark ? palette.background.paper : palette.primary.main,
    onHeader: dark ? palette.text.primary : palette.primary.contrastText,
    nameAccent: dark ? palette.secondary.main : palette.secondary.light,
    primary: palette.primary.main,
    accent: palette.secondary.main,
    companyText: dark ? palette.secondary.light : palette.secondary.dark,
    text: palette.text.primary,
    textMuted: palette.text.secondary,
    divider: palette.divider,
  };
};

/** Builds a fresh CV PDF in the current theme and downloads it. */
export const downloadCv = async (theme: Theme) => {
  // Loaded on demand so the PDF engine never weighs down the page itself
  const [{ pdf }, { CvDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./CvDocument'),
  ]);

  const blob = await pdf(
    <CvDocument
      content={getCvContent()}
      colors={colorsFromTheme(theme)}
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
