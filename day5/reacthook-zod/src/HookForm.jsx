import React from 'react';
import { useForm } from 'react-hook-form'; // useForm is the hook to manage form state and validation
import { z } from 'zod'; // importing zod
import { zodResolver } from '@hookform/resolvers/zod'; // this will bridge Zod with React Hook Form.

// Zod validation schema
const schema = z.object({
  firstName: z.string().min(2, 'First name is required'),  
  lastName: z.string().min(2, 'Length should be more than 2').max(25, 'Length should be less than 25'),
  email: z.email('Invalid email'),
  contact: z.string().length(10, 'Contact must be 10 digits').regex(/^\d{10}$/, 'Contact must contain only digits'),
  gender: z.enum(['male', 'female', 'other']),
  selectedOption: z.string().nonempty('Please select an option'),
  about: z.string().min(5, 'About section required'),
});

export default function HookForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      gender: 'male',
      subjects: {
        english: false,
        maths: false,
        physics: false
      }
    }
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div>
      <h2>React Hook Form + Zod</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label>First Name: </label>
        <input {...register('firstName')} placeholder="Enter First Name" />
        <p style={{color: "red"}}>{errors.firstName?.message}</p>

        <label>Last Name: </label>
        <input {...register('lastName')} placeholder="Enter Last Name" />
        <p style={{color: "red"}}>{errors.lastName?.message}</p>

        <label>Email: </label>
        <input type="email" {...register('email')} placeholder="Enter Email" />
        <p style={{color: "red"}}>{errors.email?.message}</p>

        <label>Phone number: </label>
        <input type="tel" {...register('contact')} placeholder="Enter Contact" />
        <p style={{color: "red"}}>{errors.contact?.message}</p>

        <div>
          Gender:
          <label><input type="radio" value="male" {...register('gender')} /> Male</label>
          <label><input type="radio" value="female" {...register('gender')} /> Female</label>
          <label><input type="radio" value="other" {...register('gender')} /> Other</label>
          <p style={{color: "red"}}>{errors.gender?.message}</p>
        </div>

        <div>
          Select your choice:
          <select {...register('selectedOption')}>
            <option value="">--Select--</option>
            <option value="1">HTML</option>
            <option value="2">CSS</option>
            <option value="3">JavaScript</option>
            <option value="4">React</option>
            <option value="5">Node</option>
          </select>
          <p style={{color: "red"}}>{errors.selectedOption?.message}</p>
        </div>

        <label>Tell about yourself</label><br />
        <textarea rows="5" {...register('about')} placeholder="Tell us about yourself"></textarea>
        <p style={{color: "red"}}>{errors.about?.message}</p>

        <button type="submit">Submit</button>
        <button type="button" onClick={() => reset()}>Reset</button>
      </form>
    </div>
  );
}
