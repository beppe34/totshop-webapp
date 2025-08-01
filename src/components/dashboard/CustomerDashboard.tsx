import React from 'react';
import { 
  Container, 
  Typography, 
  Paper, 
  Box, 
  Button, 
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip
} from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';

const CustomerDashboard: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Welcome, {user?.firstName}!
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Customer Dashboard
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Quick Actions */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Quick Actions
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button variant="contained" fullWidth>
              Browse Products
            </Button>
            <Button variant="outlined" fullWidth>
              View Orders
            </Button>
            <Button variant="outlined" fullWidth>
              Shopping Cart
            </Button>
          </Box>
        </Paper>

        {/* Recent Orders */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Recent Orders
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6">Order #12345</Typography>
                  <Chip label="Delivered" color="success" size="small" />
                </Box>
                <Typography color="text.secondary">
                  Delivered on July 25, 2024
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small">View Details</Button>
                <Button size="small">Reorder</Button>
              </CardActions>
            </Card>
            
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6">Order #12344</Typography>
                  <Chip label="In Transit" color="warning" size="small" />
                </Box>
                <Typography color="text.secondary">
                  Expected delivery: July 28, 2024
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small">Track Order</Button>
              </CardActions>
            </Card>
          </Box>
        </Paper>

        {/* Account Info */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Account Information
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">
                Name
              </Typography>
              <Typography variant="body1">
                {user?.firstName} {user?.lastName}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">
                Email
              </Typography>
              <Typography variant="body1">
                {user?.email}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Account Type
              </Typography>
              <Chip label={user?.role} color="primary" />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">
                Member Since
              </Typography>
              <Typography variant="body1">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ mt: 3 }}>
            <Button variant="outlined" color="error" onClick={logout}>
              Sign Out
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default CustomerDashboard; 