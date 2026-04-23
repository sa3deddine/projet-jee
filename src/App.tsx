import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-pitch-black flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-grass-neon border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <div className="min-h-screen bg-pitch-black text-line-white p-8">
                <h1 className="font-display text-4xl">Dashboard</h1>
              </div>
            </ProtectedRoute>
          }
        />
        <Route
          path="/terrains"
          element={
            <div className="min-h-screen bg-pitch-black text-line-white p-8">
              <h1 className="font-display text-4xl">Terrains</h1>
            </div>
          }
        />
        <Route
          path="/tournois"
          element={
            <div className="min-h-screen bg-pitch-black text-line-white p-8">
              <h1 className="font-display text-4xl">Tournois</h1>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
