import { useState, useEffect, useMemo, useCallback } from 'react';
import { apiClient, ApiProperty, ApiError } from '@/lib/api-client';

export interface PropertyFilters {
  location: string;
  dateRange?: { from: Date; to: Date };
  priceRange: [number, number];
  workScoreRange: [number, number];
  hasPowerBackup?: boolean;
  minWifiSpeed?: number;
  searchQuery: string;
}

export type SortOption =
  | 'price-asc'
  | 'price-desc'
  | 'work-score-desc'
  | 'work-score-asc'
  | 'newest';

export function usePropertySearch() {
  const [properties, setProperties] = useState<ApiProperty[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<PropertyFilters>({
    location: '',
    priceRange: [0, 15000],
    workScoreRange: [0, 10],
    searchQuery: '',
  });

  const [sortBy, setSortBy] = useState<SortOption>('work-score-desc');

  // Fetch all properties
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

  // Filter and sort properties
  const filteredAndSortedProperties = useMemo(() => {
    let result = [...properties];

    // Apply filters
    result = result.filter((property) => {
      // Location filter
      if (
        filters.location &&
        !property.location
          .toLowerCase()
          .includes(filters.location.toLowerCase())
      ) {
        return false;
      }

      // Search query filter (searches name, location, description)
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesSearch =
          property.name.toLowerCase().includes(query) ||
          property.location.toLowerCase().includes(query) ||
          property.description.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Price range filter
      if (
        property.pricePerNight < filters.priceRange[0] ||
        property.pricePerNight > filters.priceRange[1]
      ) {
        return false;
      }

      // Work score filter
      if (
        property.workScore < filters.workScoreRange[0] ||
        property.workScore > filters.workScoreRange[1]
      ) {
        return false;
      }

      // Power backup filter
      if (
        filters.hasPowerBackup !== undefined &&
        property.hasPowerBackup !== filters.hasPowerBackup
      ) {
        return false;
      }

      // WiFi speed filter
      if (
        filters.minWifiSpeed &&
        property.wifiSpeedMbps < filters.minWifiSpeed
      ) {
        return false;
      }

      return true;
    });

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.pricePerNight - b.pricePerNight;
        case 'price-desc':
          return b.pricePerNight - a.pricePerNight;
        case 'work-score-desc':
          return b.workScore - a.workScore;
        case 'work-score-asc':
          return a.workScore - b.workScore;
        case 'newest':
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        default:
          return 0;
      }
    });

    return result;
  }, [properties, filters, sortBy]);

  const updateFilters = useCallback((newFilters: Partial<PropertyFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      location: '',
      priceRange: [0, 15000],
      workScoreRange: [0, 10],
      searchQuery: '',
    });
  }, []);

  return {
    properties: filteredAndSortedProperties,
    allProperties: properties,
    isLoading,
    error,
    filters,
    updateFilters,
    resetFilters,
    sortBy,
    setSortBy,
  };
}
