import { CssBaseline, Container, Box, ThemeProvider } from '@mui/material';
import { TableProvider } from './context/TableContext';
import DataTable from './components/DataTable';
import AppHeader from './components/AppHeader';
import { theme } from './theme/appTheme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 3 }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, md: 3 } }}>
          <TableProvider>
            <AppHeader />
            <DataTable />
          </TableProvider>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
