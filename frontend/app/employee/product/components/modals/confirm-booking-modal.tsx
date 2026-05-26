'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useApp } from '@/app/context/app-context';
import { useAuth } from '@/app/context/auth-context';
import { apiClient, ApiError } from '@/lib/api-client';

interface ConfirmBookingModalProps {
  propertyId: string;
  hotelName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalCost: number;
  onClose: () => void;
}

export default function ConfirmBookingModal({
  propertyId,
  hotelName,
  checkIn,
  checkOut,
  nights,
  totalCost,
  onClose,
}: ConfirmBookingModalProps) {
  const [paymentSplit, setPaymentSplit] = useState(100); // 0-100%, where 100 = all credits
  const { showToast, setCurrentView } = useApp();
  const { user, updateUserCredits } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const userCredits = user?.credits || 0;
  const creditsToUse = Math.min((totalCost * paymentSplit) / 100, userCredits);
  const cashToPay = totalCost - creditsToUse;

  const handleConfirmBooking = async () => {
    if (!user?.id) {
      showToast('Please login to continue', 'error');
      return;
    }

    if (creditsToUse + cashToPay < totalCost * 0.99) {
      showToast('Insufficient balance', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const bookingPayload: any = {
        userId: user.id,
        propertyId: propertyId,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        useCredits: paymentSplit > 0,
      };

      // Include creditAmountToUse when using credits
      if (paymentSplit > 0) {
        bookingPayload.creditAmountToUse = Math.round(creditsToUse);
      }

      const booking = await apiClient.bookings.create(bookingPayload);

      // Update user's credits in local state
      updateUserCredits(booking.user.walletBalance);

      showToast('Booking confirmed! Details sent to your email', 'success');
      onClose();
      // Use app context navigation instead of Next.js router for consistency
      setCurrentView('EMPLOYEE_HOME');
    } catch (error) {
      console.error('Booking error:', error);
      const errorMessage =
        error instanceof ApiError
          ? error.message
          : 'Booking failed. Please try again.';
      showToast(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Confirm Your Booking</DialogTitle>
          <DialogDescription>
            Review and complete your reservation
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Booking Summary */}
          <div className="bg-muted rounded-lg p-4 space-y-3 border border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Hotel</p>
              <p className="font-semibold text-foreground">{hotelName}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Dates</p>
                <p className="text-sm font-medium text-foreground">
                  {formatDate(checkIn)} to {formatDate(checkOut)}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  ({nights} night{nights !== 1 ? 's' : ''})
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-1">
                  Total Value
                </p>
                <p className="text-lg font-bold text-foreground">
                  ₹{totalCost.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Method Slider */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-foreground">
                  Payment Method
                </label>
              </div>

              <Slider
                value={[paymentSplit]}
                onValueChange={(value) => setPaymentSplit(value[0])}
                min={0}
                max={100}
                step={1}
                className="w-full"
              />

              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>All Cash</span>
                <span>All Credits</span>
              </div>
            </div>

            {/* Dynamic Payment Display */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-2">
              <p className="text-sm font-semibold text-primary text-balance">
                Redeem ₹{Math.round(creditsToUse).toLocaleString()} Credits +
                Pay ₹{Math.round(cashToPay).toLocaleString()} Cash
              </p>
              <p className="text-xs text-primary/80">
                Your available credits: ₹{userCredits.toLocaleString()}
              </p>
              {cashToPay > 0 && (
                <p className="text-xs text-primary/80">
                  Additional payment required: ₹
                  {Math.round(cashToPay).toLocaleString()}
                </p>
              )}
            </div>
          </div>

          {/* Confirmation Info */}
          <div className="bg-muted border border-border rounded-lg p-3">
            <p className="text-xs text-muted-foreground">
              ✓ Your booking will be confirmed immediately. A confirmation email
              will be sent to {user?.email}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 text-muted-foreground hover:bg-muted bg-transparent"
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmBooking}
            disabled={isLoading || cashToPay < 0}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isLoading ? 'Processing...' : 'Confirm & Pay'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
