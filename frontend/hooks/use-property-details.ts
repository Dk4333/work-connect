import { useState, useEffect } from 'react';
import { apiClient, ApiProperty, ApiError } from '@/lib/api-client';

export function usePropertyDetails(propertyId: string | null) {
  const [property, setProperty] = useState<ApiProperty | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!propertyId) {
      setIsLoading(false);
      return;
    }

    async function fetchProperty() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await apiClient.properties.getById(propertyId);
        setProperty(data);
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('Failed to fetch property details');
        }
        console.error('Error fetching property:', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProperty();
  }, [propertyId]);

  return { property, isLoading, error };
}
