import { useTranslation } from 'react-i18next';

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const useExperiences = (): Experience[] => {
  const { t } = useTranslation();

  return [
    {
      id: '0',
      company: t('landing.experience.exp0.company'),
      position: t('landing.experience.exp0.position'),
      period: t('landing.experience.exp0.period'),
      description: t('landing.experience.exp0.description'),
      responsibilities: [
        t('landing.experience.exp0.resp1'),
        t('landing.experience.exp0.resp2'),
        t('landing.experience.exp0.resp3'),
        t('landing.experience.exp0.resp4'),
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
      id: '1',
      company: t('landing.experience.exp1.company'),
      position: t('landing.experience.exp1.position'),
      period: t('landing.experience.exp1.period'),
      description: t('landing.experience.exp1.description'),
      responsibilities: [
        t('landing.experience.exp1.resp1'),
        t('landing.experience.exp1.resp2'),
        t('landing.experience.exp1.resp3'),
      ],
      technologies: [
        'TypeScript',
        'React',
        'NestJS',
        'Kotlin',
        'Ktor',
        'PostgreSQL',
        'MySQL',
      ],
    },
    {
      id: '2',
      company: t('landing.experience.exp2.company'),
      position: t('landing.experience.exp2.position'),
      period: t('landing.experience.exp2.period'),
      description: t('landing.experience.exp2.description'),
      responsibilities: [
        t('landing.experience.exp2.resp1'),
        t('landing.experience.exp2.resp2'),
        t('landing.experience.exp2.resp3'),
      ],
      technologies: ['JavaScript', 'Java', 'React', 'PostgreSQL', 'Docker'],
    },
    {
      id: '3',
      company: t('landing.experience.exp3.company'),
      position: t('landing.experience.exp3.position'),
      period: t('landing.experience.exp3.period'),
      description: t('landing.experience.exp3.description'),
      responsibilities: [
        t('landing.experience.exp3.resp1'),
        t('landing.experience.exp3.resp2'),
        t('landing.experience.exp3.resp3'),
      ],
      technologies: [
        'JavaScript',
        'React',
        'Node.js',
        'PostgreSQL',
        'Git',
        'Java',
        'Docker',
        'Spring Boot',
        'MongoDB',
      ],
    },
  ];
};

export const uniqueTechnologies = (experiences: Experience[]) =>
  Array.from(new Set(experiences.flatMap((e) => e.technologies)));
