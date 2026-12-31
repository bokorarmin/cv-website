import { getCvContent } from './cvContent';

export const CV_FILE_NAME = 'Bokor_Armin_CV.pdf';

/** Builds a fresh CV PDF and downloads it. */
export const downloadCv = async () => {
  // Loaded on demand so the PDF engine never weighs down the page itself
  const [{ pdf }, { CvDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./CvDocument'),
  ]);

  const blob = await pdf(
    <CvDocument content={getCvContent()} origin={window.location.origin} />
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
