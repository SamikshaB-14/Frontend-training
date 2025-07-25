import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

// Yup validation schema
const validationSchema = Yup.object({
  firstName: Yup.string().required('First name required'),
  lastName: Yup.string().required('Last name required'),
  email: Yup.string().email('Invalid email').required(),
  contact: Yup.string().min(10, 'Must be 10 digits').required(),
  gender: Yup.string().required('Required'),
  selectedOption: Yup.string().required('Please select one'),
  about: Yup.string().min(5).required('Tell us something'),
});

export default function FormikForm() {
  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      contact: '',
      gender: '',
      selectedOption: '',
      about: '',
    },
    validationSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <div>
      <h2>Formik + Yup</h2>
      <form onSubmit={formik.handleSubmit}>
        <label>First Name: </label>
        <input name="firstName" onChange={formik.handleChange} value={formik.values.firstName} placeholder="First Name" />
        <p style={{color: "red"}}>{formik.errors.firstName}</p>

        <label>Last Name: </label>
        <input name="lastName" onChange={formik.handleChange} value={formik.values.lastName} placeholder="Last Name" />
        <p style={{color: "red"}}>{formik.errors.lastName}</p>

        <label>Email: </label>
        <input name="email" type="email" onChange={formik.handleChange} value={formik.values.email} placeholder="Email" />
        <p style={{color: "red"}}>{formik.errors.email}</p>

         <label>Phone number: </label>
        <input name="contact" type="tel" onChange={formik.handleChange} value={formik.values.contact} placeholder="Contact" />
        <p style={{color: "red"}}>{formik.errors.contact}</p>

        <div>
          Gender:
          <label><input type="radio" name="gender" value="male" checked={formik.values.gender === 'male'} onChange={formik.handleChange} /> Male</label>
          <label><input type="radio" name="gender" value="female" checked={formik.values.gender === 'female'} onChange={formik.handleChange} /> Female</label>
          <label><input type="radio" name="gender" value="other" checked={formik.values.gender === 'other'} onChange={formik.handleChange} /> Other</label>
          <p style={{color: "red"}}>{formik.errors.gender}</p>
        </div>

        <label htmlFor="">Select Language: </label>
        <select name="selectedOption" onChange={formik.handleChange} value={formik.values.selectedOption}>
          <option value="">--Select--</option>
          <option value="1">HTML</option>
          <option value="2">CSS</option>
          <option value="3">JavaScript</option>
          <option value="4">React</option>
        </select>
        <p style={{color: "red"}}>{formik.errors.selectedOption}</p>
        <label>About you</label><br />
        <textarea name="about" rows="5" onChange={formik.handleChange} value={formik.values.about} placeholder="Tell us about yourself"></textarea>
        <p style={{color: "red"}}>{formik.errors.about}</p>

        <button type="submit">Submit</button>
        <button type="reset" onClick={formik.handleReset}>Reset</button>
      </form>
    </div>
  );
}
