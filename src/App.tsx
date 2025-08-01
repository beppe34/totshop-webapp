import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { Container, Typography, Paper, Box, Button } from '@mui/material';
import { useAuth } from './contexts/AuthContext';

// Home component for unauthenticated users
const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        Welcome to ToTShop
      </Typography>
      
      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h5" gutterBottom align="center">
          Your Ultimate Shopping Destination
        </Typography>
        
        <Typography variant="body1" paragraph align="center">
          ToTShop is a modern e-commerce platform where customers can discover amazing products 
          and vendors can showcase their offerings. Join our community today!
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
          <Button variant="contained" size="large" href="/login">
            Sign In
          </Button>
          <Button variant="outlined" size="large" href="/register">
            Create Account
          </Button>
        </Box>
      </Paper>
      
      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Features
        </Typography>
        <ul>
          <li>Secure authentication for customers and vendors</li>
          <li>Role-based dashboards with different functionalities</li>
          <li>Product management for vendors</li>
          <li>Order tracking for customers</li>
          <li>Modern, responsive design</li>
        </ul>
      </Paper>
    </Container>
  );
};

// Main App component with routing
const AppContent: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

// Root App component with AuthProvider
const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
