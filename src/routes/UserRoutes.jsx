// src/Routes/UserRoutes.jsx
import { Routes, Route } from 'react-router-dom';
import Login from '../Pages/User/Login';
import LandingPage from '../Pages/User/LandingPage';
import RegisterPage from '../Pages/User/Register';

export default function UserRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/sign-up" element={<RegisterPage />} />

    </Routes>
  );
}
