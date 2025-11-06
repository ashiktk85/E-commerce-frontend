import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UserRoutes from './routes/UserRoutes';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public and user routes */}
        <Route path="/*" element={<UserRoutes />} />

        {/* Admin routes */}
        {/* <Route path="/admin/*" element={<AdminRoutes />} /> */}
      </Routes>
    </BrowserRouter>
  );
}
