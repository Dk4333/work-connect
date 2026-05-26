'use client';

import { useRouter } from 'next/navigation';
import WorkcationCard from './workcation-card';

interface Workcation {
  id: string;
  name: string;
  location: string;
  image: string;
  price: number;
  workScore: number;
  amenities: string[];
}

interface WorkcationGridProps {
  workcations: Workcation[];
}

export default function WorkcationGrid({ workcations }: WorkcationGridProps) {
  const router = useRouter();

  const handleCardClick = (workcation: Workcation) => {
    router.push(`/employee/product/${workcation.id}`);
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Top Rated Workcations
        </h2>
        <p className="text-muted-foreground text-sm">
          High productivity zones with verified connectivity
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workcations.map((workcation) => (
          <WorkcationCard
            key={workcation.id}
            id={workcation.id}
            name={workcation.name}
            location={workcation.location}
            image={workcation.image}
            price={workcation.price}
            workScore={workcation.workScore}
            onClick={() => handleCardClick(workcation)}
          />
        ))}
      </div>
    </div>
  );
}
