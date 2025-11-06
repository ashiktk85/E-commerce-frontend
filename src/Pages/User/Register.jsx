import React, { useState } from 'react';
import {
    Button,
    TextField,
    InputAdornment,
    IconButton,
    Divider,
} from '@mui/material';
import { IoEyeOutline, IoEyeOffOutline } from 'react-icons/io5';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../redux/user/thunk.js/authThunk';
import schema from '../../validation/userRegistration';

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfPassword, setShowConfPassword] = useState(false);
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.auth);

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        mode: 'onTouched',
    });

    const onSubmit = (data) => {
        console.log('Register Data:', data);
        const { firstName, lastName, email, phone, password } = data;

        const payload = {
          firstName,
          lastName,
          email,
          phone,
          password,
        };
        dispatch(registerUser(payload));
    };

    const handleTogglePassword = () => setShowPassword((prev) => !prev);
    const handleToggleConfPassword = () => setShowConfPassword((prev) => !prev);


    const clientId = 'YOUR_GOOGLE_CLIENT_ID';

    const onGoogleSuccess = (credentialResponse) => {
        console.log('Google Register Success:', credentialResponse);

    };

    const onGoogleError = () => {
        console.error('Google Register Failed');
    };

    return (
        <div className="flex min-h-screen">
            <div className="flex flex-1 flex-col justify-center items-center p-10">
                <Link to='/' className='text-3xl font-extrabold mb-5 cursor-pointer'>MEMOIR</Link>
                <h2 className="text-2xl font-medium mb-8">Register an Account</h2>

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col items-center w-full">

                    <div
                        style={{
                            display: 'flex',
                            gap: '16px',
                            width: 450,
                            marginBottom: 10,
                        }}
                    >
                        <Controller
                            name="firstName"
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="First Name"
                                    variant="standard"
                                    sx={{
                                        width: 225,
                                        '& .MuiInputBase-input': { color: 'black' },
                                        '& .MuiInputLabel-root': { color: 'black' },
                                        '& .MuiInput-underline:before': {
                                            borderBottomColor: errors.firstName ? 'red' : 'black',
                                        },
                                        '& .MuiInput-underline:hover:before': {
                                            borderBottomColor: errors.firstName ? 'red' : 'black',
                                        },
                                        '& .MuiInput-underline:after': {
                                            borderBottomColor: errors.firstName ? 'red' : 'black',
                                        },
                                    }}
                                    placeholder="First name"
                                    error={!!errors.firstName}
                                    helperText={errors.firstName?.message || ' '}
                                />
                            )}
                        />
                        <Controller
                            name="lastName"
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Last Name"
                                    variant="standard"
                                    sx={{
                                        width: 225,
                                        '& .MuiInputBase-input': { color: 'black' },
                                        '& .MuiInputLabel-root': { color: 'black' },
                                        '& .MuiInput-underline:before': {
                                            borderBottomColor: errors.lastName ? 'red' : 'black',
                                        },
                                        '& .MuiInput-underline:hover:before': {
                                            borderBottomColor: errors.lastName ? 'red' : 'black',
                                        },
                                        '& .MuiInput-underline:after': {
                                            borderBottomColor: errors.lastName ? 'red' : 'black',
                                        },
                                    }}
                                    placeholder="Last name"
                                    error={!!errors.lastName}
                                    helperText={errors.lastName?.message || ' '}
                                />
                            )}
                        />
                    </div>

                    <Controller
                        name="email"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Email"
                                variant="standard"
                                sx={{
                                    width: 450,
                                    mb: 1,
                                    '& .MuiInputBase-input': {
                                        color: 'black',
                                        '&::placeholder': {
                                            color: 'grey',
                                            opacity: 1,
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: 'black',
                                    },
                                    '& .MuiInput-underline:before': {
                                        borderBottomColor: errors.email ? 'red' : 'black',
                                    },
                                    '& .MuiInput-underline:hover:before': {
                                        borderBottomColor: errors.email ? 'red' : 'black',
                                    },
                                    '& .MuiInput-underline:after': {
                                        borderBottomColor: errors.email ? 'red' : 'black',
                                    },
                                }}
                                placeholder="Enter your email"
                                error={!!errors.email}
                                helperText={errors.email?.message || ' '}
                            />
                        )}
                    />


                    <Controller
                        name="phone"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Phone (with country code)"
                                variant="standard"
                                sx={{
                                    width: 450,
                                    mb: 1,
                                    '& .MuiInputBase-input': {
                                        color: 'black',
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: 'black',
                                    },
                                    '& .MuiInput-underline:before': {
                                        borderBottomColor: errors.phone ? 'red' : 'black',
                                    },
                                    '& .MuiInput-underline:hover:before': {
                                        borderBottomColor: errors.phone ? 'red' : 'black',
                                    },
                                    '& .MuiInput-underline:after': {
                                        borderBottomColor: errors.phone ? 'red' : 'black',
                                    },
                                }}
                                placeholder="+91 9876543210"
                                error={!!errors.phone}
                                helperText={errors.phone?.message || ' '}
                            />
                        )}
                    />

                    <Controller
                        name="password"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Password"
                                variant="standard"
                                type={showPassword ? 'text' : 'password'}
                                sx={{
                                    width: 450,
                                    mb: 1,
                                    '& .MuiInputBase-input': {
                                        color: 'black',
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: 'black',
                                    },
                                    '& .MuiInput-underline:before': {
                                        borderBottomColor: errors.password ? 'red' : 'black',
                                    },
                                    '& .MuiInput-underline:hover:before': {
                                        borderBottomColor: errors.password ? 'red' : 'black',
                                    },
                                    '& .MuiInput-underline:after': {
                                        borderBottomColor: errors.password ? 'red' : 'black',
                                    },
                                }}
                                placeholder="Enter your password"
                                error={!!errors.password}
                                helperText={errors.password?.message || ' '}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={handleTogglePassword} edge="end">
                                                {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        )}
                    />

                    <Controller
                        name="confirmPassword"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Confirm Password"
                                variant="standard"
                                type={showConfPassword ? 'text' : 'password'}
                                sx={{
                                    width: 450,
                                    mb: 3,
                                    '& .MuiInputBase-input': {
                                        color: 'black',
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: 'black',
                                    },
                                    '& .MuiInput-underline:before': {
                                        borderBottomColor: errors.confirmPassword ? 'red' : 'black',
                                    },
                                    '& .MuiInput-underline:hover:before': {
                                        borderBottomColor: errors.confirmPassword ? 'red' : 'black',
                                    },
                                    '& .MuiInput-underline:after': {
                                        borderBottomColor: errors.confirmPassword ? 'red' : 'black',
                                    },
                                }}
                                placeholder="Confirm password"
                                error={!!errors.confirmPassword}
                                helperText={errors.confirmPassword?.message || ' '}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={handleToggleConfPassword} edge="end">
                                                {showConfPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        )}
                    />

                    <Button
                        type="submit"
                        sx={{
                            backgroundColor: 'black',
                            color: 'white',
                            width: 450,
                            height: 50,
                            '&:hover': {
                                backgroundColor: '#222',
                            },
                        }}
                    >
                        REGISTER
                    </Button>
                </form>

                <p className="w-full text-center mt-4 mb-2">
                    Already have an account?{' '}
                    <Link to='/login' className="cursor-pointer underline">Login</Link>
                </p>

                <Divider
                    variant="middle"
                    sx={{
                        color: 'black',
                        fontWeight: 'bold',
                        width: 450,
                        mb: 2,
                        '&::before, &::after': {
                            borderColor: 'black',
                        },
                    }}
                >
                    OR
                </Divider>

                <GoogleOAuthProvider clientId={clientId}>
                    <GoogleLogin
                        onSuccess={onGoogleSuccess}
                        onError={onGoogleError}
                        width="100%"
                        shape="rectangular"
                        text="signup_with"
                    />

                </GoogleOAuthProvider>
            </div>

            <div
                className="flex-1 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.pexels.com/photos/9968525/pexels-photo-9968525.jpeg')",
                }}
            />
        </div>
    );
}
