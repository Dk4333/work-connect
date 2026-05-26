'use client';

import { useParams, useRouter } from 'next/navigation';
import { useApp } from '@/app/context/app-context';
import AppHeader from '@/app/components/app-header';
import { Button } from '@/components/ui/button';
import AmenitiesSection from '../components/amenities-section';
import BookingPanel from '../components/booking-panel';
import { useAuth } from '@/app/context/auth-context';
import { usePropertyDetails } from '@/hooks/use-property-details';
import { ArrowLeft, MapPin, Users, Zap } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const propertyId = params.id as string;
  const { user } = useAuth();
  const { property, isLoading, error } = usePropertyDetails(propertyId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader
          title="Property Details"
          showCredits={true}
          credits={user?.credits || 0}
        />

        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Header skeleton */}
          <div className="mb-6">
            <Skeleton className="h-9 w-48 mb-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-96 rounded-lg" />

              <div className="bg-card border border-border rounded-lg p-6">
                <Skeleton className="h-8 w-1/2 mb-4" />
                <Skeleton className="h-4 w-40 mb-2" />
                <Skeleton className="h-3 w-full" />
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <Skeleton className="h-4 w-36 mb-3" />
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="pb-4 border-b border-border last:border-b-0"
                    >
                      <Skeleton className="h-4 w-32 mb-2" />
                      <Skeleton className="h-3 w-full" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6">
                <Skeleton className="h-6 w-32 mb-4" />
                <Skeleton className="h-48 w-full" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader
          title="Property Details"
          showCredits={true}
          credits={user?.credits || 0}
        />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-red-500 mb-4">{error || 'Property not found'}</p>
            <Button onClick={() => router.push('/employee/home')}>
              Back to Properties
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Transform amenities from backend
  const amenities = [
    `${property.wifiSpeedMbps} Mbps WiFi`,
    property.hasPowerBackup ? 'Power Backup' : '',
    'Workspace',
    'Ergonomic Chair',
    'Monitor Available',
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader
        title={property.name}
        showCredits={true}
        credits={user?.credits || 0}
      />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.push('/employee/home')}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Properties</span>
        </button>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images & Details */}
          <div className="lg:col-span-2">
            {/* Hero Image */}
            <div className="relative rounded-lg overflow-hidden bg-muted h-96 mb-6">
              <img
                src={property.imageUrl || '/placeholder.svg'}
                alt={property.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-accent-foreground text-accent px-3 py-1.5 rounded-md flex items-center gap-1 shadow-lg">
                <span className="text-sm font-semibold">
                  {' '}
                  <Zap className="inline w-4 h-4" /> {property.workScore}
                </span>
              </div>
            </div>

            {/* Property Details */}
            <div className="bg-card border border-border rounded-lg p-6 mb-6">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {property.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{property.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">Work-friendly</span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities Section */}
            <AmenitiesSection amenities={amenities} />

            {/* Reviews Section - Placeholder */}
            <div className="bg-card border border-border rounded-lg p-6 mt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Latest Reviews
              </h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="pb-4 border-b border-border last:border-b-0"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold text-foreground">
                        Guest Review
                      </p>
                      <span className="text-xs text-muted-foreground">
                        2 days ago
                      </span>
                    </div>
                    <div className="flex gap-1 mb-2">
                      {[...Array(5)].map((_, idx) => (
                        <span key={idx} className="text-yellow-400">
                          ★
                        </span>
                      ))}
                    </div>

                    <p className="text-sm text-foreground">
                      Excellent property with great WiFi and work spaces.
                      Perfect for remote workers.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Panel */}
          <div className="lg:col-span-1">
            <BookingPanel
              propertyId={property.id}
              name={property.name}
              workScore={property.workScore}
              pricePerNight={property.pricePerNight}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
