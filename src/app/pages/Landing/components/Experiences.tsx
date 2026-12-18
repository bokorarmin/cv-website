import AddIcon from '@mui/icons-material/Add';
import {
  alpha,
  Box,
  ButtonBase,
  Collapse,
  Grid,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { accentText, shadowTint } from '../../../../theme/tones';
import { Accent } from '../../../components/Accent';
import { Reveal } from '../../../components/Reveal';
import { SectionHeading } from '../../../components/SectionHeading';
import { Experience, useExperiences } from '../../../data/useExperiences';

/** Room left for the floating header, matching `section[id]` scroll margin. */
const HEADER_OFFSET = 96;

/**
 * After a row opens (and the one above it has closed), scroll so the opened
 * row starts at the top of the screen. Waits until the rows stop moving.
 */
const scrollToWhenSettled = (el: HTMLElement) => {
  const startedAt = performance.now();
  let lastTop = el.getBoundingClientRect().top;
  let stillFrames = 0;

  const step = () => {
    const top = el.getBoundingClientRect().top;
    stillFrames = Math.abs(top - lastTop) < 0.5 ? stillFrames + 1 : 0;
    lastTop = top;
    if (stillFrames < 5 && performance.now() - startedAt < 1500) {
      requestAnimationFrame(step);
      return;
    }
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: window.scrollY + top - HEADER_OFFSET,
      behavior: reduceMotion ? 'instant' : 'smooth',
    });
  };
  // Start after the click has re-rendered and the rows begin to move
  setTimeout(() => requestAnimationFrame(step), 50);
};

const ExperienceRow = ({
  experience,
  index,
  open,
  onToggle,
}: {
  experience: Experience;
  index: number;
  open: boolean;
  onToggle: () => void;
}) => {
  const theme = useTheme();
  const panelId = `experience-panel-${experience.id}`;

  return (
    <Box
      sx={{
        borderRadius: { xs: '24px', md: '32px' },
        bgcolor: theme.palette.background.paper,
        border: `1px solid ${
          open
            ? alpha(theme.palette.secondary.main, 0.55)
            : theme.palette.divider
        }`,
        boxShadow: open
          ? `0 30px 60px -45px ${alpha(shadowTint(theme), 0.6)}`
          : 'none',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, box-shadow 0.4s ease',
        '&:hover': {
          borderColor: alpha(theme.palette.secondary.main, 0.55),
        },
      }}
    >
      <ButtonBase
        onClick={(event) => {
          const row = event.currentTarget.parentElement;
          if (!open && row) scrollToWhenSettled(row);
          onToggle();
        }}
        aria-expanded={open}
        aria-controls={panelId}
        sx={{
          width: '100%',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: { xs: 2, md: 4 },
          px: { xs: 2.5, md: 5 },
          py: { xs: 2.5, md: 4 },
          '&:hover .exp-toggle': {
            bgcolor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            borderColor: theme.palette.primary.main,
          },
        }}
      >
        <Typography
          sx={{
            fontFamily: theme.typography.h1.fontFamily,
            fontStyle: 'italic',
            fontSize: { xs: '2.25rem', md: '3.25rem' },
            lineHeight: 1,
            minWidth: { xs: 44, md: 72 },
            color: open
              ? theme.palette.secondary.main
              : alpha(theme.palette.text.primary, 0.25),
            transition: 'color 0.3s ease',
          }}
        >
          0{index + 1}
        </Typography>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="overline"
            sx={{
              display: 'block',
              lineHeight: 1.6,
              color: theme.palette.text.secondary,
            }}
          >
            {experience.period}
          </Typography>
          <Typography variant="h3" component="h3">
            {experience.position}
          </Typography>
          <Typography
            sx={{
              mt: 0.25,
              fontWeight: 600,
              color: accentText(theme),
            }}
          >
            {experience.company}
          </Typography>
        </Box>

        <Box
          className="exp-toggle"
          sx={{
            flexShrink: 0,
            width: { xs: 40, md: 52 },
            height: { xs: 40, md: 52 },
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            border: `1px solid ${alpha(theme.palette.text.primary, 0.2)}`,
            transition: 'all 0.35s ease',
            transform: open ? 'rotate(45deg)' : 'none',
            ...(open && {
              bgcolor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              borderColor: theme.palette.primary.main,
            }),
          }}
        >
          <AddIcon />
        </Box>
      </ButtonBase>

      <Collapse in={open} id={panelId}>
        <Box
          sx={{
            mx: { xs: 2.5, md: 5 },
            pt: { xs: 2.5, md: 4 },
            pb: { xs: 3, md: 5 },
            borderTop: `1px dashed ${theme.palette.divider}`,
          }}
        >
          <Grid container spacing={{ xs: 3, md: 6 }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography
                variant="h4"
                component="p"
                sx={{ fontSize: { xs: '1.3rem', md: '1.7rem' } }}
              >
                {experience.description}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack
                component="ul"
                spacing={1.5}
                sx={{ m: 0, p: 0, listStyle: 'none' }}
              >
                {experience.responsibilities.map((item) => (
                  <Stack
                    component="li"
                    key={item}
                    direction="row"
                    spacing={1.5}
                    alignItems="flex-start"
                  >
                    {/* One text line tall, so the dot centers on the first line */}
                    <Typography
                      component="span"
                      variant="body1"
                      aria-hidden
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        flexShrink: 0,
                        '&::before': { content: '"\\200B"', width: 0 },
                      }}
                    >
                      <Box
                        component="span"
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          bgcolor: theme.palette.secondary.main,
                        }}
                      />
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ color: theme.palette.text.secondary }}
                    >
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 3 }}>
                {experience.technologies.map((tech) => (
                  <Box
                    key={tech}
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 999,
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      bgcolor: alpha(theme.palette.primary.main, 0.08),
                      color: theme.palette.primary.main,
                    }}
                  >
                    {tech}
                  </Box>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Collapse>
    </Box>
  );
};

export const Experiences = () => {
  const { t } = useTranslation();
  const experiences = useExperiences();
  const [openId, setOpenId] = useState<string | null>(
    experiences[0]?.id ?? null
  );

  return (
    <Box component="section" id="experience" sx={{ py: { xs: 9, md: 16 } }}>
      <SectionHeading
        index="02"
        label={t('landing.experience.label')}
        title={
          <>
            {t('landing.experience.title')}
            <Accent>.</Accent>
          </>
        }
        subtitle={t('landing.experience.subtitle')}
      />

      <Stack spacing={{ xs: 1.5, md: 2 }}>
        {experiences.map((experience, index) => (
          <Reveal key={experience.id} delay={index * 0.08}>
            <ExperienceRow
              experience={experience}
              index={index}
              open={openId === experience.id}
              onToggle={() =>
                setOpenId((current) =>
                  current === experience.id ? null : experience.id
                )
              }
            />
          </Reveal>
        ))}
      </Stack>
    </Box>
  );
};
