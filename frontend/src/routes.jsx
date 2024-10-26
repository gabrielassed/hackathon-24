import { Navigate, Route, Routes } from 'react-router-dom';
import { Dashboard } from './pages/dashboard';
import { Login } from './pages/login';
import { Meter } from './pages/meter';
import { useStore } from './store';

export function Router() {
  const { isLogged } = useStore();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/meter"
        element={isLogged ? <Meter /> : <Navigate to="/login" />}
      />
      <Route
        path="/"
        element={isLogged ? <Dashboard /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}
