'use client';

import { useAuth } from '@/app/context/auth-context';
import { useApp } from '@/app/context/app-context';
import LandingPage from '@/app/landing/page';
import AdminDashboard from '@/app/admin/dashboard/page';
import EmployeeHome from '@/app/employee/home/page';
import ProductDetailPage from '@/app/employee/product/[id]/page';

export default function AppRouter() {
  const { isLoggedIn, user } = useAuth();
  const { currentView } = useApp();

  if (!isLoggedIn) {
    return (
      <>
        <LandingPage />
      </>
    );
  }

  if (user?.isAdmin) {
    return (
      <>
        <AdminDashboard />
      </>
    );
  }

  // Employee routes
  switch (currentView) {
    case 'EMPLOYEE_HOME':
      return (
        <>
          <EmployeeHome />
        </>
      );
    case 'PRODUCT_DETAIL':
      return (
        <>
          <ProductDetailPage />
        </>
      );
    default:
      return (
        <>
          <EmployeeHome />
        </>
      );
  }
}
