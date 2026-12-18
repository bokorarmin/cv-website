import { alpha, Box, Stack, Typography, useTheme } from '@mui/material';
import { ReactNode } from 'react';

import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  subtitle?: string;
}

export const SectionHeading = ({
  index,
  label,
  title,
  subtitle,
}: SectionHeadingProps) => {
  const theme = useTheme();

  return (
    <Reveal sx={{ mb: { xs: 5, md: 8 } }}>
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
        <Typography
          variant="overline"
          sx={{ color: theme.palette.secondary.main, lineHeight: 1 }}
        >
          {index}
        </Typography>
        <Box
          sx={{
            width: 48,
            height: '1px',
            bgcolor: alpha(theme.palette.text.primary, 0.3),
          }}
        />
        <Typography
          variant="overline"
          sx={{ color: theme.palette.text.secondary, lineHeight: 1 }}
        >
          {label}
        </Typography>
      </Stack>
      <Typography variant="h2" component="h2" sx={{ maxWidth: 900 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="body1"
          sx={{ mt: 3, maxWidth: 560, color: theme.palette.text.secondary }}
        >
          {subtitle}
        </Typography>
      )}
    </Reveal>
  );
};
