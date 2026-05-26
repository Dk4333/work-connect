'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import AppHeader from '@/app/components/app-header';
import HeroSection from './components/hero-section';
import FooterSection from './components/footer-section';
import WorkcationGrid from './components/workcation-grid';
import { useAuth } from '@/app/context/auth-context';
import { useProperties } from '@/hooks/use-properties';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export default function EmployeeHome() {
  const { user } = useAuth();
  const { properties, isLoading, error } = useProperties();
  const [searchQuery, setSearchQuery] = useState('');

  // Transform API properties to match component format
  const workcations = useMemo(() => {
    return properties.map((p) => ({
      id: p.id,
      name: p.name,
      location: p.location,
      image: p.imageUrl,
      price: p.pricePerNight,
      workScore: p.workScore,
      amenities: [
        `${p.wifiSpeedMbps}Mbps WiFi`,
        p.hasPowerBackup ? 'Power Backup' : '',
        'Workspace',
      ].filter(Boolean),
    }));
  }, [properties]);

  // Filter workcations based on search query
  const filteredWorkcations = useMemo(() => {
    let filtered = workcations;

    if (searchQuery.trim()) {
      filtered = workcations.filter(
        (w) =>
          w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort by work score (descending) and take top 6
    return filtered.sort((a, b) => b.workScore - a.workScore).slice(0, 6);
  }, [workcations, searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <AppHeader
          title="Employee Dashboard"
          showCredits={true}
          credits={user?.credits || 0}
        />
        <main className="grow max-w-7xl mx-auto px-6 py-12 w-full">
          <div className="text-center text-red-500">
            <p>Error loading properties: {error}</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader
        title="Employee Dashboard"
        showCredits={true}
        credits={user?.credits || 0}
      />

      <main className="grow max-w-7xl mx-auto px-6 py-12 w-full">
        <HeroSection onSearch={handleSearch} />
        {isLoading ? (
          <div className="py-6">
            <div className="mb-8">
              <Skeleton className="h-8 w-48 mb-2" />
              <Skeleton className="h-4 w-64" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-card border border-border rounded-lg overflow-hidden"
                >
                  <Skeleton className="h-48 w-full" />
                  <div className="p-4">
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    <Skeleton className="h-3 w-1/2 mb-3" />
                    <div className="flex items-center justify-between">
                      <Skeleton className="h-6 w-24" />
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <WorkcationGrid workcations={filteredWorkcations} />
            <div className="flex justify-center mt-12 mb-8">
              <Link href="/employee/search">
                <Button size="lg" variant="outline" className="px-8">
                  View All Properties
                </Button>
              </Link>
            </div>
          </>
        )}
        <FooterSection />
      </main>
    </div>
  );
}
