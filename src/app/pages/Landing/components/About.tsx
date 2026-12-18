import { alpha, Box, Grid, Stack, Typography, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { Reveal } from '../../../components/Reveal';
import { SectionHeading } from '../../../components/SectionHeading';
import { BIRTH_DATE, yearsSince } from '../../../data/profile';

/** Splits off the first sentence so it can be set as a large lead. */
const splitLead = (text: string) => {
  const match = text.match(/^(.+?[.!?])\s+(.*)$/s);
  return match ? [match[1], match[2]] : [text, ''];
};

export const About = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [lead, rest] = splitLead(
    t('landing.profile.aboutMe', { age: yearsSince(BIRTH_DATE) })
  );

  const traits = [
    t('landing.profile.traits.endToEnd'),
    t('landing.profile.traits.webMobile'),
    t('landing.profile.traits.devops'),
  ];

  return (
    <Box
      component="section"
      id="about"
      sx={{
        my: { xs: 2, md: 6 },
        px: { xs: 2.5, sm: 5, md: 10 },
        py: { xs: 7, md: 12 },
        borderRadius: { xs: '32px', md: '48px' },
        bgcolor: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <SectionHeading
        index="01"
        label={t('landing.profile.label')}
        title={t('landing.profile.title')}
      />

      <Grid container spacing={{ xs: 4, md: 10 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Reveal>
            <Typography
              variant="h4"
              component="p"
              sx={{
                color: theme.palette.text.primary,
              }}
            >
              {lead}
            </Typography>
          </Reveal>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Reveal delay={0.1}>
            <Typography
              variant="body1"
              sx={{ color: theme.palette.text.secondary }}
            >
              {rest}
            </Typography>
            <Stack
              direction="row"
              spacing={1.5}
              useFlexGap
              sx={{ mt: 4 }}
              flexWrap="wrap"
            >
              {traits.map((trait) => (
                <Box
                  key={trait}
                  sx={{
                    px: 2.5,
                    py: 1,
                    borderRadius: 999,
                    border: `1px solid ${alpha(theme.palette.text.primary, 0.2)}`,
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    transition: 'all 0.3s ease',
                    '&::before': {
                      content: '"✦"',
                      color: theme.palette.secondary.main,
                    },
                    '&:hover': {
                      bgcolor: theme.palette.primary.main,
                      color: theme.palette.primary.contrastText,
                      borderColor: theme.palette.primary.main,
                    },
                  }}
                >
                  {trait}
                </Box>
              ))}
            </Stack>
          </Reveal>
        </Grid>
      </Grid>
    </Box>
  );
};
