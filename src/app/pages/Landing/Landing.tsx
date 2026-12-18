import { Container } from '@mui/material';

import { About } from './components/About';
import { Experiences } from './components/Experiences';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';

export const Landing = () => (
  <>
    <Hero />
    <Container maxWidth="lg">
      <About />
      <Experiences />
      <Skills />
    </Container>
  </>
);
