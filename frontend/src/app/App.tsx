import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppRoutes } from './routes';
import { AdminAuthProvider } from '../admin';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AdminAuthProvider>
          <AppRoutes />
        </AdminAuthProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
