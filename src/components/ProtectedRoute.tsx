import { Navigate } from 'react-router-dom';
import { checkLocalLicense } from '@/services/activationService';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isValid } = checkLocalLicense();
  
  if (!isValid) {
    return <Navigate to="/activate" replace />;
  }
  
  return <>{children}</>;
}
