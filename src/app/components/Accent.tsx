import { Box, useTheme } from '@mui/material';
import { ReactNode } from 'react';

/** Italic serif accent used inside display headlines. */
export const Accent = ({ children }: { children: ReactNode }) => {
  const theme = useTheme();
  return (
    <Box
      component="em"
      sx={{
        fontStyle: 'italic',
        color: theme.palette.secondary.main,
      }}
    >
      {children}
    </Box>
  );
};
