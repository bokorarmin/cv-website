import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import {
  alpha,
  Box,
  ButtonBase,
  Fade,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { SupportedI18nLng, supportedLngs } from '../../i18n/i18n';
import { ThemeName } from '../../theme/light/ligthTheme';
import { useThemeName } from '../../theme/ThemeNameContext';
import { shadowTint } from '../../theme/tones';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = ['about', 'experience', 'skills', 'contact'];

/** Each language shown in its own name, so people can find theirs. */
const LANGUAGE_NAMES: Record<SupportedI18nLng, string> = {
  hu_HU: 'Magyar',
  en_EN: 'English',
  fr_FR: 'Français',
  de_DE: 'Deutsch',
};

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const Logo = () => {
  const theme = useTheme();
  return (
    <ButtonBase
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Bokor Ármin"
      sx={{ borderRadius: 999, px: 1 }}
    >
      <Typography
        sx={{
          fontFamily: theme.typography.h1.fontFamily,
          fontSize: '1.6rem',
          lineHeight: 1,
          color: theme.palette.text.primary,
        }}
      >
        Ármin
        <Box component="span" sx={{ color: theme.palette.secondary.main }}>
          .
        </Box>
      </Typography>
    </ButtonBase>
  );
};

const THEME_ICONS = {
  light: LightModeOutlinedIcon,
  dark: DarkModeOutlinedIcon,
} as const;

const THEME_NAMES: ThemeName[] = ['light', 'dark'];

export const Header = () => {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const { themeName, setThemeName } = useThemeName();
  const active = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langAnchor, setLangAnchor] = useState<HTMLElement | null>(null);

  const nextTheme: ThemeName = themeName === 'light' ? 'dark' : 'light';
  const themeLabel = (name: ThemeName) =>
    name === 'light' ? t('header.themeLight') : t('header.themeDark');
  const CurrentThemeIcon = THEME_ICONS[themeName];
  const currentLng = (i18n.resolvedLanguage || i18n.language || 'en_EN').split(
    '_'
  )[0];

  const navItems = [
    { id: 'about', label: t('header.navItems.title.profile') },
    { id: 'experience', label: t('header.navItems.title.experience') },
    { id: 'skills', label: t('header.navItems.title.skills') },
    { id: 'contact', label: t('header.navItems.title.footer') },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  const glass = (on: boolean) => ({
    border: `1px solid ${alpha(theme.palette.text.primary, on ? 0.1 : 0)}`,
    backgroundColor: alpha(theme.palette.background.paper, on ? 0.85 : 0),
    backdropFilter: on ? 'blur(16px) saturate(160%)' : 'none',
    WebkitBackdropFilter: on ? 'blur(16px) saturate(160%)' : 'none',
    boxShadow: on
      ? `0 10px 40px -12px ${alpha(shadowTint(theme), 0.25)}`
      : 'none',
  });

  // Desktop: separate floating pills. Phones: one shared bar (see below).
  const pillSx = {
    display: 'flex',
    alignItems: 'center',
    gap: 0.5,
    p: 0.75,
    borderRadius: 999,
    transition: 'all 0.4s cubic-bezier(0.2, 0.7, 0.2, 1)',
    [theme.breakpoints.up('md')]: glass(scrolled),
  };

  const controls = (
    <>
      <Tooltip title={`${t('header.theme')}: ${themeLabel(nextTheme)}`}>
        <ButtonBase
          onClick={() => setThemeName(nextTheme)}
          aria-label={`${t('header.theme')}: ${themeLabel(nextTheme)}`}
          sx={{
            height: 40,
            px: 1.5,
            gap: 1,
            borderRadius: 999,
            fontWeight: 600,
            fontSize: '0.85rem',
            color: theme.palette.text.primary,
            '&:hover': { bgcolor: alpha(theme.palette.text.primary, 0.06) },
          }}
        >
          <CurrentThemeIcon sx={{ fontSize: 18 }} />
          {themeLabel(themeName)}
        </ButtonBase>
      </Tooltip>
      <ButtonBase
        onClick={(e) => setLangAnchor(e.currentTarget)}
        aria-label="Language"
        sx={{
          height: 40,
          px: 1.75,
          borderRadius: 999,
          fontWeight: 700,
          fontSize: '0.8rem',
          letterSpacing: '0.08em',
          color: theme.palette.text.primary,
          '&:hover': { bgcolor: alpha(theme.palette.text.primary, 0.06) },
        }}
      >
        {currentLng.toUpperCase()}
        <KeyboardArrowDownIcon sx={{ fontSize: 18, ml: 0.25 }} />
      </ButtonBase>
      <Menu
        anchorEl={langAnchor}
        open={Boolean(langAnchor)}
        onClose={() => setLangAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: {
              mt: 1.25,
              p: 0.75,
              minWidth: 200,
              borderRadius: '18px',
              bgcolor: alpha(theme.palette.background.paper, 0.92),
              backdropFilter: 'blur(16px) saturate(160%)',
              border: `1px solid ${theme.palette.divider}`,
              boxShadow: `0 24px 60px -24px ${alpha(theme.palette.primary.dark, 0.4)}`,
            },
          },
          list: {
            sx: { p: 0, display: 'flex', flexDirection: 'column', gap: 0.25 },
          },
        }}
      >
        {supportedLngs.map((lng) => {
          const code = lng.split('_')[0];
          const selected = i18n.resolvedLanguage === lng;
          return (
            <MenuItem
              key={lng}
              selected={selected}
              onClick={() => {
                i18n.changeLanguage(lng);
                setLangAnchor(null);
              }}
              sx={{
                gap: 1.5,
                px: 1.25,
                py: 1,
                borderRadius: '12px',
                fontWeight: 600,
                fontSize: '0.9rem',
                '&:hover': { bgcolor: alpha(theme.palette.text.primary, 0.05) },
                '&.Mui-selected, &.Mui-selected:hover': {
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  color: theme.palette.primary.main,
                },
              }}
            >
              <Box
                component="span"
                sx={{
                  width: 30,
                  height: 22,
                  borderRadius: '6px',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  bgcolor: selected
                    ? theme.palette.primary.main
                    : alpha(theme.palette.text.primary, 0.07),
                  color: selected
                    ? theme.palette.primary.contrastText
                    : theme.palette.text.secondary,
                }}
              >
                {code.toUpperCase()}
              </Box>
              <Box component="span" sx={{ flex: 1 }}>
                {LANGUAGE_NAMES[lng]}
              </Box>
              {selected && <CheckIcon sx={{ fontSize: 18 }} />}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );

  return (
    <>
      <Box
        component="header"
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1200,
          px: { xs: 2, md: 4 },
          pt: { xs: 1.5, md: scrolled ? 1.5 : 3 },
          transition: 'padding 0.4s ease',
        }}
      >
        <Box
          sx={{
            maxWidth: 1280,
            mx: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderRadius: 999,
            transition: 'all 0.4s cubic-bezier(0.2, 0.7, 0.2, 1)',
            [theme.breakpoints.down('md')]: {
              ...glass(scrolled),
              pl: 1,
            },
          }}
        >
          <Box sx={pillSx}>
            <Logo />
          </Box>

          <Box
            component="nav"
            sx={{
              ...pillSx,
              display: 'none',
              [theme.breakpoints.up('md')]: {
                ...glass(scrolled),
                display: 'flex',
              },
            }}
          >
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <ButtonBase
                  key={item.id}
                  onClick={() => scrollToId(item.id)}
                  sx={{
                    px: 2.25,
                    height: 40,
                    borderRadius: 999,
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    color: isActive
                      ? theme.palette.primary.contrastText
                      : theme.palette.text.primary,
                    bgcolor: isActive
                      ? theme.palette.primary.main
                      : 'transparent',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: isActive
                        ? theme.palette.primary.main
                        : alpha(theme.palette.text.primary, 0.06),
                    },
                  }}
                >
                  {item.label}
                </ButtonBase>
              );
            })}
          </Box>

          <Box sx={pillSx}>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
              {controls}
            </Box>
            <ButtonBase
              onClick={() => setMobileOpen(true)}
              sx={{
                display: { xs: 'flex', md: 'none' },
                height: 40,
                px: 2,
                gap: 1,
                borderRadius: 999,
                fontWeight: 700,
                fontSize: '0.85rem',
                color: theme.palette.primary.contrastText,
                bgcolor: theme.palette.primary.main,
              }}
            >
              {t('header.menu')}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  '& span': {
                    display: 'block',
                    width: 14,
                    height: '1.5px',
                    bgcolor: 'currentColor',
                  },
                }}
              >
                <span />
                <span />
              </Box>
            </ButtonBase>
          </Box>
        </Box>
      </Box>

      <Fade in={mobileOpen} unmountOnExit>
        <Box
          role="dialog"
          aria-modal="true"
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: 1300,
            bgcolor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            display: 'flex',
            flexDirection: 'column',
            p: 3,
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography
              sx={{
                fontFamily: theme.typography.h1.fontFamily,
                fontSize: '1.6rem',
              }}
            >
              Ármin
              <Box
                component="span"
                sx={{ color: theme.palette.secondary.main }}
              >
                .
              </Box>
            </Typography>
            <IconButton
              onClick={() => setMobileOpen(false)}
              aria-label={t('header.close')}
              sx={{
                color: 'inherit',
                border: `1px solid ${alpha(theme.palette.primary.contrastText, 0.3)}`,
              }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>

          <Stack spacing={1} sx={{ mt: 'auto', mb: 'auto' }}>
            {navItems.map((item, i) => (
              <ButtonBase
                key={item.id}
                onClick={() => {
                  setMobileOpen(false);
                  setTimeout(() => scrollToId(item.id), 50);
                }}
                sx={{
                  justifyContent: 'flex-start',
                  gap: 2,
                  alignItems: 'baseline',
                  animation: `menuIn 0.5s cubic-bezier(0.2,0.7,0.2,1) ${0.08 * (i + 1)}s both`,
                  '@keyframes menuIn': {
                    from: { opacity: 0, transform: 'translateY(24px)' },
                    to: { opacity: 1, transform: 'none' },
                  },
                }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.secondary.main }}
                >
                  0{i + 1}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: theme.typography.h1.fontFamily,
                    fontSize: '3.5rem',
                    lineHeight: 1.1,
                  }}
                >
                  {item.label}
                </Typography>
              </ButtonBase>
            ))}
          </Stack>

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{
              pt: 3,
              borderTop: `1px solid ${alpha(theme.palette.primary.contrastText, 0.2)}`,
            }}
          >
            <Stack direction="row" spacing={0.5}>
              {supportedLngs.map((lng) => (
                <ButtonBase
                  key={lng}
                  onClick={() => i18n.changeLanguage(lng)}
                  sx={{
                    px: 1.25,
                    py: 0.75,
                    borderRadius: 999,
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    bgcolor:
                      i18n.resolvedLanguage === lng
                        ? alpha(theme.palette.primary.contrastText, 0.15)
                        : 'transparent',
                  }}
                >
                  {lng.split('_')[0].toUpperCase()}
                </ButtonBase>
              ))}
            </Stack>
            <Stack direction="row" spacing={1}>
              {THEME_NAMES.map((name) => {
                const Icon = THEME_ICONS[name];
                return (
                  <IconButton
                    key={name}
                    onClick={() => setThemeName(name)}
                    aria-label={`${t('header.theme')}: ${themeLabel(name)}`}
                    aria-pressed={name === themeName}
                    sx={{
                      color: 'inherit',
                      border:
                        name === themeName
                          ? `1px solid ${theme.palette.primary.contrastText}`
                          : '1px solid transparent',
                    }}
                  >
                    <Icon sx={{ fontSize: 20 }} />
                  </IconButton>
                );
              })}
            </Stack>
          </Stack>
        </Box>
      </Fade>
    </>
  );
};
