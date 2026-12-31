/**
 * Skills, education and languages: the single source for both the website
 * and the generated CV. The English text here goes on the CV; the website
 * shows the translations looked up by the `id`s below.
 */

export type SkillGroupId =
  | 'programming'
  | 'frameworks'
  | 'devops'
  | 'databases'
  | 'soft';

/** Skills that are plain words (not product names) and get translated. */
export type TranslatedSkillId =
  | 'cicd'
  | 'redundantInfra'
  | 'ownership'
  | 'communication'
  | 'collaboration'
  | 'problemSolving'
  | 'adaptability'
  | 'empathy';

export interface SkillItem {
  name: string;
  /** Strongest skills; set in bold on the CV and highlighted on the site. */
  core?: boolean;
  /** Set for skills whose name is translated on the website. */
  id?: TranslatedSkillId;
}

export interface SkillGroup {
  id: SkillGroupId;
  label: string;
  /** Strongest skills first. */
  items: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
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
    id: 'frameworks',
    label: 'Frameworks',
    items: [
      { name: 'React', core: true },
      { name: 'NestJS', core: true },
      { name: 'Spring Boot', core: true },
      { name: 'Ktor', core: true },
      { name: 'Capacitor', core: true },
      { name: 'Material UI', core: true },
      { name: 'Express.js' },
      { name: 'Django' },
      { name: 'Gin' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    items: [
      { name: 'CI/CD pipelines', core: true, id: 'cicd' },
      { name: 'Docker', core: true },
      {
        name: 'Redundant, highly available infrastructure',
        core: true,
        id: 'redundantInfra',
      },
      { name: 'Git' },
    ],
  },
  {
    id: 'databases',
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
    id: 'soft',
    label: 'Soft skills',
    items: [
      { name: 'Ownership', id: 'ownership' },
      { name: 'Communication', id: 'communication' },
      { name: 'Collaboration', id: 'collaboration' },
      { name: 'Problem-solving', id: 'problemSolving' },
      { name: 'Adaptability', id: 'adaptability' },
      { name: 'Empathy', id: 'empathy' },
    ],
  },
];

export type EducationId = 'codecool';

export interface EducationItem {
  id: EducationId;
  title: string;
  school: string;
  period: string;
  text: string;
}

/** Shown on the CV only, not on the website. */
export const EDUCATION: EducationItem[] = [
  {
    id: 'codecool',
    title: 'Full-Stack Development Program',
    school: 'Codecool',
    period: '2023 – 2024',
    text: 'Intensive program covering frontend, backend and databases through team sprints, agile collaboration, hands-on projects and formal assessments.',
  },
];

export type LanguageId = 'hungarian' | 'english' | 'spanish';
export type LanguageLevel = 'native' | 'fluent' | 'basic';

export interface SpokenLanguage {
  id: LanguageId;
  name: string;
  level: LanguageLevel;
}

const LEVEL_LABELS: Record<LanguageLevel, string> = {
  native: 'Native',
  fluent: 'Fluent',
  basic: 'Basic',
};

/** English level label, as printed on the CV. */
export const levelLabel = (level: LanguageLevel) => LEVEL_LABELS[level];

export const SPOKEN_LANGUAGES: SpokenLanguage[] = [
  { id: 'hungarian', name: 'Hungarian', level: 'native' },
  { id: 'english', name: 'English', level: 'native' },
  { id: 'spanish', name: 'Spanish', level: 'basic' },
];
