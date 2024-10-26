import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Dashboard } from './pages/dashboard';
import { Login } from './pages/login';
import { Questionario } from './pages/questionario';  // Importe o componente do questionário
import { useStore } from './store';

export function Router() {
  const { isLogged } = useStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* Rota para o questionário */}
        <Route path="/questionario" element={isLogged ? <Questionario /> : <Navigate to="/login" />} />
        {/* Rota padrão (Dashboard) */}
        <Route path="/" element={isLogged ? <Dashboard /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
