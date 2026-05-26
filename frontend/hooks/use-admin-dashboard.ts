import { useState, useEffect, useCallback } from 'react';
import {
  apiClient,
  ApiDashboardStats,
  ApiEmployee,
  ApiTransaction,
  ApiError,
} from '@/lib/api-client';

export function useAdminDashboard(companyId: string | null) {
  const [stats, setStats] = useState<ApiDashboardStats | null>(null);
  const [employees, setEmployees] = useState<ApiEmployee[]>([]);
  const [transactions, setTransactions] = useState<ApiTransaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = useCallback(async () => {
    if (!companyId) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const [statsData, employeesData, transactionsData] = await Promise.all([
        apiClient.admin.getDashboardStats(companyId),
        apiClient.admin.getEmployees(companyId),
        apiClient.admin.getTransactions(companyId),
      ]);

      setStats(statsData);
      setEmployees(employeesData);
      setTransactions(transactionsData);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Failed to fetch dashboard data');
      }
      console.error('Error fetching dashboard data:', err);
    } finally {
      setIsLoading(false);
    }
  }, [companyId]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return {
    stats,
    employees,
    transactions,
    isLoading,
    error,
    refetch: fetchDashboardData,
  };
}
