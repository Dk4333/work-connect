'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useApp } from '@/app/context/app-context';
import { apiClient, ApiError } from '@/lib/api-client';

interface PerformerRow {
  id: string;
  fullName: string;
  department: string;
  kpiScore: number;
  walletBalance: number;
  email: string;
}

interface RewardCreditsModalProps {
  performer: PerformerRow;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function RewardCreditsModal({
  performer,
  onClose,
  onSuccess,
}: RewardCreditsModalProps) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useApp();

  const handleTransfer = async () => {
    if (!amount || Number(amount) <= 0) {
      showToast('Please enter a valid amount', 'error');
      return;
    }

    setIsLoading(true);
    try {
      await apiClient.admin.addCredit({
        userId: performer.id,
        amount: Number(amount),
        description: description || 'Performance reward',
      });

      showToast('Credits transferred successfully', 'success');
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error('Transfer credits error:', error);
      const errorMessage =
        error instanceof ApiError
          ? error.message
          : 'Failed to transfer credits';
      showToast(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Send Credits to {performer.fullName}</DialogTitle>
          <DialogDescription>
            Reward {performer.fullName} with travel credits for excellent
            performance.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
            <div className="w-12 h-12 bg-muted-foreground/10 rounded-full flex items-center justify-center">
              <span className="text-lg font-semibold text-foreground">
                {performer.fullName.charAt(0)}
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {performer.fullName}
              </p>
              <p className="text-xs text-muted-foreground">
                {performer.department}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="amount"
              className="text-sm font-medium text-foreground"
            >
              Amount (₹)
            </Label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter credit amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="100"
              className="h-10 text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="description"
              className="text-sm font-medium text-foreground"
            >
              Description (Optional)
            </Label>
            <Input
              id="description"
              type="text"
              placeholder="e.g., Great performance this quarter"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="h-10 text-foreground"
            />
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
            <p className="text-xs text-primary">
              <span className="font-semibold">Tip:</span> Award 5,000-20,000
              credits for great performance. Employees use these for hotel
              bookings.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handleTransfer}
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading ? 'Transferring...' : 'Transfer'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
