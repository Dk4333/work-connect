'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Zap } from 'lucide-react';
import Image from 'next/image';

interface WorkcationCardProps {
  id: string;
  name: string;
  location: string;
  image: string;
  price: number;
  workScore: number;
  onClick: () => void;
}

export default function WorkcationCard({
  id,
  name,
  location,
  image,
  price,
  workScore,
  onClick,
}: WorkcationCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <Image
          src={image || '/placeholder.svg'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          fill
        />
        {/* Work Score Badge */}
        <div className="absolute top-3 right-3 bg-accent-foreground text-accent px-3 py-1.5 rounded-md flex items-center gap-1 shadow-lg">
          <Zap className="w-3.5 h-3.5" />
          <span className="text-xs font-semibold">{workScore}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground text-sm mb-1 line-clamp-2">
          {name}
        </h3>

        <div className="flex items-center gap-1 text-muted-foreground mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span className="text-xs text-muted-foreground">{location}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-foreground">
              ₹{price.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground mb-0.5">Price per night</p>
          </div>
          <div className="text-right">
            {/* <p className="text-xs text-muted-foreground mb-1">via Credits</p> */}
            <Button size="sm">Book Now</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
