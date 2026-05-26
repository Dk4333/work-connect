import { useState, useEffect } from 'react';
import { apiClient, ApiProperty, ApiError } from '@/lib/api-client';

export function useProperties() {
  const [properties, setProperties] = useState<ApiProperty[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProperties() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await apiClient.properties.list();
        setProperties(data);
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('Failed to fetch properties');
        }
        console.error('Error fetching properties:', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProperties();
  }, []);

  return { properties, isLoading, error, refetch: () => {} };
}
