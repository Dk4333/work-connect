'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Search,
  SlidersHorizontal,
  Grid3x3,
  List,
  ArrowLeft,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { usePropertySearch, SortOption } from '@/hooks/use-property-search';
import PropertyCard from './components/property-card';
import FilterSidebar from './components/filter-sidebar';
import AppHeader from '@/app/components/app-header';

function SearchPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    properties,
    isLoading,
    error,
    filters,
    updateFilters,
    resetFilters,
    sortBy,
    setSortBy,
  } = usePropertySearch();

  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Initialize filters from URL params
  useEffect(() => {
    const location = searchParams.get('location') || '';
    const minWorkScore = searchParams.get('minWorkScore');
    const maxWorkScore = searchParams.get('maxWorkScore');

    if (location) {
      updateFilters({ location });
    }

    if (minWorkScore || maxWorkScore) {
      updateFilters({
        workScoreRange: [
          minWorkScore ? parseFloat(minWorkScore) : 0,
          maxWorkScore ? parseFloat(maxWorkScore) : 10,
        ],
      });
    }
  }, [searchParams, updateFilters]);

  const handleSearch = () => {
    updateFilters({ searchQuery });
    // Visual feedback - scroll to results if on mobile
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  const handleSortChange = (value: string) => {
    setSortBy(value as SortOption);
  };

  if (error) {
    return (
      <>
        <AppHeader />
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-destructive">
              Error Loading Properties
            </h2>
            <p className="text-muted-foreground">{error}</p>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <AppHeader />
      <div className="min-h-screen bg-background">
        {/* Top Bar */}
        <div className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {/* Back to Home Button */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => router.push('/employee/home')}
                  className="border-border"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>

                {/* Mobile Filter Toggle */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden border-border"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </Button>
              </div>

              {/* Search Bar */}
              <div className="relative flex-1 max-w-2xl">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search properties by name, location, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }
                  }}
                  className="pl-10 bg-muted border-border text-foreground"
                />
                {filters.searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      updateFilters({ searchQuery: '' });
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    ✕
                  </button>
                )}
              </div>

              <Button
                onClick={handleSearch}
                className="bg-primary text-primary-foreground hover:bg-primary/90 hidden sm:flex"
              >
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-6">
          <div className="flex gap-6">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-80 shrink-0">
              <div className="sticky top-24">
                <FilterSidebar
                  filters={filters}
                  onFilterChange={updateFilters}
                  onResetFilters={resetFilters}
                  resultCount={properties.length}
                />
              </div>
            </aside>

            {/* Mobile Filters Overlay */}
            {showFilters && (
              <div className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
                <div className="fixed inset-y-0 left-0 w-80 bg-card shadow-xl">
                  <FilterSidebar
                    filters={filters}
                    onFilterChange={updateFilters}
                    onResetFilters={resetFilters}
                    resultCount={properties.length}
                    isOpen={showFilters}
                    onClose={() => setShowFilters(false)}
                  />
                </div>
              </div>
            )}

            {/* Results Section */}
            <main className="flex-1 space-y-6">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-4">
                  <h1 className="text-xl font-semibold text-foreground">
                    {properties.length} Properties
                  </h1>
                  {filters.location && (
                    <span className="text-sm text-muted-foreground">
                      in{' '}
                      <span className="font-medium text-foreground">
                        {filters.location}
                      </span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  {/* Sort Dropdown */}
                  <Select value={sortBy} onValueChange={handleSortChange}>
                    <SelectTrigger className="w-full sm:w-48 bg-muted border-border">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="work-score-desc">
                        Work Score: High to Low
                      </SelectItem>
                      <SelectItem value="work-score-asc">
                        Work Score: Low to High
                      </SelectItem>
                      <SelectItem value="price-asc">
                        Price: Low to High
                      </SelectItem>
                      <SelectItem value="price-desc">
                        Price: High to Low
                      </SelectItem>
                      <SelectItem value="newest">Newest First</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* View Mode Toggle */}
                  <div className="hidden sm:flex items-center gap-1 bg-muted rounded-lg p-1">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'ghost'}
                      size="icon"
                      onClick={() => setViewMode('grid')}
                      className="h-8 w-8"
                    >
                      <Grid3x3 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      size="icon"
                      onClick={() => setViewMode('list')}
                      className="h-8 w-8"
                    >
                      <List className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Results Grid/List */}
              {isLoading ? (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                      : 'space-y-4'
                  }
                >
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="space-y-4">
                      <Skeleton className="h-56 w-full bg-muted" />
                      <Skeleton className="h-4 w-3/4 bg-muted" />
                      <Skeleton className="h-4 w-1/2 bg-muted" />
                    </div>
                  ))}
                </div>
              ) : properties.length === 0 ? (
                <div className="text-center py-20 bg-card border border-border rounded-lg">
                  <div className="max-w-md mx-auto space-y-4">
                    <div className="w-20 h-20 bg-muted rounded-full mx-auto flex items-center justify-center">
                      <Search className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h2 className="text-2xl font-semibold text-foreground">
                      No properties found
                    </h2>
                    <p className="text-muted-foreground">
                      Try adjusting your filters or search criteria
                    </p>
                    <Button
                      onClick={resetFilters}
                      variant="outline"
                      className="border-border"
                    >
                      Reset Filters
                    </Button>
                  </div>
                </div>
              ) : (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                      : 'space-y-4'
                  }
                >
                  {properties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="space-y-4">
            <Skeleton className="h-12 w-64 bg-muted" />
            <Skeleton className="h-8 w-48 bg-muted" />
          </div>
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}
