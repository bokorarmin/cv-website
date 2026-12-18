import { BIRTH_DATE, yearsSince } from '../app/data/profile';

export interface CvJob {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface CvSkillGroup {
  label: string;
  /** Strongest skills first; `core` ones are set in bold. */
  items: { name: string; core?: boolean }[];
}

/**
 * Everything that goes on the generated CV. Edit here to update the PDF.
 *
 * Written to be read by people and by parsers (ATS / AI screeners): plain
 * section names, one fact per bullet, skills as text rather than ratings.
 */
export const getCvContent = (now = new Date()) => {
  const age = yearsSince(BIRTH_DATE, now);

  return {
    name: { first: 'Bokor', last: 'Ármin' },
    title: 'Full-Stack Developer',
    keywords: [
      'Full-Stack Developer',
      'Software Engineer',
      'TypeScript',
      'React',
      'NestJS',
      'Node.js',
      'Kotlin',
      'PostgreSQL',
      'Docker',
      'DevOps',
      'CI/CD',
    ],
    contact: [
      { label: 'Budapest, Hungary' },
      { label: 'armin@bokorarmin.com', href: 'mailto:armin@bokorarmin.com' },
      { label: '+36 20 323 7307', href: 'tel:+36203237307' },
      { label: 'bokorarmin.com', href: 'https://bokorarmin.com' },
      { label: 'github.com/bokorarmin', href: 'https://github.com/bokorarmin' },
      {
        label: 'linkedin.com/in/barmin',
        href: 'https://www.linkedin.com/in/barmin',
      },
    ],
    summary: `${age}-year-old full-stack developer working across TypeScript, React, NestJS and Kotlin, currently leading development at Giggle as the company's in-house engineer. I own products end to end - from architecture to web and native mobile releases - and the DevOps behind them: CI/CD, containerized deployments and redundant infrastructure with no single point of failure. I have delivered large data migrations, public-facing platforms and AI integrations, and I communicate clearly with technical and non-technical people.`,
    jobs: [
      {
        role: 'Lead Software Developer',
        company: 'Giggle',
        location: 'Budapest, Hungary',
        period: 'Apr 2026 – Present',
        summary:
          'In-house engineer leading development of the platform; coordinate external developers when the team scales up.',
        highlights: [
          'Own the technical direction of the platform: architecture, code quality, release planning and day-to-day development across the web app and native iOS and Android apps.',
          'Upgrading the infrastructure of the entire application into a redundant setup with no single point of failure.',
          'Building CI/CD pipelines and containerized (Docker) deployments, so every change is built, tested and shipped automatically.',
          'Scope, coordinate and review the work of external developers, setting standards and keeping delivery aligned with product goals.',
        ],
        technologies: [
          'TypeScript',
          'React',
          'Capacitor',
          'NestJS',
          'Prisma',
          'PostgreSQL',
          'Docker',
          'CI/CD',
        ],
      },
      {
        role: 'Full-Stack Developer',
        company: 'Terc Kft.',
        location: 'Budapest, Hungary',
        period: '2024 – May 2026',
        summary:
          'Took on responsibility beyond my level: led a small project early on and later helped interview developer candidates.',
        highlights: [
          'Migrated over 6 million records from MariaDB to PostgreSQL as part of a full overhaul of a legacy data management system, redesigning data relationships and rebuilding it with a new backend and modern frontend.',
          'Helped build and launch termekinfo.emi.hu, a website with public, user and admin interfaces, from planning through development and deployment.',
          'Worked with the data scientist to test AI models and agents and integrate them into existing systems and new projects.',
        ],
        technologies: [
          'TypeScript',
          'React',
          'Material UI',
          'Kotlin (Ktor)',
          'NestJS',
          'PostgreSQL',
        ],
      },
      {
        role: 'Software Developer',
        company: 'Világszép Alapítvány',
        location: 'Budapest, Hungary',
        period: '2024',
        summary: '',
        highlights: [
          'Sole developer of an internal data and user management system, covering UI/UX design and full-stack development in 3-week sprints.',
        ],
        technologies: ['JavaScript', 'Java', 'React', 'PostgreSQL', 'Docker'],
      },
    ] as CvJob[],
    education: [
      {
        title: 'Full-Stack Development Program',
        school: 'Codecool',
        period: '2023 – 2024',
        text: 'Intensive program covering frontend, backend and databases through team sprints, agile collaboration, hands-on projects and formal assessments.',
      },
    ],
    skills: [
      {
        label: 'Programming',
        items: [
          { name: 'TypeScript', core: true },
          { name: 'JavaScript', core: true },
          { name: 'Kotlin', core: true },
          { name: 'Java', core: true },
          { name: 'Python' },
          { name: 'Go' },
        ],
      },
      {
        label: 'Frameworks',
        items: [
          { name: 'React', core: true },
          { name: 'NestJS', core: true },
          { name: 'Spring Boot', core: true },
          { name: 'Ktor', core: true },
          { name: 'Capacitor' },
          { name: 'Material UI' },
          { name: 'Express.js' },
          { name: 'Django' },
          { name: 'Gin' },
        ],
      },
      {
        label: 'DevOps',
        items: [
          { name: 'CI/CD pipelines', core: true },
          { name: 'Docker', core: true },
          { name: 'Redundant, highly available infrastructure', core: true },
          { name: 'Git' },
        ],
      },
      {
        label: 'Databases',
        items: [
          { name: 'PostgreSQL', core: true },
          { name: 'Prisma', core: true },
          { name: 'MySQL' },
          { name: 'MariaDB' },
          { name: 'MongoDB' },
        ],
      },
      {
        label: 'Soft skills',
        items: [
          { name: 'Ownership' },
          { name: 'Communication' },
          { name: 'Collaboration' },
          { name: 'Problem-solving' },
          { name: 'Adaptability' },
          { name: 'Empathy' },
        ],
      },
    ] as CvSkillGroup[],
    spokenLanguages: [
      { name: 'Hungarian', level: 'Native' },
      { name: 'English', level: 'Fluent' },
      { name: 'Spanish', level: 'Basic' },
    ],
  };
};

export type CvContent = ReturnType<typeof getCvContent>;
