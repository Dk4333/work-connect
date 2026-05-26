'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon, Zap } from 'lucide-react';
import ConfirmBookingModal from './modals/confirm-booking-modal';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import type { DateRange } from 'react-day-picker';

interface BookingPanelProps {
  propertyId: string;
  name: string;
  workScore: number;
  pricePerNight: number;
}

export default function BookingPanel({
  propertyId,
  name,
  workScore,
  pricePerNight,
}: BookingPanelProps) {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [showConfirm, setShowConfirm] = useState(false);
  const [open, setOpen] = useState(false);

  const calculateNights = () => {
    if (!dateRange?.from || !dateRange?.to) return 0;
    const start = new Date(dateRange.from);
    const end = new Date(dateRange.to);
    const nights = Math.ceil(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    return Math.max(0, nights);
  };

  // Derived date strings (YYYY-MM-DD) for downstream usage
  const checkIn = dateRange?.from ? format(dateRange.from, 'yyyy-MM-dd') : '';
  const checkOut = dateRange?.to ? format(dateRange.to, 'yyyy-MM-dd') : '';

  const nights = calculateNights();
  const totalCost = nights * pricePerNight;

  const handleRequestBooking = () => {
    if (!dateRange?.from || !dateRange?.to || nights === 0) {
      alert('Please select valid check-in and check-out dates');
      return;
    }
    setShowConfirm(true);
  };

  return (
    <div className="bg-card border border-border rounded-lg sticky top-24 p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">{name}</h2>
        <div className="flex items-center gap-2 mt-2">
          <div className="bg-accent text-accent-foreground px-2 py-1 rounded-md flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" />
            <span className="text-sm font-semibold">{workScore}</span>
          </div>
          <span className="text-sm text-muted-foreground">Work Score</span>
        </div>
      </div>

      {/* Price */}
      <div className="mb-6 pb-6 border-b border-border">
        <p className="text-xs text-muted-foreground mb-1">Price per night</p>
        <p className="text-3xl font-bold text-foreground">
          ₹{pricePerNight.toLocaleString()}
        </p>
      </div>

      {/* Date Selection (shadcn date range picker) */}
      <div className="space-y-4 mb-6">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <div className="grid grid-cols-2 gap-4 cursor-pointer">
              <div>
                <Label className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  Check-in
                </Label>
                <Input
                  readOnly
                  value={
                    dateRange?.from ? format(dateRange.from, 'LLL dd, y') : ''
                  }
                  placeholder="Select check-in"
                  className="h-10 bg-muted border-border text-foreground"
                />
              </div>
              <div>
                <Label className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  Check-out
                </Label>
                <Input
                  readOnly
                  value={dateRange?.to ? format(dateRange.to, 'LLL dd, y') : ''}
                  placeholder="Select check-out"
                  className="h-10 bg-muted border-border text-foreground"
                />
              </div>
            </div>
          </PopoverTrigger>

          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={(range) => {
                setDateRange(range);
                if (range?.from && range?.to) setOpen(false);
              }}
              initialFocus
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Summary */}
      {nights > 0 && (
        <div className="mb-6 p-4 bg-muted rounded-lg border border-border">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-foreground">{nights} night(s)</span>
            <span className="text-sm font-semibold text-foreground">
              {nights} × ₹{pricePerNight.toLocaleString()}
            </span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between items-center">
            <span className="text-sm font-semibold text-foreground">
              Total Cost
            </span>
            <span className="text-lg font-bold text-foreground">
              ₹{totalCost.toLocaleString()}
            </span>
          </div>
        </div>
      )}

      {/* Book Button */}
      <Button
        onClick={handleRequestBooking}
        disabled={!checkIn || !checkOut || nights === 0}
        className="w-full h-11 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {nights > 0 ? 'Proceed to Payment' : 'Select Dates'}
      </Button>

      {showConfirm && (
        <ConfirmBookingModal
          propertyId={propertyId}
          hotelName={name}
          checkIn={checkIn}
          checkOut={checkOut}
          nights={nights}
          totalCost={totalCost}
          onClose={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}
