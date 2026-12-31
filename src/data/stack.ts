import { SKILL_GROUPS, type SkillGroupId } from './skills';

/** Top layer first: what users see, down to what everything rests on. */
const STACK_ORDER: SkillGroupId[] = [
  'frameworks',
  'programming',
  'databases',
  'devops',
  'soft',
];

/** One color per layer, shared by the hero stack and the skills section. */
export const LAYER_COLORS: Record<SkillGroupId, string> = {
  frameworks: 'var(--yellow)',
  programming: 'var(--coral)',
  databases: 'var(--mint)',
  devops: 'var(--sky)',
  soft: 'var(--pink)',
};

export const STACK = STACK_ORDER.map(
  (id) => SKILL_GROUPS.find((group) => group.id === id)!
);
