import { useAuth } from '../utils/auth.jsx';
import { Navigate, Outlet } from 'react-router-dom';

const AdminProtectedRoute = () => {
  const { currentUser, userLevel, loading } = useAuth();

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (!currentUser || userLevel !== 'admin') {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default AdminProtectedRoute;