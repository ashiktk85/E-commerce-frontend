import * as yup from 'yup';

const schema = yup.object({
    firstName: yup.string()
        .trim()
        .required('First name is required'),
    lastName: yup.string()
        .trim()
        .required('Last name is required'),
    email: yup.string()
        .trim()
        .email('Invalid email format')
        .required('Email is required'),
    phone: yup
        .string()
        .trim()
        .matches(/^\+\d{1,3}\s?\d{7,12}$/, 'Phone number must include country code, e.g. +91 9876543210')
        .required('Phone number is required'),
    password: yup
        .string()
        .trim()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
    confirmPassword: yup
        .string()
        .trim()
        .oneOf([yup.ref('password')], 'Passwords do not match')
        .required('Confirm Password is required'),
}).required();

export default schema;