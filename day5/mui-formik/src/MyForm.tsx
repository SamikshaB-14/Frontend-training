import * as React from "react";
import {
  Typography,
  Button,
  LinearProgress,
  FormControlLabel,
  Radio,
  Checkbox,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import { TextField, Select } from "formik-mui";

// structure of all form values
interface Values {
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  gender: string;
  subjects: {
    english: boolean;
    maths: boolean;
    physics: boolean;
  };
  selectedOption: string;
  about: string;
}

// initial form values
const initialValues: Values = {
  firstName: "",
  lastName: "",
  email: "",
  contact: "",
  gender: "",
  subjects: {
    english: false,
    maths: false,
    physics: false,
  },
  selectedOption: "Select",
  about: "",
};

export default function MyForm() {
  return (
    <Formik
      initialValues={initialValues}
      validateOnBlur={true}
      validateOnChange={true}
      validate={(values) => {
        const errors: Partial<Values> = {};

        if (!values.firstName) errors.firstName = "First Name can't be empty";
        if (!values.lastName) errors.lastName = "Last name can't be empty";

        if (!values.email) {
          errors.email = "Required";
        } else if (
          !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
        ) {
          errors.email = "Invalid email address";
        }

        if (!values.contact) {
          errors.contact = "Contact number is required";
        } else if (!/^\d{10}$/.test(values.contact)) {
          errors.contact = "Contact number must be 10 digits";
        }

        if (!values.gender)
          errors.gender = "Gender can't be empty, please select one";

        // at least one subject must be selected
        if (
          !values.subjects.english &&
          !values.subjects.maths &&
          !values.subjects.physics
        ) {
          (errors as any).subjects = "Select at least one subject";
        }

        // dropdown value validation
        if (!values.selectedOption || values.selectedOption === "Select")
          errors.selectedOption = "Please select an option";

        if (!values.about)
          errors.about = "Please tell us something about yourself";

        return errors;
      }}
      onSubmit={(values, { setSubmitting }) => {
        setTimeout(() => {
          setSubmitting(false);
          alert(JSON.stringify(values, null, 2));
        }, 500);
      }}
    >
      {({ submitForm, isSubmitting, values, setFieldValue, errors, touched,}) => (
        <Form>
          <Typography variant="h5" gutterBottom>
            React Form (Formik + MUI)
          </Typography>

          {/* First Name */}
          <Field
            component={TextField}
            name="firstName"
            label="First Name:"
            fullWidth
            margin="normal"
          />

          {/* Last Name */}
          <Field
            component={TextField}
            name="lastName"
            label="Last Name:"
            fullWidth
            margin="normal"
          />

          {/* Email */}
          <Field
            component={TextField}
            name="email"
            type="email"
            label="Email"
            fullWidth
            margin="normal"
          />

          {/* Contact */}
          <Field
            component={TextField}
            type="tel"
            label="Contact:"
            name="contact"
            fullWidth
            margin="normal"
          />

          {/* Gender */}
          <Typography variant="subtitle1" sx={{ mt: 2 }}>
            Gender :
          </Typography>
          {["male", "female", "other"].map((g) => (
            <FormControlLabel
              key={g}
              control={
                <Radio
                  checked={values.gender === g}
                  onChange={() => setFieldValue("gender", g)}
                />
              }
              label={g}
            />
          ))}
          {errors.gender && touched.gender && (
            <FormHelperText error>{errors.gender}</FormHelperText>
          )}

          {/* Best Subjects */}
          <Typography variant="subtitle1" sx={{ mt: 2 }}>
            Best Subjects
          </Typography>
          {["english", "maths", "physics"].map((sub) => (
            <FormControlLabel
              key={sub}
              control={
                <Checkbox
                  checked={values.subjects[sub as keyof typeof values.subjects]}
                  onChange={() =>
                    setFieldValue(
                      `subjects.${sub}`,
                      !values.subjects[sub as keyof typeof values.subjects]
                    )
                  }
                />
              }
              label={sub}
            />
          ))}
          {(errors as any).subjects && (
            <FormHelperText error>
              {(errors as any).subjects}
            </FormHelperText>
          )}

          {/* Dropdown with label on left */}
          <div style={{ display: "flex", alignItems: "center", marginTop: 20 }}>
            <Typography variant="subtitle1" style={{ marginRight: 10 }}>
              Select your choice:
            </Typography>
            <Field
              component={Select}
              name="selectedOption"
              style={{ minWidth: 200 }}
            >
              <MenuItem value="Select">Select</MenuItem>
              <MenuItem value="1">HTML</MenuItem>
              <MenuItem value="2">CSS</MenuItem>
              <MenuItem value="3">JavaScript</MenuItem>
              <MenuItem value="4">React</MenuItem>
              <MenuItem value="5">Node</MenuItem>
              <MenuItem value="6">Express</MenuItem>
              <MenuItem value="7">MongoDB</MenuItem>
            </Field>
          </div>
          {errors.selectedOption && touched.selectedOption && (
            <FormHelperText error>{errors.selectedOption}</FormHelperText>
          )}

          {/* About */}
          <Field
            component={TextField}
            name="about"
            label="About"
            multiline
            rows={4}
            fullWidth
            margin="normal"
          />

          {isSubmitting && <LinearProgress style={{ marginTop: 16 }} />}

          <Button
            variant="outlined"
            color="secondary"
            onClick={() => window.location.reload()}
            sx={{ mt: 2, mr: 2 }}
          >
            Reset
          </Button>

          <Button
            variant="contained"
            color="primary"
            disabled={isSubmitting}
            onClick={submitForm}
            sx={{ mt: 2 }}
          >
            Submit
          </Button>
        </Form>
      )}
    </Formik>
  );
}
