import {
  Document,
  Font,
  Image,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import type { ReactNode } from 'react';

import { CvContent } from './cvContent';

export interface CvColors {
  /** Page background: white in light mode, the site's black in dark mode. */
  page: string;
  /** Name band at the top of page 1 and the text on it. */
  headerBg: string;
  onHeader: string;
  /** The italic last name in the band. */
  nameAccent: string;
  primary: string;
  accent: string;
  /** Company names; must stay readable on the page background. */
  companyText: string;
  text: string;
  textMuted: string;
  divider: string;
}

let fontsRegistered = false;
const registerFonts = (origin: string) => {
  if (fontsRegistered) return;
  fontsRegistered = true;
  Font.register({
    family: 'Fraunces',
    fonts: [
      { src: `${origin}/fonts/Fraunces-Light.ttf`, fontWeight: 300 },
      { src: `${origin}/fonts/Fraunces-Regular.ttf`, fontWeight: 400 },
      {
        src: `${origin}/fonts/Fraunces-Italic.ttf`,
        fontWeight: 400,
        fontStyle: 'italic',
      },
    ],
  });
  Font.register({
    family: 'Jakarta',
    fonts: [
      { src: `${origin}/fonts/PlusJakartaSans-Regular.ttf`, fontWeight: 400 },
      { src: `${origin}/fonts/PlusJakartaSans-SemiBold.ttf`, fontWeight: 600 },
      { src: `${origin}/fonts/PlusJakartaSans-Bold.ttf`, fontWeight: 700 },
    ],
  });
  // Keep words whole instead of hyphenating them
  Font.registerHyphenationCallback((word) => [word]);
};

/*
 * Layout notes: one reading column, so text extracts in a sensible order
 * (name → contact → summary → experience → skills → education). The serif is
 * only used for the name and section titles, which contain no ligatures that
 * could garble copied text.
 */
const LABEL_WIDTH = 92;
/** Top/bottom margin of every page; the header band cancels it on page 1. */
const PAGE_Y = 30;

const makeStyles = (c: CvColors) =>
  StyleSheet.create({
    page: {
      fontFamily: 'Jakarta',
      fontSize: 8.3,
      color: c.text,
      backgroundColor: c.page,
      lineHeight: 1.4,
      paddingTop: PAGE_Y,
      paddingBottom: PAGE_Y,
    },
    header: {
      marginTop: -PAGE_Y,
      backgroundColor: c.headerBg,
      color: c.onHeader,
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 18,
      paddingHorizontal: 36,
      gap: 18,
    },
    photoFrame: {
      width: 78,
      height: 78,
      borderRadius: 39,
      borderWidth: 2.5,
      borderColor: c.accent,
      overflow: 'hidden',
    },
    photo: { width: 73, height: 73, borderRadius: 36.5, objectFit: 'cover' },
    name: {
      fontFamily: 'Fraunces',
      fontWeight: 300,
      fontSize: 32,
      lineHeight: 1,
    },
    nameLast: { fontStyle: 'italic', fontWeight: 400, color: c.nameAccent },
    title: {
      marginTop: 6,
      fontSize: 10,
      fontWeight: 600,
      color: c.onHeader,
    },
    headerContact: {
      marginLeft: 'auto',
      alignItems: 'flex-end',
      fontSize: 8,
    },
    headerContactRow: {
      color: c.onHeader,
      textDecoration: 'none',
      marginBottom: 2.2,
    },
    accentBar: { height: 3, backgroundColor: c.accent },
    body: { paddingHorizontal: 36, paddingTop: 12 },
    section: {
      flexDirection: 'row',
      paddingVertical: 10,
      borderBottomWidth: 0.75,
      borderBottomColor: c.divider,
    },
    sectionLast: { borderBottomWidth: 0 },
    sectionLabel: {
      width: LABEL_WIDTH,
      paddingRight: 12,
      fontFamily: 'Fraunces',
      fontStyle: 'italic',
      fontSize: 12.5,
      lineHeight: 1.15,
      color: c.primary,
    },
    sectionBody: { flex: 1 },
    muted: { color: c.textMuted },
    job: { marginBottom: 8 },
    jobLast: { marginBottom: 0 },
    jobHead: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
    },
    role: { fontSize: 10.5, fontWeight: 700, color: c.text },
    period: {
      fontSize: 7.8,
      fontWeight: 600,
      color: c.textMuted,
    },
    company: {
      fontWeight: 600,
      color: c.companyText,
      marginTop: 0.5,
      marginBottom: 2.5,
    },
    companyMeta: { fontWeight: 400, color: c.textMuted },
    bulletRow: { flexDirection: 'row', marginBottom: 1.8 },
    bullet: {
      width: 3.5,
      height: 3.5,
      borderRadius: 1.75,
      backgroundColor: c.accent,
      marginTop: 4.3,
      marginRight: 7,
    },
    bulletText: { flex: 1 },
    tech: { marginTop: 2, fontSize: 7.8, color: c.textMuted },
    techLabel: { fontWeight: 700, color: c.primary },
    skillRow: { flexDirection: 'row', marginBottom: 2.5 },
    skillLabel: {
      width: 70,
      fontWeight: 700,
      color: c.primary,
    },
    skillItems: { flex: 1, color: c.textMuted },
    skillCore: { fontWeight: 600, color: c.text },
  });

