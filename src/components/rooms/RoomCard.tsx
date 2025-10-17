'use client';

import { Room } from '@/types/room';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface RoomCardProps {
  room: Room;
  onClick: () => void;
}

export default function RoomCard({ room, onClick }: RoomCardProps) {
  const occupancyPercentage = (room.current_occupancy / room.capacity) * 100;
  const isNearFull = occupancyPercentage >= 80;
  const isFull = occupancyPercentage >= 100;

  return (
    <Card
      onClick={onClick}
      className={cn(
        'cursor-pointer hover:shadow-lg transition-shadow',
        isFull && 'border-red-300 bg-red-50',
        isNearFull && !isFull && 'border-yellow-300 bg-yellow-50'
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">{room.name}</h3>
          <Badge variant={isFull ? 'destructive' : isNearFull ? 'secondary' : 'default'}>
            {room.current_occupancy}/{room.capacity}
          </Badge>
        </div>
        <p className="text-sm text-gray-600 capitalize">
          {room.stage.replace('_', ' ')}
        </p>
        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
          <div
            className={cn(
              'h-2 rounded-full transition-all',
              isFull ? 'bg-red-500' : isNearFull ? 'bg-yellow-500' : 'bg-blue-500'
            )}
            style={{ width: `${Math.min(occupancyPercentage, 100)}%` }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
