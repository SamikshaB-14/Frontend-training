import { Stack, TextField } from '@mui/material';

const MuiTextBox = () => {
  return (
    <Stack spacing={4}>
      {/* Different Input Variants */}
      <Stack direction="row" spacing={2}>
        <TextField label="First Name" variant="outlined" />
        <TextField label="Last Name" variant="filled" />
        <TextField label="Address" variant="standard" />
      </Stack>

      {/* Small Input with Secondary Color */}
      <Stack direction="row" spacing={2}>
        <TextField label="Small Secondary" size="small" color="secondary" />
      </Stack>

      {/* Required and Password Field */}
      <Stack direction="row" spacing={2}>
        <TextField label="Form Input" required />
        <TextField label="Password" type="password" helperText="Enter password" />
      </Stack>
    </Stack>
  );
};

export default MuiTextBox;
