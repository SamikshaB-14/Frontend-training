import './App.css';
import { Container, Box, Typography, Divider } from '@mui/material';
import MuiButton from './components/TempMuiButton';
import MuiTextBox from './components/TempMuiTextBox';
import MuiTypography from './components/TempMuiTypography';

function App() {
  return (
    <Container maxWidth="md">
      <Box py={5}>
        <Typography variant="h3" align="center" gutterBottom>
          Material UI Demo
        </Typography>

        <Box my={5}>
          <MuiTypography />
        </Box>

        <Divider sx={{ my: 4 }} />

        <Box my={5}>
          <Typography variant="h5" gutterBottom>
            Buttons Showcase
          </Typography>
          <MuiButton />
        </Box>

        <Divider sx={{ my: 4 }} />

        <Box my={5}>
          <Typography variant="h5" gutterBottom>
            Input Fields
          </Typography>
          <MuiTextBox />
        </Box>
      </Box>
    </Container>
  );
}

export default App;
