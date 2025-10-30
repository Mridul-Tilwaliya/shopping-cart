import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  TextField,
  Divider,
  Alert,
  Snackbar,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stepper,
  Step,
  StepLabel,
  Grid,
} from '@mui/material';
import {
  Add,
  Remove,
  Delete,
  ShoppingCart,
  ArrowBack,
  CheckCircle,
} from '@mui/icons-material';
import { useCart } from '../contexts/CartContext';
import { checkoutAPI } from '../services/api';

const CartPage = () => {
  const navigate = useNavigate();
  const { items, total, itemCount, loading, error, updateCartItem, removeFromCart, clearError } = useCart();
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState(null);

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    const result = await updateCartItem(itemId, newQuantity);
    if (result.success) {
      setSnackbar({
        open: true,
        message: 'Cart updated successfully!',
        severity: 'success'
      });
    } else {
      setSnackbar({
        open: true,
        message: result.error,
        severity: 'error'
      });
    }
  };

  const handleRemoveItem = async (itemId) => {
    const result = await removeFromCart(itemId);
    if (result.success) {
      setSnackbar({
        open: true,
        message: 'Item removed from cart!',
        severity: 'success'
      });
    } else {
      setSnackbar({
        open: true,
        message: result.error,
        severity: 'error'
      });
    }
  };

  const handleCheckout = () => {
    setCheckoutOpen(true);
    setCheckoutStep(0);
  };

  const handleCheckoutNext = () => {
    if (checkoutStep === 0) {
      // Validate customer info
      if (!customerInfo.name || !customerInfo.email) {
        setSnackbar({
          open: true,
          message: 'Please fill in all required fields',
          severity: 'error'
        });
        return;
      }
      setCheckoutStep(1);
    }
  };

  const handleCheckoutBack = () => {
    setCheckoutStep(0);
  };

  const handleProcessOrder = async () => {
    try {
      setCheckoutLoading(true);
      const response = await checkoutAPI.process(customerInfo);
      setOrderReceipt(response.data.data);
      setCheckoutStep(2);
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.response?.data?.error || 'Failed to process order',
        severity: 'error'
      });
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleCloseCheckout = () => {
    setCheckoutOpen(false);
    setCheckoutStep(0);
    setCustomerInfo({ name: '', email: '', phone: '' });
    setOrderReceipt(null);
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const tax = Math.round(total * 0.08 * 100) / 100;
  const finalTotal = total + tax;

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
        <Button onClick={clearError} sx={{ ml: 2 }}>
          Dismiss
        </Button>
      </Alert>
    );
  }

  if (items.length === 0) {
    return (
      <Box textAlign="center" py={8}>
        <ShoppingCart sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          Your cart is empty
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Add some products to get started!
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/')}
          startIcon={<ArrowBack />}
        >
          Continue Shopping
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          Shopping Cart ({itemCount} items)
        </Typography>
        <Button
          variant="outlined"
          startIcon={<ArrowBack />}
          onClick={() => navigate('/')}
        >
          Continue Shopping
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          {items.map((item) => (
            <Card key={item._id} sx={{ mb: 2 }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2}>
                  <Box
                    component="img"
                    src={item.productId?.image}
                    alt={item.productId?.name}
                    sx={{
                      width: 80,
                      height: 80,
                      objectFit: 'cover',
                      borderRadius: 1,
                    }}
                  />
                  <Box flexGrow={1}>
                    <Typography variant="h6" fontWeight="bold">
                      {item.productId?.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ${item.price} each
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <IconButton
                      size="small"
                      onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <Remove />
                    </IconButton>
                    <Typography variant="h6" sx={{ minWidth: 40, textAlign: 'center' }}>
                      {item.quantity}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                    >
                      <Add />
                    </IconButton>
                  </Box>
                  <Typography variant="h6" fontWeight="bold" sx={{ minWidth: 80, textAlign: 'right' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                  <IconButton
                    color="error"
                    onClick={() => handleRemoveItem(item._id)}
                  >
                    <Delete />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Order Summary
              </Typography>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Subtotal:</Typography>
                <Typography>${total.toFixed(2)}</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Tax (8%):</Typography>
                <Typography>${tax.toFixed(2)}</Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box display="flex" justifyContent="space-between" mb={3}>
                <Typography variant="h6" fontWeight="bold">Total:</Typography>
                <Typography variant="h6" fontWeight="bold">${finalTotal.toFixed(2)}</Typography>
              </Box>
              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={handleCheckout}
                sx={{ py: 1.5 }}
              >
                Proceed to Checkout
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Checkout Dialog */}
      <Dialog open={checkoutOpen} onClose={handleCloseCheckout} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h5" fontWeight="bold">
            Checkout
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Stepper activeStep={checkoutStep} sx={{ mb: 3 }}>
            <Step>
              <StepLabel>Customer Information</StepLabel>
            </Step>
            <Step>
              <StepLabel>Review Order</StepLabel>
            </Step>
            <Step>
              <StepLabel>Confirmation</StepLabel>
            </Step>
          </Stepper>

          {checkoutStep === 0 && (
            <Box>
              <TextField
                fullWidth
                label="Full Name"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Phone Number"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                margin="normal"
              />
            </Box>
          )}

          {checkoutStep === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Review Your Order
              </Typography>
              {items.map((item) => (
                <Box key={item._id} display="flex" justifyContent="space-between" mb={1}>
                  <Typography>
                    {item.productId?.name} x {item.quantity}
                  </Typography>
                  <Typography>${(item.price * item.quantity).toFixed(2)}</Typography>
                </Box>
              ))}
              <Divider sx={{ my: 2 }} />
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Subtotal:</Typography>
                <Typography>${total.toFixed(2)}</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Tax:</Typography>
                <Typography>${tax.toFixed(2)}</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography variant="h6" fontWeight="bold">Total:</Typography>
                <Typography variant="h6" fontWeight="bold">${finalTotal.toFixed(2)}</Typography>
              </Box>
            </Box>
          )}

          {checkoutStep === 2 && orderReceipt && (
            <Box textAlign="center">
              <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Order Confirmed!
              </Typography>
              <Typography variant="h6" color="primary" gutterBottom>
                Order ID: {orderReceipt.orderId}
              </Typography>
              <Typography variant="body1" paragraph>
                Thank you for your purchase! You will receive a confirmation email shortly.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Estimated delivery: {new Date(orderReceipt.estimatedDelivery).toLocaleDateString()}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          {checkoutStep === 0 && (
            <>
              <Button onClick={handleCloseCheckout}>Cancel</Button>
              <Button variant="contained" onClick={handleCheckoutNext}>
                Next
              </Button>
            </>
          )}
          {checkoutStep === 1 && (
            <>
              <Button onClick={handleCheckoutBack}>Back</Button>
              <Button
                variant="contained"
                onClick={handleProcessOrder}
                disabled={checkoutLoading}
              >
                {checkoutLoading ? <CircularProgress size={24} /> : 'Place Order'}
              </Button>
            </>
          )}
          {checkoutStep === 2 && (
            <Button variant="contained" onClick={handleCloseCheckout}>
              Close
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CartPage;
