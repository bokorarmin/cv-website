import type { ReactNode } from 'react';

import { RootDocument } from '../../components/RootDocument';
import { DEFAULT_LOCALE } from '../../i18n';
import { buildMetadata } from '../../lib/seo';

export { viewport } from '../../lib/viewport';

export const metadata = buildMetadata(DEFAULT_LOCALE);

const DefaultLayout = ({ children }: { children: ReactNode }) => (
  <RootDocument lang={DEFAULT_LOCALE}>{children}</RootDocument>
);

export default DefaultLayout;
