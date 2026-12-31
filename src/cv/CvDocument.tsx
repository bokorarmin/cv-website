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

import type { SkillGroupId } from '../data/skills';

import type { CvContent } from './cvContent';

export interface CvColors {
  page: string;
  headerBg: string;
  /** Background of the job, education and language rows. */
  card: string;
  /** Lead text and company names. */
  accent: string;
  text: string;
  textMuted: string;
}

/** The website's block colors. They always carry ink text, in both themes. */
const INK = '#10143A';
const YELLOW = '#FFC93C';
const CORAL = '#FF7A5C';
const MINT = '#45D6A2';
const SKY = '#9CCBFF';
const PINK = '#FFA9D2';

const STRIP = [YELLOW, CORAL, MINT, SKY, PINK];
const JOB_COLORS = [YELLOW, MINT, PINK, SKY];
const SKILL_COLORS: Record<SkillGroupId, string> = {
  programming: CORAL,
  frameworks: YELLOW,
  devops: SKY,
  databases: MINT,
  soft: PINK,
};
/** Sideways lean of the skill blocks, in points, as on the website. */
const LEANS = [0, 12, 3, 15, 6];
const MAX_LEAN = 15;

let fontsRegistered = false;
const registerFonts = (origin: string) => {
  if (fontsRegistered) return;
  fontsRegistered = true;
  Font.register({
    family: 'Bricolage',
    fonts: [
      { src: `${origin}/fonts/BricolageGrotesque-700.ttf`, fontWeight: 700 },
      { src: `${origin}/fonts/BricolageGrotesque-800.ttf`, fontWeight: 800 },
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
 * (name → contact → summary → experience → skills → education). Skills stay
 * comma-separated text on their blocks, which parsers read better than chips.
 */
const PAGE_X = 34;
/** Top/bottom margin of every page; the header band cancels it on page 1. */
const PAGE_Y = 16;

const makeStyles = (c: CvColors) =>
  StyleSheet.create({
    page: {
      fontFamily: 'Jakarta',
      fontSize: 8.2,
      color: c.text,
      backgroundColor: c.page,
      lineHeight: 1.38,
      paddingVertical: PAGE_Y,
    },
    header: {
      marginTop: -PAGE_Y,
      backgroundColor: c.headerBg,
      color: '#FFFFFF',
      flexDirection: 'row',
      alignItems: 'flex-end',
      paddingTop: 14,
      paddingHorizontal: PAGE_X,
      gap: 24,
    },
    heading: { alignSelf: 'center', paddingBottom: 14 },
    name: {
      fontFamily: 'Bricolage',
      fontWeight: 800,
      fontSize: 40,
      lineHeight: 1.1,
      letterSpacing: -1.6,
    },
    nameLast: { color: YELLOW },
    title: { marginTop: 2, fontSize: 11, fontWeight: 600 },
    contact: {
      marginLeft: 'auto',
      alignSelf: 'center',
      alignItems: 'flex-end',
      paddingBottom: 14,
    },
    contactRow: {
      color: '#FFFFFF',
      textDecoration: 'none',
      marginBottom: 2,
    },
    // Stands on the strip of blocks, like the photo on the website's stack
    photoFrame: {
      width: 88,
      height: 88,
      paddingTop: 3,
      paddingHorizontal: 3,
      backgroundColor: '#FFFFFF',
      borderTopLeftRadius: 14,
      borderTopRightRadius: 14,
    },
    photo: {
      width: 82,
      height: 85,
      objectFit: 'cover',
      borderTopLeftRadius: 11,
      borderTopRightRadius: 11,
    },
    strip: { flexDirection: 'row', height: 7 },
    stripBlock: { flex: 1 },
    body: { paddingHorizontal: PAGE_X, paddingTop: 12 },
    summary: { fontSize: 8.4, fontWeight: 600, color: c.accent },
    sectionTitle: {
      fontFamily: 'Bricolage',
      fontWeight: 800,
      fontSize: 16,
      lineHeight: 1.2,
      letterSpacing: -0.4,
      marginTop: 8,
      marginBottom: 4,
    },
    card: {
      flexDirection: 'row',
      marginBottom: 4,
      borderRadius: 8,
      backgroundColor: c.card,
    },
    cardEdge: {
      width: 7,
      borderTopLeftRadius: 8,
      borderBottomLeftRadius: 8,
    },
    cardBody: { flex: 1, paddingVertical: 6, paddingHorizontal: 11 },
    cardHead: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
    },
    role: {
      fontFamily: 'Bricolage',
      fontWeight: 700,
      fontSize: 11.5,
      lineHeight: 1.25,
      letterSpacing: -0.2,
    },
    period: { fontSize: 7.8, fontWeight: 600, color: c.textMuted },
    company: { fontWeight: 700, color: c.accent, marginBottom: 2 },
    companyMeta: { fontWeight: 400, color: c.textMuted },
    muted: { color: c.textMuted },
    bulletRow: { flexDirection: 'row', marginTop: 1.6 },
    bullet: {
      width: 4,
      height: 4,
      borderRadius: 1.2,
      marginTop: 3.8,
      marginRight: 7,
      backgroundColor: c.accent,
    },
    bulletText: { flex: 1 },
    tech: { marginTop: 3, fontSize: 7.8, color: c.textMuted },
    techLabel: { fontWeight: 700, color: c.text },
    // Label and skills are one line of text, so extraction keeps them together
    block: {
      marginBottom: 2,
      paddingVertical: 4,
      paddingHorizontal: 11,
      borderRadius: 7,
      color: INK,
    },
    blockLabel: {
      fontFamily: 'Bricolage',
      fontWeight: 700,
      fontSize: 10,
    },
    core: { fontWeight: 700 },
  });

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
          <View style={styles.heading}>
            <Text style={styles.name}>
              {content.name.first}{' '}
              <Text style={styles.nameLast}>{content.name.last}</Text>
            </Text>
            <Text style={styles.title}>{content.title}</Text>
          </View>
          <View style={styles.contact}>
            {content.contact.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  src={item.href}
                  style={styles.contactRow}
                >
                  {item.label}
                </Link>
              ) : (
                <Text key={item.label} style={styles.contactRow}>
                  {item.label}
                </Text>
              )
            )}
          </View>
          <View style={styles.photoFrame}>
            <Image src={`${origin}/profile.jpg`} style={styles.photo} />
          </View>
        </View>
        <View style={styles.strip}>
          {STRIP.map((color) => (
            <View
              key={color}
              style={[styles.stripBlock, { backgroundColor: color }]}
            />
          ))}
        </View>

        <View style={styles.body}>
          <Text style={styles.summary}>{content.summary}</Text>

          <Text style={styles.sectionTitle} minPresenceAhead={90}>
            Work experience
          </Text>
          {content.jobs.map((job, i) => (
            <View key={job.company} style={styles.card} wrap={false}>
              <View
                style={[
                  styles.cardEdge,
                  { backgroundColor: JOB_COLORS[i % JOB_COLORS.length] },
                ]}
              />
              <View style={styles.cardBody}>
                <View style={styles.cardHead}>
                  <Text style={styles.role}>{job.role}</Text>
                  <Text style={styles.period}>{job.period}</Text>
                </View>
                <Text style={styles.company}>
                  {job.company}
                  <Text style={styles.companyMeta}> | {job.location}</Text>
                </Text>
                {job.summary && <Text style={styles.muted}>{job.summary}</Text>}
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
            </View>
          ))}

          <View wrap={false}>
            <Text style={styles.sectionTitle}>Skills</Text>
            {content.skills.map((group, i) => {
              const lean = LEANS[i % LEANS.length];
              return (
                <View
                  key={group.id}
                  style={[
                    styles.block,
                    {
                      backgroundColor: SKILL_COLORS[group.id],
                      marginLeft: lean,
                      marginRight: MAX_LEAN - lean,
                    },
                  ]}
                >
                  <Text>
                    <Text style={styles.blockLabel}>{group.label}:</Text>
                    {'   '}
                    {group.items.map((item, n) => (
                      <Text key={item.name}>
                        <Text style={item.core ? styles.core : {}}>
                          {item.name}
                        </Text>
                        {n < group.items.length - 1 ? ', ' : ''}
                      </Text>
                    ))}
                  </Text>
                </View>
              );
            })}
            <Text style={{ marginTop: 4 }}>
              <Text style={styles.techLabel}>Languages: </Text>
              {content.spokenLanguages
                .map((lang) => `${lang.name} (${lang.level})`)
                .join(', ')}
            </Text>
          </View>

          <View wrap={false}>
            <Text style={styles.sectionTitle}>Education</Text>
            {content.education.map((item) => (
              <View key={item.title} style={styles.card}>
                <View style={[styles.cardEdge, { backgroundColor: SKY }]} />
                <View style={styles.cardBody}>
                  <View style={styles.cardHead}>
                    <Text style={styles.role}>{item.title}</Text>
                    <Text style={styles.period}>{item.period}</Text>
                  </View>
                  <Text style={styles.company}>{item.school}</Text>
                  <Text style={styles.muted}>{item.text}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};
