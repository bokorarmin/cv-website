import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DownloadIcon from '@mui/icons-material/Download';
import {
  alpha,
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import { useTranslation } from 'react-i18next';

import { useDownloadCv } from '../../../../cv/useDownloadCv';
import { Reveal } from '../../../components/Reveal';

export const Hero = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { download, generating } = useDownloadCv();

  return (
    <Box
      component="section"
      sx={{
        // Fill at least one screen. On phones the name sits at the top and the
        // intro + buttons at the bottom, so there is no empty band.
        minHeight: '100svh',
        display: 'flex',
        alignItems: { xs: 'stretch', md: 'center' },
        pt: { xs: 13, md: 18 },
        pb: { xs: 4, md: 10 },
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: { xs: 'space-between', md: 'center' },
        }}
      >
        <Box>
          <Box>
            <Reveal immediate>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{
                  display: 'inline-flex',
                  px: 2,
                  py: 1,
                  mb: { xs: 4, md: 5 },
                  borderRadius: 999,
                  border: `1px solid ${alpha(theme.palette.text.primary, 0.15)}`,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: theme.palette.secondary.main,
                  }}
                />
                <Typography
                  variant="overline"
                  sx={{ lineHeight: 1, color: theme.palette.text.primary }}
                >
                  {t('footer.tagline')}
                </Typography>
              </Stack>
            </Reveal>

            <Reveal immediate delay={0.1}>
              <Typography
                variant="body1"
                sx={{
                  color: theme.palette.text.secondary,
                  fontWeight: 600,
                  mb: { xs: 1, md: 1.5 },
                }}
              >
                {t('landing.hero.greeting')}
              </Typography>
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontSize: 'clamp(6.25rem, 22vw, 17rem)',
                  lineHeight: 0.92,
                }}
              >
                Bokor
                <br />
                <Box
                  component="span"
                  sx={{
                    fontStyle: 'italic',
                    color: theme.palette.secondary.main,
                    pl: { xs: '0.4em', md: '0.9em' },
                  }}
                >
                  Ármin
                  <Box
                    component="span"
                    sx={{
                      color: theme.palette.text.primary,
                      fontStyle: 'normal',
                    }}
                  >
                    .
                  </Box>
                </Box>
              </Typography>
            </Reveal>
          </Box>
        </Box>

        <Reveal immediate delay={0.3}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'stretch', md: 'flex-end' }}
            spacing={{ xs: 4, md: 6 }}
            sx={{
              mt: { xs: 6, md: 8 },
              pt: { xs: 4, md: 5 },
              borderTop: `1px solid ${alpha(theme.palette.text.primary, 0.15)}`,
            }}
          >
            <Typography
              variant="body1"
              sx={{
                maxWidth: 560,
                fontSize: { xs: '1.05rem', md: '1.25rem' },
                color: theme.palette.text.secondary,
              }}
            >
              {t('landing.hero.intro')}
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{ flexShrink: 0 }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={download}
                disabled={generating}
                endIcon={
                  generating ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : (
                    <DownloadIcon />
                  )
                }
              >
                {t('footer.downloadCV')}
              </Button>
              <Button
                variant="outlined"
                size="large"
                href="#contact"
                endIcon={
                  <ArrowOutwardIcon
                    className="arrow"
                    sx={{ transition: 'transform 0.3s ease' }}
                  />
                }
                sx={{
                  color: theme.palette.text.primary,
                  borderColor: alpha(theme.palette.text.primary, 0.25),
                  '&:hover': {
                    borderColor: theme.palette.text.primary,
                    bgcolor: 'transparent',
                    '& .arrow': { transform: 'rotate(45deg)' },
                  },
                }}
              >
                {t('landing.hero.ctaContact')}
              </Button>
            </Stack>
          </Stack>
        </Reveal>
      </Container>
    </Box>
  );
};
