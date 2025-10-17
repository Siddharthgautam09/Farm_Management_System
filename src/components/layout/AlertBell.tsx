'use client';

import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { useAlertStore } from '@/store/useAlertStore';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function AlertBell() {
  const { alerts, unreadCount, removeAlert, markAsRead } = useAlertStore();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 border-red-300';
      case 'medium':
        return 'bg-yellow-100 border-yellow-300';
      default:
        return 'bg-blue-100 border-blue-300';
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Alerts</h4>
            {alerts.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => alerts.forEach((a) => removeAlert(a.id))}
              >
                Clear All
              </Button>
            )}
          </div>
          
          <ScrollArea className="h-80">
            {alerts.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">
                No alerts at the moment
              </p>
            ) : (
              <div className="space-y-2">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3 border rounded-lg ${getSeverityColor(alert.severity)}`}
                    onClick={() => markAsRead(alert.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-sm capitalize">{alert.type}</p>
                        <p className="text-sm text-gray-700">{alert.message}</p>
                        {alert.quantity && alert.threshold && (
                          <p className="text-xs text-gray-600 mt-1">
                            Current: {alert.quantity} | Threshold: {alert.threshold}
                          </p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeAlert(alert.id);
                        }}
                      >
                        ×
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
      </PopoverContent>
    </Popover>
  );
}
