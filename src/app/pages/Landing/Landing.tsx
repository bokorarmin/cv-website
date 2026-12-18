import { Container } from '@mui/material';

import { About } from './components/About';
import { Experiences } from './components/Experiences';
import { Hero } from './components/Hero';

export const Landing = () => (
  <>
    <Hero />
    <Container maxWidth="lg">
      <About />
      <Experiences />
    </Container>
  </>
);
