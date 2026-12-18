import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import DownloadIcon from '@mui/icons-material/Download';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneIcon from '@mui/icons-material/Phone';
import {
  alpha,
  Box,
  ButtonBase,
  Container,
  Grid,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { useDownloadCv } from '../../cv/useDownloadCv';
import { CONTACT } from '../data/contact';

import { Reveal } from './Reveal';

interface ContactCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  onClick?: () => void;
  busy?: boolean;
  external?: boolean;
}

const ContactCard = ({
  icon,
  label,
  value,
  href,
  onClick,
  busy,
  external,
}: ContactCardProps) => {
  const theme = useTheme();
  const fg = theme.palette.primary.contrastText;

  return (
    <Box
      component={onClick ? 'button' : 'a'}
      href={href}
      onClick={onClick}
      aria-busy={busy || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      sx={{
        width: '100%',
        font: 'inherit',
        textAlign: 'left',
        cursor: busy ? 'progress' : 'pointer',
        bgcolor: 'transparent',
        opacity: busy ? 0.7 : 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 4,
        height: '100%',
        p: { xs: 2.5, md: 3 },
        borderRadius: 4,
        color: fg,
        textDecoration: 'none',
        border: `1px solid ${alpha(fg, 0.18)}`,
        transition: 'all 0.35s cubic-bezier(0.2, 0.7, 0.2, 1)',
        '& .card-arrow': { transition: 'transform 0.35s ease' },
        '&:hover': {
          bgcolor: theme.palette.secondary.main,
          color: theme.palette.secondary.contrastText,
          borderColor: theme.palette.secondary.main,
          transform: 'translateY(-4px)',
          '& .card-arrow': { transform: 'rotate(45deg)' },
        },
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box sx={{ display: 'flex', '& svg': { fontSize: 26 } }}>{icon}</Box>
        <ArrowOutwardIcon className="card-arrow" sx={{ fontSize: 20 }} />
      </Stack>
      <Box>
        <Typography
          variant="overline"
          sx={{ display: 'block', opacity: 0.7, lineHeight: 1.5 }}
        >
          {label}
        </Typography>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: { xs: '0.9rem', md: '1rem' },
            wordBreak: 'break-word',
          }}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );
};

export const Footer = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const fg = theme.palette.primary.contrastText;
  const year = new Date().getFullYear();
  const { download, generating } = useDownloadCv();

  const cards: ContactCardProps[] = [
    {
      icon: <GitHubIcon />,
      label: t('footer.socials.github'),
      value: 'bokorarmin',
      href: CONTACT.github,
      external: true,
    },
    {
      icon: <LinkedInIcon />,
      label: t('footer.socials.linkedin'),
      value: 'in/barmin',
      href: CONTACT.linkedin,
      external: true,
    },
    {
      icon: <PhoneIcon />,
      label: t('footer.socials.phone'),
      value: CONTACT.phone,
      href: CONTACT.phoneHref,
    },
    {
      icon: <DownloadIcon />,
      label: 'PDF',
      value: t('footer.downloadCV'),
      onClick: download,
      busy: generating,
    },
  ];

  return (
    <Box
      component="section"
      id="contact"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: theme.palette.primary.main,
        color: fg,
        borderRadius: { xs: '32px 32px 0 0', md: '56px 56px 0 0' },
        pt: { xs: 8, md: 16 },
        pb: { xs: 4, md: 4 },
        mt: { xs: 4, md: 8 },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Reveal>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
            <Typography
              variant="overline"
              sx={{ color: theme.palette.secondary.light, lineHeight: 1 }}
            >
              03
            </Typography>
            <Box sx={{ width: 48, height: '1px', bgcolor: alpha(fg, 0.4) }} />
            <Typography variant="overline" sx={{ lineHeight: 1, opacity: 0.8 }}>
              {t('landing.contact.label')}
            </Typography>
          </Stack>

          <Typography
            variant="h2"
            sx={{ fontSize: 'clamp(2.75rem, 8vw, 7rem)', maxWidth: 1000 }}
          >
            {t('landing.contact.title')}{' '}
            <Box
              component="em"
              sx={{ fontStyle: 'italic', color: theme.palette.secondary.light }}
            >
              {t('landing.contact.titleAccent')}
            </Box>
          </Typography>

          <Typography
            variant="body1"
            sx={{ mt: 3, maxWidth: 520, opacity: 0.8, fontSize: '1.15rem' }}
          >
            {t('landing.contact.subtitle')}
          </Typography>
        </Reveal>

        <Reveal delay={0.1}>
          <Box
            component="a"
            href={`mailto:${CONTACT.email}`}
            sx={{
              mt: { xs: 5, md: 8 },
              display: 'inline-flex',
              alignItems: 'center',
              gap: { xs: 1.5, md: 3 },
              color: fg,
              textDecoration: 'none',
              position: 'relative',
              pb: 1,
              '&::after': {
                content: '""',
                position: 'absolute',
                left: 0,
                bottom: 0,
                height: '2px',
                width: '100%',
                bgcolor: alpha(fg, 0.3),
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                left: 0,
                bottom: 0,
                height: '2px',
                width: 0,
                zIndex: 1,
                bgcolor: theme.palette.secondary.main,
                transition: 'width 0.6s cubic-bezier(0.2, 0.7, 0.2, 1)',
              },
              '&:hover::before': { width: '100%' },
              '&:hover .mail-arrow': {
                transform: 'rotate(45deg)',
                bgcolor: theme.palette.secondary.main,
                color: theme.palette.secondary.contrastText,
              },
            }}
          >
            <EmailIcon sx={{ fontSize: { xs: 28, md: 44 }, opacity: 0.8 }} />
            <Typography
              component="span"
              sx={{
                fontFamily: theme.typography.h1.fontFamily,
                fontSize: 'clamp(1.1rem, 4.6vw, 3.75rem)',
                lineHeight: 1.1,
                wordBreak: 'break-all',
              }}
            >
              {CONTACT.email}
            </Typography>
            <Box
              className="mail-arrow"
              sx={{
                flexShrink: 0,
                width: { xs: 44, md: 64 },
                height: { xs: 44, md: 64 },
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                border: `1px solid ${alpha(fg, 0.3)}`,
                transition: 'all 0.35s ease',
              }}
            >
              <ArrowOutwardIcon />
            </Box>
          </Box>
        </Reveal>

        <Grid
          container
          spacing={{ xs: 1.5, md: 2 }}
          sx={{ mt: { xs: 5, md: 10 } }}
        >
          {cards.map((card, i) => (
            <Grid key={card.label} size={{ xs: 6, md: 3 }}>
              <Reveal delay={0.05 * i} sx={{ height: '100%' }}>
                <ContactCard {...card} />
              </Reveal>
            </Grid>
          ))}
        </Grid>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
          sx={{
            mt: { xs: 6, md: 12 },
            pt: 3,
            borderTop: `1px solid ${alpha(fg, 0.15)}`,
          }}
        >
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            {t('footer.copyright').replace(/\d{4}/, String(year))}
          </Typography>
          <ButtonBase
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            sx={{
              gap: 1,
              fontWeight: 600,
              fontSize: '0.875rem',
              borderRadius: 999,
              px: 2,
              py: 1,
              border: `1px solid ${alpha(fg, 0.25)}`,
              transition: 'all 0.3s ease',
              '&:hover': {
                bgcolor: fg,
                color: theme.palette.primary.main,
              },
            }}
          >
            {t('footer.backToTop')}
            <ArrowUpwardIcon sx={{ fontSize: 16 }} />
          </ButtonBase>
        </Stack>
      </Container>
    </Box>
  );
};
