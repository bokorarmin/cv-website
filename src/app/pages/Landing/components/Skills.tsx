import { alpha, Box, Grid, Stack, Typography, useTheme } from '@mui/material';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Accent } from '../../../components/Accent';
import { Reveal } from '../../../components/Reveal';
import { SectionHeading } from '../../../components/SectionHeading';
import {
  SKILL_GROUPS,
  SkillItem,
  SPOKEN_LANGUAGES,
} from '../../../data/skills';

const CORE_MARK = '✦';

const SkillChip = ({ skill }: { skill: SkillItem }) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const name = skill.id ? t(`landing.skills.items.${skill.id}`) : skill.name;

  return (
    <Box
      component="li"
      sx={{
        listStyle: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.75,
        px: 1.75,
        py: 0.75,
        borderRadius: 999,
        fontSize: '0.875rem',
        lineHeight: 1.3,
        fontWeight: skill.core ? 700 : 500,
        color: skill.core
          ? theme.palette.text.primary
          : theme.palette.text.secondary,
        border: `1px solid ${alpha(
          theme.palette.text.primary,
          skill.core ? 0.28 : 0.12
        )}`,
        ...(skill.core && {
          '&::before': {
            content: `"${CORE_MARK}"`,
            color: theme.palette.secondary.main,
            fontSize: '0.75rem',
          },
        }),
      }}
    >
      {name}
    </Box>
  );
};

const SideCard = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        p: { xs: 3, md: 3.5 },
        borderRadius: { xs: '24px', md: '28px' },
        bgcolor: theme.palette.background.default,
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Typography
        variant="overline"
        component="h3"
        sx={{
          display: 'block',
          mb: 2.5,
          lineHeight: 1,
          color: theme.palette.text.secondary,
        }}
      >
        {title}
      </Typography>
      {children}
    </Box>
  );
};

export const Skills = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Box
      component="section"
      id="skills"
      sx={{
        mb: { xs: 2, md: 6 },
        px: { xs: 2.5, sm: 5, md: 10 },
        py: { xs: 7, md: 12 },
        borderRadius: { xs: '32px', md: '48px' },
        bgcolor: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <SectionHeading
        index="03"
        label={t('landing.skills.label')}
        title={
          <>
            {t('landing.skills.title')}
            <Accent>.</Accent>
          </>
        }
        subtitle={t('landing.skills.subtitle')}
      />

      <Grid container spacing={{ xs: 5, md: 8 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack
            divider={
              <Box
                sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
                aria-hidden
              />
            }
          >
            {SKILL_GROUPS.map((group, index) => (
              <Reveal key={group.id} delay={index * 0.05}>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '150px 1fr' },
                    gap: { xs: 1.5, sm: 3 },
                    py: 2.5,
                    alignItems: 'baseline',
                  }}
                >
                  <Typography
                    component="h3"
                    sx={{
                      fontFamily: theme.typography.h1.fontFamily,
                      fontStyle: 'italic',
                      fontSize: '1.25rem',
                      lineHeight: 1.2,
                      color: theme.palette.text.primary,
                    }}
                  >
                    {t(`landing.skills.groups.${group.id}`)}
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      m: 0,
                      p: 0,
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 1,
                    }}
                  >
                    {group.items.map((skill) => (
                      <SkillChip key={skill.name} skill={skill} />
                    ))}
                  </Box>
                </Box>
              </Reveal>
            ))}
          </Stack>
          <Typography
            variant="body2"
            sx={{ mt: 2, color: theme.palette.text.secondary }}
          >
            <Box
              component="span"
              sx={{ color: theme.palette.secondary.main, mr: 0.75 }}
              aria-hidden
            >
              {CORE_MARK}
            </Box>
            {t('landing.skills.core')}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Stack spacing={2.5}>
            <Reveal delay={0.1}>
              <SideCard title={t('landing.skills.languagesTitle')}>
                <Stack component="ul" sx={{ m: 0, p: 0 }} spacing={1.5}>
                  {SPOKEN_LANGUAGES.map((lang, i) => (
                    <Stack
                      key={lang.id}
                      component="li"
                      sx={{
                        listStyle: 'none',
                        pt: i ? 1.5 : 0,
                        borderTop: i
                          ? `1px dashed ${theme.palette.divider}`
                          : 'none',
                      }}
                      direction="row"
                      justifyContent="space-between"
                      alignItems="baseline"
                      spacing={2}
                    >
                      <Typography sx={{ fontWeight: 700 }}>
                        {t(`landing.skills.languages.${lang.id}`)}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: theme.palette.text.secondary }}
                      >
                        {t(`landing.skills.levels.${lang.level}`)}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </SideCard>
            </Reveal>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};
