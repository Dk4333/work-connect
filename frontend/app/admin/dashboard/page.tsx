'use client';

import { useState } from 'react';
import AppHeader from '@/app/components/app-header';
import StatsOverview from './components/stats-overview';
import HighPerformersTable from './components/high-performers-table';
import RecentTransactionsTable from './components/recent-transactions-table';
import AddEmployeeModal from './components/modals/add-employee-modal';
import { useAuth } from '@/app/context/auth-context';
import { useAdminDashboard } from '@/hooks/use-admin-dashboard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { UserPlus } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { stats, employees, transactions, isLoading, error, refetch } =
    useAdminDashboard(user?.companyId ?? null);
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);

  // Filter employees: exclude current admin and other admins (only show EMPLOYEE role)
  const filteredEmployees = employees.filter(
    (employee) => employee.id !== user?.id && employee.role === 'EMPLOYEE'
  );

  // Transactions include both CREDIT_ALLOCATION and BOOKING_REDEMPTION — pass all to the table and let the table handle filtering/sorting
  const allTransactions = transactions; // kept for explicitness and backward compatibility

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader title="Admin Dashboard" />
        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Stats Overview Skeleton */}
          <div className="mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-3">
                    <Skeleton className="h-9 w-9 rounded-lg" />
                  </div>
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-8 w-32" />
                </div>
              ))}
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* High Performers Table Skeleton - Spans 2 columns */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-border">
                  <Skeleton className="h-5 w-36 mb-2" />
                  <Skeleton className="h-4 w-48" />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50 border-b border-border">
                      <tr>
                        <th className="px-6 py-3 text-left">
                          <Skeleton className="h-3 w-16" />
                        </th>
                        <th className="px-6 py-3 text-left">
                          <Skeleton className="h-3 w-20" />
                        </th>
                        <th className="px-6 py-3 text-left">
                          <Skeleton className="h-3 w-16" />
                        </th>
                        <th className="px-6 py-3 text-left">
                          <Skeleton className="h-3 w-12" />
                        </th>
                        <th className="px-6 py-3 text-right">
                          <Skeleton className="h-3 w-14 ml-auto" />
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {[...Array(5)].map((_, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <Skeleton className="w-8 h-8 rounded-full" />
                              <div>
                                <Skeleton className="h-4 w-32 mb-1" />
                                <Skeleton className="h-3 w-40" />
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <Skeleton className="h-4 w-24" />
                          </td>
                          <td className="px-6 py-4">
                            <Skeleton className="h-6 w-12 rounded-full" />
                          </td>
                          <td className="px-6 py-4">
                            <Skeleton className="h-4 w-16" />
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-end gap-2">
                              <Skeleton className="h-8 w-8 rounded" />
                              <Skeleton className="h-8 w-8 rounded" />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Add Employee Card Skeleton */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6 h-full flex flex-col items-center justify-center">
                <Skeleton className="w-16 h-16 rounded-lg mb-4" />
                <Skeleton className="h-6 w-40 mb-2" />
                <Skeleton className="h-4 w-56 mb-6" />
                <Skeleton className="h-10 w-full rounded" />
              </div>
            </div>
          </div>

          {/* Recent Transactions Skeleton */}
          <div className="mt-8">
            <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-border">
                <Skeleton className="h-5 w-44 mb-2" />
                <Skeleton className="h-4 w-56" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-6 py-3 text-left">
                        <Skeleton className="h-3 w-10" />
                      </th>
                      <th className="px-6 py-3 text-left">
                        <Skeleton className="h-3 w-20" />
                      </th>
                      <th className="px-6 py-3 text-left">
                        <Skeleton className="h-3 w-16" />
                      </th>
                      <th className="px-6 py-3 text-left">
                        <Skeleton className="h-3 w-10" />
                      </th>
                      <th className="px-6 py-3 text-left">
                        <Skeleton className="h-3 w-12" />
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[...Array(6)].map((_, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4">
                          <Skeleton className="h-4 w-28" />
                        </td>
                        <td className="px-6 py-4">
                          <Skeleton className="h-4 w-48" />
                        </td>
                        <td className="px-6 py-4">
                          <Skeleton className="h-4 w-20" />
                        </td>
                        <td className="px-6 py-4">
                          <Skeleton className="h-4 w-32" />
                        </td>
                        <td className="px-6 py-4">
                          <Skeleton className="h-6 w-20 rounded-full" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader title="Admin Dashboard" />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-red-500 mb-4">Error: {error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Admin Dashboard" />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="mb-8">
          <StatsOverview
            totalEmployees={stats?.totalEmployees || 0}
            activeTravelers={stats?.activeTravelers || 0}
            creditsDistributed={stats?.creditsDistributed || 0}
            corporateBalance={stats?.corporateBalance || 0}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* High Performers Table - Spans 2 columns on large screens */}
          <div className="lg:col-span-2">
            <HighPerformersTable
              data={filteredEmployees}
              onDataChange={refetch}
            />
          </div>

          {/* Add Employee Card */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 h-full flex flex-col items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <UserPlus className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Add New Employee
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Create employee accounts and assign them to your company
                </p>
                <Button
                  onClick={() => setShowAddEmployeeModal(true)}
                  className="w-full"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Employee
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions (includes allocations and redemptions). Table supports filtering & sorting */}
        <div className="mt-8">
          <RecentTransactionsTable data={allTransactions} />
        </div>
      </main>

      {/* Add Employee Modal */}
      {showAddEmployeeModal && (
        <AddEmployeeModal
          onClose={() => setShowAddEmployeeModal(false)}
          onSuccess={() => {
            refetch();
          }}
        />
      )}
    </div>
  );
}
