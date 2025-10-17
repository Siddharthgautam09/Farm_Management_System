'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import RoomGrid from '@/components/rooms/RoomGrid';
import RoomModal from '@/components/rooms/RoomModal';
import { roomService } from '@/lib/api/rooms';
import { Room } from '@/types/room';
import { Plus } from 'lucide-react';

export default function RoomsPage() {
  const [rooms, setRooms] = useState<{ [key: string]: Room[] }>({
    receiving: [],
    weaning: [],
    fattening: [],
    finishing: [],
  });
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const allRooms = await roomService.getAllRooms();
      
      const groupedRooms = allRooms.reduce((acc, room) => {
        if (!acc[room.stage]) acc[room.stage] = [];
        acc[room.stage].push(room);
        return acc;
      }, {} as { [key: string]: Room[] });

      setRooms(groupedRooms);
    } catch (error) {
      console.error('Error loading rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoomClick = (room: Room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRoom(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading rooms...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Room Management</h1>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add New Room
        </Button>
      </div>

      <div className="space-y-8">
        <RoomGrid
          stage="receiving"
          rooms={rooms.receiving || []}
          onRoomClick={handleRoomClick}
        />
        
        <RoomGrid
          stage="weaning"
          rooms={rooms.weaning || []}
          onRoomClick={handleRoomClick}
        />
        
        <RoomGrid
          stage="fattening"
          rooms={rooms.fattening || []}
          onRoomClick={handleRoomClick}
        />
        
        <RoomGrid
          stage="finishing"
          rooms={rooms.finishing || []}
          onRoomClick={handleRoomClick}
        />
      </div>

      <RoomModal
        room={selectedRoom}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
