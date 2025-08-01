import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import CustomerDashboard from './CustomerDashboard';
import VendorDashboard from './VendorDashboard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (user?.role === 'Vendor') {
    return <VendorDashboard />;
  }

  return <CustomerDashboard />;
};

export default Dashboard; 