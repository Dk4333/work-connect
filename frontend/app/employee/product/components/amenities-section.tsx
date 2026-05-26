import React from 'react';
import {
  Wifi,
  Monitor,
  Coffee,
  BatteryCharging,
  Plug,
  Home,
  Armchair,
  Check,
} from 'lucide-react';

interface AmenitiesSectionProps {
  amenities?: string[] | null;
  wifiSpeedMbps?: number | null;
  hasPowerBackup?: boolean | null;
  techAmenities?: string[] | null;
  createdAt?: string | null;
}

export default function AmenitiesSection({
  amenities = [],
  wifiSpeedMbps = null,
  hasPowerBackup = null,
  techAmenities = [],
  createdAt = null,
}: AmenitiesSectionProps) {
  // Normalize and build amenity items from both free-form list and explicit backend fields
  const itemsMap = new Map<
    string,
    { label: string; desc?: string; key: string }
  >();

  const addItem = (key: string, label: string, desc?: string) => {
    if (!itemsMap.has(key)) itemsMap.set(key, { label, desc, key });
  };

  // Add explicit fields from backend
  if (wifiSpeedMbps != null) {
    const quality =
      wifiSpeedMbps >= 500
        ? 'Excellent'
        : wifiSpeedMbps >= 200
          ? 'Good'
          : wifiSpeedMbps >= 100
            ? 'Fair'
            : 'Basic';
    addItem('wifi', `${wifiSpeedMbps} Mbps WiFi`, `${quality} connection`);
  }

  if (hasPowerBackup != null) {
    addItem(
      'power',
      'Power Backup',
      hasPowerBackup ? 'Available' : 'Not available'
    );
  }

  if (techAmenities && techAmenities.length) {
    techAmenities.forEach((t, i) => addItem(`tech-${i}`, t));
  }

  // Add any free-form amenities from backend or mock data
  (amenities || []).forEach((a) => {
    const key = a.toLowerCase();
    addItem(key, a);
  });

  const items = Array.from(itemsMap.values());

  const getIcon = (label: string) => {
    if (/wifi|mbps/i.test(label)) return <Wifi className="w-6 h-6" />;
    if (/monitor|screen|display/i.test(label))
      return <Monitor className="w-6 h-6" />;
    if (/coffee|cafe|espresso/i.test(label))
      return <Coffee className="w-6 h-6" />;
    if (/power|backup|plug|battery/i.test(label))
      return <BatteryCharging className="w-6 h-6" />;
    if (/plug/i.test(label)) return <Plug className="w-6 h-6" />;
    if (/chair|seat|ergonomic/i.test(label))
      return <Armchair className="w-6 h-6" />;
    if (/workspace|desk|office/i.test(label))
      return <Home className="w-6 h-6" />;
    return <Wifi className="w-6 h-6" />; // sensible default
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Work Amenities
        </h3>
        {createdAt ? (
          <p className="text-xs text-muted-foreground">
            Updated: {new Date(createdAt).toLocaleDateString()}
          </p>
        ) : null}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No amenity information available.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {items.map((it) => (
            <div
              key={it.key}
              className="flex flex-col items-start text-left rounded-md p-3 bg-muted/50"
              title={it.desc || it.label}
            >
              <div className="w-14 h-14 bg-muted rounded-lg flex items-center justify-center text-foreground mb-3">
                {getIcon(it.label)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {it.label}
                </p>
                {it.desc ? (
                  <p className="text-xs text-muted-foreground mt-1">
                    {it.desc}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Extra details: quick summary row */}
      <div className="mt-6 pt-6 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          {wifiSpeedMbps != null ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                <Wifi className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {wifiSpeedMbps} Mbps
                </p>
                <p className="text-xs text-muted-foreground">
                  Connection speed
                </p>
              </div>
            </div>
          ) : null}

          {hasPowerBackup != null ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                {hasPowerBackup ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Plug className="w-4 h-4" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Power Backup
                </p>
                <p className="text-xs text-muted-foreground">
                  {hasPowerBackup ? 'Available' : 'Not available'}
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {techAmenities && techAmenities.length ? (
          <div className="flex items-center gap-2 flex-wrap">
            {techAmenities.map((t, i) => (
              <span
                key={i}
                className="text-xs bg-muted px-3 py-1 rounded-full text-foreground border border-border"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-4">
        <p className="text-xs text-muted-foreground">
          All Work Score verified properties are regularly audited for
          connectivity performance and workspace quality.
        </p>
      </div>
    </div>
  );
}
