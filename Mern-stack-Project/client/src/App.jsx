import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import { APIDocs, Templates, AboutUs, Blog, PrivacyPolicy, TermsOfService } from './pages/InfoPages';
import { useState, useEffect } from 'react';

function App() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (userData) => {
        const userWithMock = { ...userData, id: '1', mock: true };
        localStorage.setItem('user', JSON.stringify(userWithMock));
        setUser(userWithMock);
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <Router>
            <Toaster position="top-right" />
            <div className="min-h-screen">
                <Routes>
                    <Route path="/" element={<LandingPage user={user} logout={logout} />} />
                    <Route
                        path="/login"
                        element={!user ? <AuthPage login={login} type="login" /> : <Navigate to="/dashboard" />}
                    />
                    <Route
                        path="/signup"
                        element={!user ? <AuthPage login={login} type="signup" /> : <Navigate to="/dashboard" />}
                    />
                    <Route
                        path="/dashboard"
                        element={user ? <Dashboard user={user} logout={logout} /> : <Navigate to="/login" />}
                    />
                    <Route path="/api-docs" element={<APIDocs />} />
                    <Route path="/templates" element={<Templates />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                    <Route path="/terms" element={<TermsOfService />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
