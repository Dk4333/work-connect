'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Gift, RefreshCw } from 'lucide-react';
import RewardCreditsModal from './modals/reward-credits-modal';

interface PerformerRow {
  id: string;
  fullName: string;
  department: string;
  kpiScore: number;
  walletBalance: number;
  email: string;
}

interface HighPerformersTableProps {
  data: PerformerRow[];
  onDataChange?: () => void;
}

export default function HighPerformersTable({
  data,
  onDataChange,
}: HighPerformersTableProps) {
  const [selectedPerformer, setSelectedPerformer] =
    useState<PerformerRow | null>(null);
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    // Mock sync delay to indicate fetching from external systems
    setTimeout(() => {
      setIsSyncing(false);
      if (onDataChange) onDataChange();
    }, 1400);
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            High Performers
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Top employees ready for rewards
          </p>
        </div>

        <div className="ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSync}
            title="Sync KPI scores from integrations (Salesforce, Workday, Jira...)"
            className="text-muted-foreground hover:text-foreground hover:bg-muted p-1"
          >
            <RefreshCw
              className={`w-4 h-4 ${isSyncing ? 'animate-spin text-accent' : 'text-muted-foreground'}`}
            />
            <span className="sr-only">Sync KPI scores</span>
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Employee
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Department
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                KPI Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Wallet
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((performer) => (
              <tr
                key={performer.id}
                className="hover:bg-muted/50 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-foreground">
                        {performer.fullName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {performer.fullName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {performer.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-foreground">
                    {performer.department}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge
                    variant="secondary"
                    className="bg-accent/10 text-accent border-accent/20 text-sm"
                  >
                    {performer.kpiScore}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-foreground">
                    ₹{performer.walletBalance.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-2">
                    {/* <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedPerformer(performer)}
                      className="text-muted-foreground hover:text-foreground hover:bg-muted"
                    >
                      <Eye className="w-4 h-4" />
                    </Button> */}
                    <Button
                      size="sm"
                      onClick={() => {
                        setSelectedPerformer(performer);
                        setShowRewardModal(true);
                      }}
                    >
                      <Gift className="w-4 h-4 mr-1.5" />
                      Reward
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPerformer && showRewardModal && (
        <RewardCreditsModal
          performer={selectedPerformer}
          onClose={() => {
            setShowRewardModal(false);
            setSelectedPerformer(null);
          }}
          onSuccess={() => {
            if (onDataChange) onDataChange();
          }}
        />
      )}
    </div>
  );
}
