'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/app/context/auth-context';
import { apiClient, ApiUser, ApiTransaction, ApiError } from '@/lib/api-client';
import AppHeader from '@/app/components/app-header';
import { Card, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import {
  User,
  Mail,
  Briefcase,
  TrendingUp,
  Wallet,
  Calendar,
  ArrowDown,
  ArrowUp,
  ArrowLeft,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [userDetails, setUserDetails] = useState<ApiUser | null>(null);
  const [transactions, setTransactions] = useState<ApiTransaction[]>([]);
  const [isLoadingDetails, setIsLoadingDetails] = useState(true);
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) return;

    const fetchUserDetails = async () => {
      try {
        setIsLoadingDetails(true);
        const data = await apiClient.users.getMe(user.id);
        setUserDetails(data);
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('Failed to load user details');
        }
      } finally {
        setIsLoadingDetails(false);
      }
    };

    const fetchTransactions = async () => {
      try {
        setIsLoadingTransactions(true);
        const data = await apiClient.users.getMyTransactions(user.id);
        setTransactions(data);
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('Failed to load transactions');
        }
      } finally {
        setIsLoadingTransactions(false);
      }
    };

    fetchUserDetails();
    fetchTransactions();
  }, [user?.id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTransactionIcon = (type: string) => {
    return type === 'CREDIT_ALLOCATION' || type === 'COMPANY_TOPUP' ? (
      <ArrowUp className="w-4 h-4 text-green-500" />
    ) : (
      <ArrowDown className="w-4 h-4 text-red-500" />
    );
  };

  const getTransactionColor = (type: string) => {
    return type === 'CREDIT_ALLOCATION' || type === 'COMPANY_TOPUP'
      ? 'text-green-600'
      : 'text-red-600';
  };

  const getTransactionLabel = (type: string) => {
    switch (type) {
      case 'CREDIT_ALLOCATION':
        return 'Credit Earned';
      case 'BOOKING_REDEMPTION':
        return 'Booking Payment';
      case 'COMPANY_TOPUP':
        return 'Company Top-up';
      default:
        return type;
    }
  };

  const getTransactionBadgeVariant = (
    type: string
  ): 'default' | 'secondary' | 'destructive' | 'outline' | 'green' | 'red' => {
    switch (type) {
      case 'CREDIT_ALLOCATION':
        return 'green';
      case 'COMPANY_TOPUP':
        return 'default';
      case 'BOOKING_REDEMPTION':
        return 'red';
      default:
        return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader
        title="My Profile"
        showCredits={true}
        credits={userDetails?.walletBalance || user?.credits || 0}
      />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Back Button */}
        <Button
          onClick={() => router.push('/employee/home')}
          variant="ghost"
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>

        {/* Profile Header */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-primary/10 rounded-full border-2 border-primary flex items-center justify-center">
            <span className="text-3xl font-bold text-primary">
              {userDetails?.fullName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
            <p className="text-muted-foreground">
              View your account details and transaction history
            </p>
          </div>
        </div>

        {error && (
          <Card className="p-6 border-destructive">
            <p className="text-destructive">{error}</p>
          </Card>
        )}

        {/* User Details Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Personal Information */}
          <Card className="p-6 space-y-4 border-border">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">
                Personal Information
              </h2>
            </div>
            {isLoadingDetails ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Full Name</p>
                  <p className="text-sm font-medium text-foreground">
                    {userDetails?.fullName}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground">
                      {userDetails?.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Member Since
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {userDetails?.createdAt &&
                        formatDate(userDetails.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Work Information */}
          <Card className="p-6 space-y-4 border-border">
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">
                Work Information
              </h2>
            </div>
            {isLoadingDetails ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Department</p>
                  <p className="text-sm font-medium text-foreground">
                    {userDetails?.department || 'Not assigned'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">KPI Score</p>
                    <p className="text-sm font-medium text-foreground">
                      {userDetails?.kpiScore || 0}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Role</p>
                  <Badge variant="outline" className="mt-1">
                    {userDetails?.role}
                  </Badge>
                </div>
              </div>
            )}
          </Card>

          {/* Wallet Information */}
          <Card className="p-6 space-y-4 border-border bg-linear-to-br from-primary/5 to-accent/5">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">
                Wallet Balance
              </h2>
            </div>
            {isLoadingDetails ? (
              <Skeleton className="h-12 w-full" />
            ) : (
              <div className="pt-2">
                <p className="text-4xl font-bold text-primary">
                  ₹{userDetails?.walletBalance.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Available for workcation bookings
                </p>
              </div>
            )}
          </Card>
        </div>

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  Transaction History
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Your recent credits and bookings
                </p>
              </div>
              <Badge variant="secondary" className="text-xs">
                {transactions.length} total
              </Badge>
            </div>
          </CardHeader>

          {isLoadingTransactions ? (
            <div className="p-6 pt-0 space-y-3">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-12">
              <Wallet className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No transactions yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-t">
                    <TableHead className="w-12 px-6"></TableHead>
                    <TableHead className="font-semibold px-6">
                      Description
                    </TableHead>
                    <TableHead className="font-semibold px-6">Type</TableHead>
                    <TableHead className="font-semibold px-6">
                      Date & Time
                    </TableHead>
                    <TableHead className="text-right font-semibold px-6">
                      Amount
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow
                      key={transaction.id}
                      className="hover:bg-muted/50"
                    >
                      <TableCell className="px-6 py-4">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            transaction.type === 'CREDIT_ALLOCATION' ||
                            transaction.type === 'COMPANY_TOPUP'
                              ? 'bg-green-100 dark:bg-green-900/20'
                              : 'bg-red-100 dark:bg-red-900/20'
                          }`}
                        >
                          {getTransactionIcon(transaction.type)}
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <div>
                          <p className="font-medium text-foreground">
                            {transaction.description}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <Badge
                          variant={getTransactionBadgeVariant(transaction.type)}
                          className="text-xs font-medium"
                        >
                          {getTransactionLabel(transaction.type)}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-muted-foreground text-sm">
                        {formatDate(transaction.date)}
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <span
                          className={`text-base font-bold ${getTransactionColor(transaction.type)}`}
                        >
                          {transaction.type === 'CREDIT_ALLOCATION' ||
                          transaction.type === 'COMPANY_TOPUP'
                            ? '+'
                            : '-'}
                          ₹{transaction.amount.toLocaleString()}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
