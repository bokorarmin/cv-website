import { CssBaseline } from '@mui/material';

import '../theme/index.css';

import { CommonGlobalStyles } from '../theme/CommonGlobalStyles';
import { AppThemeProvider } from '../theme/ThemeNameContext';

import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';

function App() {
  return (
    <AppThemeProvider>
      <CssBaseline />
      <CommonGlobalStyles />
      <Layout>
        <Landing />
      </Layout>
    </AppThemeProvider>
  );
}

export default App;
