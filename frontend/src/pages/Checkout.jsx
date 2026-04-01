import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { createPaymentIntent, confirmPayment } from '../services/api';
import { showSuccess, showError } from '../utils/toast';
import { format } from 'date-fns';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_dummy');

const CheckoutForm = ({ booking }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    fetchPaymentIntent();
  }, []);

  const fetchPaymentIntent = async () => {
    try {
      const { data } = await createPaymentIntent({ bookingId: booking._id });
      setClientSecret(data.clientSecret);
    } catch (error) {
      showError('Failed to initialize payment');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!stripe || !elements) return;

    setProcessing(true);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)
        }
      });

      if (error) {
        showError(error.message);
      } else if (paymentIntent.status === 'succeeded') {
        await confirmPayment({ bookingId: booking._id });
        showSuccess('Payment successful! Booking confirmed.');
        navigate('/dashboard');
      }
    } catch (error) {
      showError('Payment failed');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white p-6 rounded-lg border">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': { color: '#aab7c4' }
              },
              invalid: { color: '#9e2146' }
            }
          }}
        />
      </div>

      <button
        type="submit"
        disabled={!stripe || processing}
        className="btn-primary w-full"
      >
        {processing ? 'Processing...' : `Pay $${booking.totalPrice}`}
      </button>
    </form>
  );
};

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  useEffect(() => {
    if (!booking) {
      navigate('/rooms');
    }
  }, [booking, navigate]);

  if (!booking) return null;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Complete Your Booking</h1>

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Booking Summary</h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-gray-600">Room</p>
              <p className="font-semibold text-lg">{booking.room?.name}</p>
            </div>
            
            <div>
              <p className="text-gray-600">Check-in</p>
              <p className="font-semibold">{format(new Date(booking.checkInDate), 'MMM dd, yyyy')}</p>
            </div>
            
            <div>
              <p className="text-gray-600">Check-out</p>
              <p className="font-semibold">{format(new Date(booking.checkOutDate), 'MMM dd, yyyy')}</p>
            </div>
            
            <div>
              <p className="text-gray-600">Guests</p>
              <p className="font-semibold">{booking.numberOfGuests}</p>
            </div>
            
            <div className="border-t pt-4">
              <div className="flex justify-between items-center">
                <p className="text-xl font-bold">Total</p>
                <p className="text-2xl font-bold text-primary">${booking.totalPrice}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Payment Details</h2>
          <Elements stripe={stripePromise}>
            <CheckoutForm booking={booking} />
          </Elements>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
