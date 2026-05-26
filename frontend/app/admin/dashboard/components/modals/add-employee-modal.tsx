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
import { useAuth } from '@/app/context/auth-context';
import { apiClient, ApiError } from '@/lib/api-client';

interface AddEmployeeModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

export default function AddEmployeeModal({
  onClose,
  onSuccess,
}: AddEmployeeModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('');
  const [kpiScore, setKpiScore] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useApp();
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!user?.companyId) {
        throw new Error('Company ID not found');
      }

      const parsedKpi = Number(kpiScore);
      if (Number.isNaN(parsedKpi) || parsedKpi < 0 || parsedKpi > 100) {
        throw new Error('KPI score must be a number between 0 and 100');
      }

      await apiClient.admin.addEmployee({
        companyId: user.companyId,
        fullName,
        email,
        password,
        department,
        role: 'EMPLOYEE',
        kpiScore: parsedKpi,
      });

      showToast('Employee added successfully', 'success');
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error('Add employee error:', error);
      const errorMessage =
        error instanceof ApiError ? error.message : 'Failed to add employee';
      showToast(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Employee</DialogTitle>
          <DialogDescription>
            Create a new employee account for your company.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              placeholder="e.g. John Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Temporary password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Input
              id="department"
              placeholder="e.g. Engineering"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="kpiScore">KPI Score</Label>
            <Input
              id="kpiScore"
              type="number"
              step="1"
              placeholder="e.g. 85"
              value={kpiScore}
              onChange={(e) => setKpiScore(e.target.value)}
              min="0"
              max="100"
              required
            />
            <p className="text-xs text-muted-foreground">
              Performance score (0-100)
            </p>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-auto"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-auto">
              {isLoading ? 'Adding...' : 'Add Employee'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
