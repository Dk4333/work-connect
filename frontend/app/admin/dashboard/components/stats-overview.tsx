import { Users, Plane, Gift, Wallet } from 'lucide-react';

interface StatsOverviewProps {
  totalEmployees: number;
  activeTravelers: number;
  creditsDistributed: number;
  corporateBalance: number;
}

export default function StatsOverview({
  totalEmployees,
  activeTravelers,
  creditsDistributed,
  corporateBalance,
}: StatsOverviewProps) {
  const stats = [
    {
      label: 'Total Employees',
      value: totalEmployees - 1,
      icon: Users,
      color: 'bg-chart-1/10 text-chart-1',
    },
    {
      label: 'Active Travelers',
      value: activeTravelers,
      icon: Plane,
      color: 'bg-chart-2/10 text-chart-2',
    },
    {
      label: 'Credits Distributed',
      value: `₹${creditsDistributed.toLocaleString()}`,
      icon: Gift,
      color: 'bg-chart-3/10 text-chart-3',
    },
    {
      label: 'Corporate Balance',
      value: `₹${corporateBalance.toLocaleString()}`,
      icon: Wallet,
      color: 'bg-chart-4/10 text-chart-4',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-card border border-border rounded-lg p-6 shadow-sm"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </div>
        );
      })}
    </div>
  );
}
