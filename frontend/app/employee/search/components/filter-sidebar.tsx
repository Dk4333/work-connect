'use client';

import React from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { PropertyFilters } from '@/hooks/use-property-search';

interface FilterSidebarProps {
  filters: PropertyFilters;
  onFilterChange: (filters: Partial<PropertyFilters>) => void;
  onResetFilters: () => void;
  resultCount: number;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function FilterSidebar({
  filters,
  onFilterChange,
  onResetFilters,
  resultCount,
  isOpen = true,
  onClose,
}: FilterSidebarProps) {
  const activeFilterCount = [
    filters.location,
    filters.priceRange[0] > 0 || filters.priceRange[1] < 15000,
    filters.workScoreRange[0] > 0 || filters.workScoreRange[1] < 10,
    filters.hasPowerBackup !== undefined,
    filters.minWifiSpeed,
  ].filter(Boolean).length;

  return (
    <div
      className={`bg-card border-r border-border h-full overflow-y-auto ${
        isOpen ? 'block' : 'hidden'
      } lg:block`}
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-foreground" />
            <h2 className="text-lg font-semibold text-foreground">Filters</h2>
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="ml-1">
                {activeFilterCount}
              </Badge>
            )}
          </div>
          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
        <Separator className="bg-border" />

        {/* Location Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-foreground">
            Location
          </Label>
          <Input
            type="text"
            placeholder="Enter location..."
            value={filters.location}
            onChange={(e) => onFilterChange({ location: e.target.value })}
            className="bg-muted border-border text-foreground"
          />
        </div>

        <Separator className="bg-border" />

        {/* Price Range */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium text-foreground">
              Price Range
            </Label>
            <span className="text-sm font-semibold text-accent">
              ₹{filters.priceRange[0].toLocaleString()} - ₹
              {filters.priceRange[1].toLocaleString()}
            </span>
          </div>
          <Slider
            value={filters.priceRange}
            onValueChange={(value) =>
              onFilterChange({ priceRange: value as [number, number] })
            }
            min={0}
            max={15000}
            step={500}
            className="py-4"
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>₹0</span>
            <span>₹15,000</span>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Work Score Range */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium text-foreground">
              Work Score
            </Label>
            <span className="text-sm font-semibold text-accent">
              {filters.workScoreRange[0].toFixed(1)} -{' '}
              {filters.workScoreRange[1].toFixed(1)}
            </span>
          </div>
          <Slider
            value={filters.workScoreRange}
            onValueChange={(value) =>
              onFilterChange({ workScoreRange: value as [number, number] })
            }
            min={0}
            max={10}
            step={0.1}
            className="py-4"
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>0.0</span>
            <span>10.0</span>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* WiFi Speed */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-foreground">
            Minimum WiFi Speed (Mbps)
          </Label>
          <Input
            type="number"
            placeholder="e.g., 50"
            value={filters.minWifiSpeed || ''}
            onChange={(e) =>
              onFilterChange({
                minWifiSpeed: e.target.value
                  ? Number(e.target.value)
                  : undefined,
              })
            }
            className="bg-muted border-border text-foreground"
            min={0}
          />
        </div>

        <Separator className="bg-border" />

        {/* Power Backup */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-foreground">
            Amenities
          </Label>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.hasPowerBackup === true}
                onChange={(e) =>
                  onFilterChange({
                    hasPowerBackup: e.target.checked ? true : undefined,
                  })
                }
                className="w-4 h-4 rounded border-border text-primary focus:ring-ring focus:ring-2"
              />
              <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                Power Backup
              </span>
            </label>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Reset Button */}
        <Button
          variant="outline"
          className="w-full border-border hover:bg-muted"
          onClick={onResetFilters}
        >
          Reset All Filters
        </Button>
      </div>
    </div>
  );
}
