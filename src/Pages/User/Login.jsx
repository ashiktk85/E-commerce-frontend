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
import * as yup from 'yup';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { Link } from 'react-router-dom';

const schema = yup.object({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
}).required();

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onTouched',
  });

  const onSubmit = (data) => {
    console.log('Login Data:', data);

  };

  const handleTogglePassword = () => setShowPassword((prev) => !prev);


  const clientId = 'YOUR_GOOGLE_CLIENT_ID';

  const onGoogleSuccess = (credentialResponse) => {
    console.log('Google Login Success:', credentialResponse);

  };

  const onGoogleError = () => {
    console.error('Google Login Failed');
  };

  return (
    <div className="flex min-h-screen">

      <div
        className="flex-1 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/5120186/pexels-photo-5120186.jpeg')",
        }}
      />
      

      <div className="flex flex-1 flex-col justify-center items-center p-10">
        <Link to='/' className='text-3xl font-extrabold mb-5 cursor-pointer'>MEMOIR</Link>
        <h2 className="text-2xl font-normal mb-8">Login to Your Account</h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col items-center w-full">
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
                  mb: 3,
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
            LOGIN
          </Button>
        </form>

        <p className="w-full text-center mt-4 mb-2">
          Don't have an account?{' '}
          <Link to='/sign-up' className="cursor-pointer underline">Register now</Link>
        </p>

        <Divider
          variant="middle"
          sx={{
            color: 'black',
            fontWeight: 'bold',
            width: 450,
            '&::before, &::after': {
              borderColor: 'black',
            },
          }}
        >
          OR
        </Divider>

        <GoogleOAuthProvider clientId={clientId}>
          <div className="mt-4" style={{ width: 450 }}>
            <GoogleLogin
              onSuccess={onGoogleSuccess}
              onError={onGoogleError}
              width="100%"
              shape="rectangular"
              text="continue_with"
            />
          </div>
        </GoogleOAuthProvider>
      </div>
    </div>
  );
}
