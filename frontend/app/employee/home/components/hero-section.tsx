'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { mockLocations } from '@/app/data/mock-data';
import { format } from 'date-fns';
import type { DateRange } from 'react-day-picker';

interface HeroSectionProps {
  onSearch?: (query: string) => void;
}

export default function HeroSection({ onSearch }: HeroSectionProps) {
  const router = useRouter();
  const [location, setLocation] = useState('');
  const [date, setDate] = useState<DateRange | undefined>();
  const [workScore, setWorkScore] = useState([6, 10]);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  const filteredLocations = location
    ? mockLocations.filter((loc) =>
        loc.toLowerCase().includes(location.toLowerCase())
      )
    : mockLocations;

  const handleSearchClick = () => {
    // Build query parameters
    const params = new URLSearchParams();

    if (location) {
      params.set('location', location);
    }

    if (workScore[0] > 0) {
      params.set('minWorkScore', workScore[0].toString());
    }

    if (workScore[1] < 10) {
      params.set('maxWorkScore', workScore[1].toString());
    }

    // Navigate to search page with filters
    const queryString = params.toString();
    const searchUrl = `/employee/search${queryString ? `?${queryString}` : ''}`;
    console.log('Navigating to:', searchUrl);
    router.push(searchUrl);
  };

  return (
    <div className="relative">
      {/* Background Accent */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-20 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto pb-8">
        {/* Badge */}
        <div className="flex justify-center mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Badge
            variant="outline"
            className="px-4 py-2 text-sm gap-2 border-accent/20 bg-accent/5"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="text-accent font-medium">
              Work Connect Verified
            </span>
          </Badge>
        </div>

        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight tracking-tight">
            Work from{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-linear-to-r from-accent to-accent/60 bg-clip-text text-transparent">
                anywhere
              </span>
              <span className="absolute bottom-2 left-0 right-0 h-3 bg-accent/20 -rotate-1" />
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover premium work-friendly hotels with guaranteed high-speed
            connectivity. Your credits, your choice.
          </p>
        </div>

        {/* Search Box */}
        <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          <div className="bg-card border border-border rounded-xl shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.5fr_auto] gap-4 items-end">
              {/* Location */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search location..."
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setShowLocationDropdown(true);
                    }}
                    onFocus={() => setShowLocationDropdown(true)}
                    onBlur={() =>
                      setTimeout(() => setShowLocationDropdown(false), 200)
                    }
                    className="pl-9 h-11 bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  />
                  {showLocationDropdown && filteredLocations.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-popover border border-border rounded-lg shadow-xl max-h-60 overflow-y-auto">
                      {filteredLocations.map((loc) => (
                        <button
                          key={loc}
                          onClick={() => {
                            setLocation(loc);
                            setShowLocationDropdown(false);
                          }}
                          className="w-full px-4 py-3 text-left text-sm hover:bg-accent/10 transition-colors text-popover-foreground first:rounded-t-lg last:rounded-b-lg border-b border-border/50 last:border-0"
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Dates */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Dates
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full h-11 justify-start text-left font-normal bg-muted border-border hover:bg-muted/80 text-foreground"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                      {date?.from ? (
                        date.to ? (
                          <>
                            {format(date.from, 'LLL dd, y')} -{' '}
                            {format(date.to, 'LLL dd, y')}
                          </>
                        ) : (
                          format(date.from, 'LLL dd, y')
                        )
                      ) : (
                        <span className="text-muted-foreground">
                          Pick a date
                        </span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="range"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Work Score */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-foreground">
                    Work Score
                  </label>
                  <span className="text-sm font-semibold text-accent">
                    {workScore[0]} - {workScore[1]}
                  </span>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <span className="text-xs text-muted-foreground">0</span>
                  <Slider
                    value={workScore}
                    onValueChange={setWorkScore}
                    max={10}
                    step={0.1}
                    className="flex-1"
                  />
                  <span className="text-xs text-muted-foreground">10</span>
                </div>
              </div>

              {/* Search Button */}
              <Button
                onClick={handleSearchClick}
                className="h-11 px-8 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
