import { Stack, Button } from '@mui/material';

const MuiButton = () => {
  return (
    <Stack spacing={4}>
      {/* Text, Contained, and Outlined Buttons */}
      <Stack spacing={2} direction="row">
        <Button variant="text" href="https://google.com">Text Button</Button>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined Button</Button>
      </Stack>

      {/* Buttons with Color Variants */}
      <Stack spacing={2} direction="row">
        <Button variant="contained" color="primary">Primary</Button>
        <Button variant="contained" color="secondary">Secondary</Button>
        <Button variant="contained" color="error">Error</Button>
        <Button variant="contained" color="success">Success</Button>
        <Button variant="contained" color="warning">Warning</Button>
        <Button variant="contained" color="info">Info</Button>
      </Stack>

      {/* Buttons with Size Variants and Link */}
      <Stack spacing={2} direction="row">
        <Button variant="contained" size="small">Small</Button>
        <Button variant="contained" size="medium">Medium</Button>
        <Button variant="contained" size="large">Large</Button>
        <Button
          variant="contained"
          size="large"
          color="secondary"
          href="https://mui.com/material-ui/icons/#material-svg-icons"
        >
          Icon in MUI
        </Button>
      </Stack>
    </Stack>
  );
};

export default MuiButton;
