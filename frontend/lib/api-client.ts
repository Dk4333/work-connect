const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';

// Type definitions matching backend responses
export interface ApiUser {
  id: string;
  fullName: string;
  email: string;
  role: 'ADMIN' | 'EMPLOYEE';
  walletBalance: number;
  department: string | null;
  kpiScore: number;
  createdAt: string;
  companyId: string;
}

export interface ApiProperty {
  id: string;
  name: string;
  location: string;
  description: string;
  imageUrl: string;
  pricePerNight: number;
  workScore: number;
  wifiSpeedMbps: number;
  hasPowerBackup: boolean;
  techAmenities: string | null;
  createdAt: string;
}

export interface ApiBooking {
  id: string;
  user: ApiUser;
  property: ApiProperty;
  checkInDate: string;
  checkOutDate: string;
  totalCost: number;
  creditsUsed: number;
  cashPaid: number;
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED';
  createdAt: string;
}

export interface ApiTransaction {
  id: string;
  userFullName: string;
  description: string;
  amount: number;
  date: string;
  status: string;
  type: 'CREDIT_ALLOCATION' | 'BOOKING_REDEMPTION' | 'COMPANY_TOPUP';
}

export interface ApiDashboardStats {
  totalEmployees: number;
  activeTravelers: number;
  creditsDistributed: number;
  corporateBalance: number;
}

export interface ApiEmployee {
  id: string;
  fullName: string;
  email: string;
  department: string | null;
  kpiScore: number;
  walletBalance: number;
  role: 'ADMIN' | 'EMPLOYEE';
}

// Custom error class for API errors
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Generic fetch wrapper with error handling
async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      let errorMessage = 'Request failed';
      let errorData = null;

      try {
        errorData = await response.json();
        errorMessage = errorData.message || errorData.error || errorMessage;
      } catch {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }

      throw new ApiError(response.status, errorMessage, errorData);
    }

    return response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    // Network or other errors
    throw new ApiError(
      0,
      error instanceof Error ? error.message : 'Network error'
    );
  }
}

// API client with all endpoints
export const apiClient = {
  // Auth endpoints
  auth: {
    signup: (data: {
      companyName: string;
      email: string;
      password: string;
    }): Promise<ApiUser> =>
      fetchApi('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    login: (data: { email: string; password: string }): Promise<ApiUser> =>
      fetchApi('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },

  // Admin endpoints
  admin: {
    addEmployee: (data: {
      companyId: string;
      fullName: string;
      email: string;
      password: string;
      department: string;
      role: 'EMPLOYEE';
      kpiScore: number;
    }): Promise<ApiUser> =>
      fetchApi('/api/admin/add-employee', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    addCredit: (data: {
      userId: string;
      amount: number;
      description: string;
    }): Promise<ApiUser> =>
      fetchApi('/api/admin/add-credit', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    getDashboardStats: (companyId: string): Promise<ApiDashboardStats> =>
      fetchApi(`/api/admin/dashboard-stats?companyId=${companyId}`),

    getEmployees: (companyId: string): Promise<ApiEmployee[]> =>
      fetchApi(`/api/admin/employees?companyId=${companyId}`),

    getTransactions: (companyId: string): Promise<ApiTransaction[]> =>
      fetchApi(`/api/admin/transactions?companyId=${companyId}`),
  },

  // User endpoints
  users: {
    getMe: (userId: string): Promise<ApiUser> =>
      fetchApi('/api/users/me', {
        headers: { 'X-User-Id': userId },
      }),

    getMyTransactions: (userId: string): Promise<ApiTransaction[]> =>
      fetchApi('/api/users/me/transactions', {
        headers: { 'X-User-Id': userId },
      }),
  },

  // Property endpoints
  properties: {
    list: (): Promise<ApiProperty[]> => fetchApi('/api/properties'),

    getById: (propertyId: string): Promise<ApiProperty> =>
      fetchApi(`/api/properties/${propertyId}`),
  },

  // Booking endpoints
  bookings: {
    create: (data: {
      userId: string;
      propertyId: string;
      checkInDate: string;
      checkOutDate: string;
      useCredits: boolean;
    }): Promise<ApiBooking> =>
      fetchApi('/api/bookings', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },
};
