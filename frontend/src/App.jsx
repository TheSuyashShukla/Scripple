import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { useState, useEffect, createContext, useContext } from 'react';
import Home from './pages/Home';
import Generator from './pages/Generator';
import SavedScripts from './pages/SavedScripts';
import Login from './pages/Login';
import Register from './pages/Register';

export const AuthContext = createContext();

const ProtectedRoute = ({ children }) => {
  const { token, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) return <div>Loading...</div>;
  if (!token) return <Navigate to="/login" state={{ from: location }} replace />;

  return children;
};

const Navbar = () => {
  const { token, logout, user } = useContext(AuthContext);

  return (
    <nav className="navbar glass-card" style={{ margin: '1rem', borderRadius: '16px' }}>
      <Link to="/" className="nav-logo">AI Script Generator</Link>
      <div className="nav-links">
        {token ? (
          <>
            <Link to="/generator">Generator</Link>
            <Link to="/saved">My Scripts</Link>
            <span style={{ color: 'var(--text-muted)' }}>Hello, {user?.username}</span>
            <button onClick={logout} className="btn btn-secondary" style={{ padding: '0.4rem 1rem' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [loading, setLoading] = useState(false); // In a real app we might verify token validity on load

  const login = (newToken, newUser) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, loading }}>
      <Router>
        <Navbar />
        <div className="container" style={{ flex: 1, paddingBottom: '2rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/generator"
              element={
                <ProtectedRoute>
                  <Generator />
                </ProtectedRoute>
              }
            />
            <Route
              path="/saved"
              element={
                <ProtectedRoute>
                  <SavedScripts />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
