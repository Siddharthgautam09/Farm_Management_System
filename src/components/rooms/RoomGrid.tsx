'use client';

import { Room } from '@/types/room';
import RoomCard from './RoomCard';

interface RoomGridProps {
  stage: string;
  rooms: Room[];
  onRoomClick: (room: Room) => void;
}

export default function RoomGrid({ stage, rooms, onRoomClick }: RoomGridProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4 capitalize">
        {stage.replace('_', ' ')} Stage
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {rooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            onClick={() => onRoomClick(room)}
          />
        ))}
      </div>
    </div>
  );
}
