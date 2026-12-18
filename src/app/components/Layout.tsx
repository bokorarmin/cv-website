import { Box } from '@mui/material';
import { ReactNode } from 'react';

import { Footer } from './Footer.tsx';
import { Header } from './Header.tsx';
import { MobileActionBar } from './MobileActionBar.tsx';

export const Layout = ({ children }: { children: ReactNode }) => (
  <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    <Header />
    <Box component="main" sx={{ flex: 1 }}>
      {children}
    </Box>
    <Footer />
    <MobileActionBar />
  </Box>
);
