import { CssBaseline, Container, Box, ThemeProvider, createTheme } from '@mui/material';
import { TableProvider } from './context/TableContext';
import DataTable from './components/DataTable';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    background: { default: '#f5f7fa' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiTableCell: {
      styleOverrides: {
        stickyHeader: { backgroundColor: '#1976d2' },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 3 }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, md: 3 } }}>
          <TableProvider>
            <DataTable />
          </TableProvider>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
