import DownloadIcon from '@mui/icons-material/Download';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import {
  alpha,
  Box,
  Button,
  CircularProgress,
  IconButton,
  useTheme,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useDownloadCv } from '../../cv/useDownloadCv';
import { shadowTint } from '../../theme/tones';
import { CONTACT } from '../data/contact';

/**
 * Phone-only floating bar with the two main actions. It appears once the hero
 * has scrolled away and hides again when the contact section is on screen.
 */
export const MobileActionBar = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { download, generating } = useDownloadCv();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const contact = document.getElementById('contact');
      const contactInView =
        !!contact && contact.getBoundingClientRect().top < window.innerHeight;
      setVisible(pastHero && !contactInView);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Box
      sx={{
        display: { xs: 'flex', md: 'none' },
        position: 'fixed',
        left: 16,
        right: 16,
        bottom: 'calc(16px + env(safe-area-inset-bottom))',
        zIndex: 1100,
        gap: 1,
        p: 0.75,
        borderRadius: 999,
        bgcolor: alpha(theme.palette.background.paper, 0.85),
        backdropFilter: 'blur(16px) saturate(160%)',
        WebkitBackdropFilter: 'blur(16px) saturate(160%)',
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: `0 20px 40px -18px ${alpha(shadowTint(theme), 0.55)}`,
        transform: visible ? 'none' : 'translateY(140%)',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition:
          'transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.3s ease',
      }}
    >
      <Button
        variant="contained"
        fullWidth
        onClick={download}
        disabled={generating}
        endIcon={
          generating ? (
            <CircularProgress size={16} color="inherit" />
          ) : (
            <DownloadIcon />
          )
        }
        sx={{ py: 1.25 }}
      >
        {t('footer.downloadCV')}
      </Button>
      <IconButton
        href={`mailto:${CONTACT.email}`}
        aria-label={t('footer.socials.email')}
        sx={{
          width: 48,
          height: 48,
          flexShrink: 0,
          bgcolor: theme.palette.secondary.main,
          color: theme.palette.secondary.contrastText,
          '&:hover': { bgcolor: theme.palette.secondary.dark },
        }}
      >
        <MailOutlineIcon />
      </IconButton>
    </Box>
  );
};
