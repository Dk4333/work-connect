'use client';

import React, { createContext, useContext, useState } from 'react';

export type ViewType =
  | 'LANDING'
  | 'ADMIN_DASHBOARD'
  | 'EMPLOYEE_HOME'
  | 'PRODUCT_DETAIL'
  | 'CONFIRMATION';

export interface Booking {
  id: string;
  hotelName: string;
  checkIn: string;
  checkOut: string;
  totalCost: number;
  creditsUsed: number;
  cashUsed: number;
  status: 'pending' | 'confirmed' | 'completed';
}

interface AppContextType {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  selectedProduct: any | null;
  setSelectedProduct: (product: any) => void;
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  toast: { message: string; type: 'success' | 'error'; visible: boolean };
  showToast: (message: string, type?: 'success' | 'error') => void;
}

import { toast as sonnerToast } from 'sonner';

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentView, setCurrentView] = useState<ViewType>('LANDING');
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Listen for logout event to reset app state
  React.useEffect(() => {
    const handleLogout = () => {
      setCurrentView('LANDING');
      setSelectedProduct(null);
      setBookings([]);
    };

    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, []);

  const addBooking = (booking: Booking) => {
    setBookings([...bookings, booking]);
  };

  const showToast = (
    message: string,
    type: 'success' | 'error' = 'success'
  ) => {
    if (type === 'success') {
      sonnerToast.success(message);
    } else {
      sonnerToast.error(message);
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedProduct,
        setSelectedProduct,
        bookings,
        addBooking,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
