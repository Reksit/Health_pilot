import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import MainDashboard from './pages/MainDashboard';
import Profile from './pages/Profile';
import DailyLog from './pages/DailyLog';
import Predictions from './pages/Predictions';
import SymptomChecker from './pages/SymptomChecker';
import DietPlan from './pages/DietPlan';
import Analytics from './pages/Analytics';

// Components
import Layout from './components/Layout';
import LoadingSpinner from './components/LoadingSpinner';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Onboarding Check Route
const OnboardingRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  // If user hasn't completed onboarding, redirect to onboarding
  if (!user?.onboardingComplete) {
    return <Navigate to="/onboarding" replace />;
  }
  
  return children;
};

// Public Route (redirect if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  if (isAuthenticated) {
    // Redirect based on onboarding status
    if (user?.onboardingComplete) {
      return <Navigate to="/dashboard" replace />;
    } else {
      return <Navigate to="/onboarding" replace />;
    }
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#333',
              color: '#fff',
            },
          }}
        />
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />
          
          {/* Onboarding Route */}
          <Route path="/onboarding" element={
            <ProtectedRoute>
              <Onboarding />
            </ProtectedRoute>
          } />
          
          {/* Protected Routes (require onboarding complete) */}
          <Route path="/" element={
            <ProtectedRoute>
              <OnboardingRoute>
                <Layout />
              </OnboardingRoute>
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<MainDashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="daily-log" element={<DailyLog />} />
            <Route path="predictions" element={<Predictions />} />
            <Route path="symptoms" element={<SymptomChecker />} />
            <Route path="diet-plan" element={<DietPlan />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
          
          {/* Catch all - redirect to login if not authenticated */}
          <Route path="*" element={<CatchAllRoute />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

// Catch all route component
const CatchAllRoute = () => {
  const { isAuthenticated, loading, user } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!user?.onboardingComplete) {
    return <Navigate to="/onboarding" replace />;
  }
  
  return <Navigate to="/dashboard" replace />;
};

export default App;
