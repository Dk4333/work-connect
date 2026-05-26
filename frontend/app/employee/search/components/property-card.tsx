'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { MapPin, Wifi, Zap, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ApiProperty } from '@/lib/api-client';

interface PropertyCardProps {
  property: ApiProperty;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/employee/product/${property.id}`);
  };

  return (
    <Card
      className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group border-border bg-card"
      onClick={handleCardClick}
    >
      <div className="relative h-56 overflow-hidden">
        <Image
          src={property.imageUrl}
          alt={property.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />

        {/* Work Score Badge */}
        <div className="absolute top-3 right-3">
          <Badge className="bg-accent text-accent-foreground font-semibold px-3 py-1 shadow-md">
            <Zap className="w-3 h-3 mr-1 fill-current" />
            {property.workScore.toFixed(1)}
          </Badge>
        </div>

        {/* Power Backup Badge */}
        {property.hasPowerBackup && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="secondary" className="bg-amber-500 text-white font-semibold px-3 py-1 shadow-md">
              Backup
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-5">
        <div className="space-y-3">
          {/* Property Name */}
          <h3 className="text-lg font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {property.name}
          </h3>

          {/* Location */}
          <div className="flex items-center text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 mr-1.5 shrink-0" />
            <span className="line-clamp-1">{property.location}</span>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {property.description}
          </p>

          {/* WiFi Speed */}
          <div className="flex items-center gap-2">
            <div className="flex items-center text-sm text-foreground">
              <Wifi className="w-4 h-4 mr-1.5 text-accent" />
              <span className="font-medium">{property.wifiSpeedMbps} Mbps</span>
            </div>
          </div>

          {/* Tech Amenities */}
          {property.techAmenities && (
            <div className="flex flex-wrap gap-1.5">
              {property.techAmenities
                .split(',')
                .slice(0, 3)
                .map((amenity, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="text-xs px-2 py-0.5 border-border bg-muted"
                  >
                    {amenity.trim()}
                  </Badge>
                ))}
            </div>
          )}

          {/* Price and CTA */}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div>
              <p className="text-2xl font-bold text-foreground">
                ₹{property.pricePerNight.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">per night</p>
            </div>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick();
              }}
            >
              View Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