type Styles = ReturnType<typeof makeStyles>;

const Section = ({
  label,
  styles,
  last,
  breakable,
  children,
}: {
  label: string;
  styles: Styles;
  last?: boolean;
  /** Long sections may continue on the next page; short ones move whole. */
  breakable?: boolean;
  children: ReactNode;
}) => (
  <View
    style={[styles.section, last ? styles.sectionLast : {}]}
    wrap={Boolean(breakable)}
    minPresenceAhead={breakable ? 90 : undefined}
  >
    <Text style={styles.sectionLabel}>{label}</Text>
    <View style={styles.sectionBody}>{children}</View>
  </View>
);

interface CvDocumentProps {
  content: CvContent;
  colors: CvColors;
  origin: string;
}

export const CvDocument = ({ content, colors, origin }: CvDocumentProps) => {
  registerFonts(origin);
  const styles = makeStyles(colors);
  const fullName = `${content.name.first} ${content.name.last}`;

  return (
    <Document
      title={`${fullName} – ${content.title} – CV`}
      author={fullName}
      subject={`Curriculum vitae of ${fullName}, ${content.title}`}
      keywords={content.keywords.join(', ')}
      creator={fullName}
      producer={fullName}
      language="en"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.photoFrame}>
            <Image src={`${origin}/profile.jpg`} style={styles.photo} />
          </View>
          <View>
            <Text style={styles.name}>
              {content.name.first}{' '}
              <Text style={styles.nameLast}>{content.name.last}</Text>
            </Text>
            <Text style={styles.title}>{content.title}</Text>
          </View>
          <View style={styles.headerContact}>
            {content.contact.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  src={item.href}
                  style={styles.headerContactRow}
                >
                  {item.label}
                </Link>
              ) : (
                <Text key={item.label} style={styles.headerContactRow}>
                  {item.label}
                </Text>
              )
            )}
          </View>
        </View>
        <View style={styles.accentBar} />

        <View style={styles.body}>
          <Section label="Summary" styles={styles}>
            <Text>{content.summary}</Text>
          </Section>

          <Section label="Experience" styles={styles} breakable>
            {content.jobs.map((job, i) => (
              <View
                key={job.company}
                style={[
                  styles.job,
                  i === content.jobs.length - 1 ? styles.jobLast : {},
                ]}
                wrap={false}
              >
                <View style={styles.jobHead}>
                  <Text style={styles.role}>{job.role}</Text>
                  <Text style={styles.period}>{job.period}</Text>
                </View>
                <Text style={styles.company}>
                  {job.company}
                  <Text style={styles.companyMeta}> | {job.location}</Text>
                </Text>
                {job.summary && (
                  <Text style={[styles.muted, { marginBottom: 3 }]}>
                    {job.summary}
                  </Text>
                )}
                {job.highlights.map((line) => (
                  <View key={line} style={styles.bulletRow}>
                    <View style={styles.bullet} />
                    <Text style={styles.bulletText}>{line}</Text>
                  </View>
                ))}
                <Text style={styles.tech}>
                  <Text style={styles.techLabel}>Technologies: </Text>
                  {job.technologies.join(', ')}
                </Text>
              </View>
            ))}
          </Section>

          <Section label="Skills" styles={styles}>
            {content.skills.map((group) => (
              <View key={group.label} style={styles.skillRow}>
                <Text style={styles.skillLabel}>{group.label}:</Text>
                <Text style={styles.skillItems}>
                  {group.items.map((item, i) => (
                    <Text key={item.name}>
                      <Text style={item.core ? styles.skillCore : {}}>
                        {item.name}
                      </Text>
                      {i < group.items.length - 1 ? ', ' : ''}
                    </Text>
                  ))}
                </Text>
              </View>
            ))}
            <View style={[styles.skillRow, { marginBottom: 0 }]}>
              <Text style={styles.skillLabel}>Languages:</Text>
              <Text style={styles.skillItems}>
                {content.spokenLanguages
                  .map((lang) => `${lang.name} (${lang.level})`)
                  .join(', ')}
              </Text>
            </View>
          </Section>

          <Section label="Education" styles={styles} last>
            {content.education.map((item) => (
              <View key={item.title} wrap={false}>
                <View style={styles.jobHead}>
                  <Text style={styles.role}>{item.title}</Text>
                  <Text style={styles.period}>{item.period}</Text>
                </View>
                <Text style={styles.company}>{item.school}</Text>
                <Text style={styles.muted}>{item.text}</Text>
              </View>
            ))}
          </Section>
        </View>
      </Page>
    </Document>
  );
};
