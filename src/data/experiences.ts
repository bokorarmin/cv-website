import type { Dictionary } from '../i18n';

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const getExperiences = (dict: Dictionary): Experience[] => {
  const { exp0, exp1, exp2, exp3 } = dict.landing.experience;

  return [
    {
      id: '0',
      company: exp0.company,
      position: exp0.position,
      period: exp0.period,
      description: exp0.description,
      responsibilities: [exp0.resp1, exp0.resp2, exp0.resp3, exp0.resp4],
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
      company: exp1.company,
      position: exp1.position,
      period: exp1.period,
      description: exp1.description,
      responsibilities: [exp1.resp1, exp1.resp2, exp1.resp3],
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
      company: exp2.company,
      position: exp2.position,
      period: exp2.period,
      description: exp2.description,
      responsibilities: [exp2.resp1, exp2.resp2, exp2.resp3],
      technologies: ['JavaScript', 'Java', 'React', 'PostgreSQL', 'Docker'],
    },
    {
      id: '3',
      company: exp3.company,
      position: exp3.position,
      period: exp3.period,
      description: exp3.description,
      responsibilities: [exp3.resp1, exp3.resp2, exp3.resp3],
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
