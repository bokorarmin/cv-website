import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { RootDocument } from '../../../components/RootDocument';
import { isLocale, LOCALIZED } from '../../../i18n';
import { buildMetadata } from '../../../lib/seo';

export { viewport } from '../../../lib/viewport';

interface LangProps {
  params: Promise<{ lang: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => LOCALIZED.map((lang) => ({ lang }));

export const generateMetadata = async ({
  params,
}: LangProps): Promise<Metadata> => {
  const { lang } = await params;
  return isLocale(lang) ? buildMetadata(lang) : {};
};

const LocalizedLayout = async ({
  children,
  params,
}: LangProps & { children: ReactNode }) => {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <RootDocument lang={lang}>{children}</RootDocument>;
};

export default LocalizedLayout;
