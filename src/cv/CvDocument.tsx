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

import type { CvContent } from './cvContent';

/** The website's light colors; the PDF cannot read CSS variables. */
const TEXT = '#10143A';
const MUTED = '#4B5179';
const LINE = '#C9CEE3';
/** The one accent: job title and employers. */
const BLUE = '#2337E6';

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
 * comma-separated text, which parsers read better than chips. Always dark on
 * white, whatever the website's theme, because a CV gets printed and forwarded.
 */
const styles = StyleSheet.create({
  page: {
    fontFamily: 'Jakarta',
    fontSize: 8.6,
    lineHeight: 1.4,
    color: TEXT,
    paddingVertical: 32,
    paddingHorizontal: 42,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  name: {
    fontFamily: 'Bricolage',
    fontWeight: 700,
    fontSize: 28,
    lineHeight: 1.1,
    letterSpacing: -0.7,
  },
  title: { marginTop: 1, fontSize: 11.5, fontWeight: 600, color: BLUE },
  contact: { flexDirection: 'row', gap: 28, marginTop: 7 },
  contactRow: { color: TEXT, textDecoration: 'none' },
  photo: { width: 82, height: 82, objectFit: 'cover', borderRadius: 4 },
  summary: { marginTop: 12 },
  sectionTitle: {
    fontFamily: 'Bricolage',
    fontWeight: 700,
    fontSize: 13,
    lineHeight: 1.2,
    marginTop: 13,
    marginBottom: 7,
    paddingBottom: 3,
    borderBottomWidth: 0.75,
    borderBottomColor: LINE,
  },
  entry: { marginBottom: 9 },
  entryHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  role: { fontSize: 10, fontWeight: 700 },
  muted: { color: MUTED },
  company: { fontWeight: 600, color: BLUE, marginBottom: 1 },
  companyMeta: { fontWeight: 400, color: MUTED },
  bulletRow: { flexDirection: 'row', marginTop: 1.8 },
  bullet: {
    width: 2.6,
    height: 2.6,
    borderRadius: 1.3,
    marginTop: 4.8,
    marginRight: 7,
    backgroundColor: MUTED,
  },
  bulletText: { flex: 1 },
  tech: { marginTop: 3, color: MUTED },
  // Label and skills are one line of text, so extraction keeps them together
  skillRow: { marginBottom: 2.5 },
  strong: { fontWeight: 600, color: TEXT },
});

interface CvDocumentProps {
  content: CvContent;
  origin: string;
}

export const CvDocument = ({ content, origin }: CvDocumentProps) => {
  registerFonts(origin);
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
          <View>
            <Text style={styles.name}>{fullName}</Text>
            <Text style={styles.title}>{content.title}</Text>
            <View style={styles.contact}>
              {[content.contact.slice(0, 3), content.contact.slice(3)].map(
                (column) => (
                  <View key={column[0].label}>
                    {column.map((item) =>
                      item.href ? (
                        <Link
                          key={item.label}
                          src={item.href}
                          style={styles.contactRow}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <Text key={item.label}>{item.label}</Text>
                      )
                    )}
                  </View>
                )
              )}
            </View>
          </View>
          <Image src={`${origin}/profile.jpg`} style={styles.photo} />
        </View>

        <Text style={styles.summary}>{content.summary}</Text>

        <Text style={styles.sectionTitle} minPresenceAhead={90}>
          Work experience
        </Text>
        {content.jobs.map((job) => (
          <View key={job.company} style={styles.entry} wrap={false}>
            <View style={styles.entryHead}>
              <Text style={styles.role}>{job.role}</Text>
              <Text style={styles.muted}>{job.period}</Text>
            </View>
            <Text style={styles.company}>
              {job.company}
              <Text style={styles.companyMeta}>, {job.location}</Text>
            </Text>
            {job.summary && <Text style={styles.muted}>{job.summary}</Text>}
            {job.highlights.map((line) => (
              <View key={line} style={styles.bulletRow}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>{line}</Text>
              </View>
            ))}
            <Text style={styles.tech}>
              <Text style={styles.strong}>Technologies: </Text>
              {job.technologies.join(', ')}
            </Text>
          </View>
        ))}

        <View wrap={false}>
          <Text style={styles.sectionTitle}>Skills</Text>
          {content.skills.map((group) => (
            <Text key={group.id} style={styles.skillRow}>
              <Text style={styles.strong}>{group.label}: </Text>
              {group.items.map((item) => item.name).join(', ')}
            </Text>
          ))}
          <Text style={styles.skillRow}>
            <Text style={styles.strong}>Languages: </Text>
            {content.spokenLanguages
              .map((lang) => `${lang.name} (${lang.level})`)
              .join(', ')}
          </Text>
        </View>

        <View wrap={false}>
          <Text style={styles.sectionTitle}>Education</Text>
          {content.education.map((item) => (
            <View key={item.title} style={styles.entry}>
              <View style={styles.entryHead}>
                <Text style={styles.role}>{item.title}</Text>
                <Text style={styles.muted}>{item.period}</Text>
              </View>
              <Text style={styles.company}>{item.school}</Text>
              <Text style={styles.muted}>{item.text}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};
