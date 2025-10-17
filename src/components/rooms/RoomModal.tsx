'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Room } from '@/types/room';
import { Badge } from '@/components/ui/badge';
import FeedingForm from '@/components/feeding/FeedingForm';
import MedicineForm from '@/components/medicine/MedicineForm';
import VaccineForm from '@/components/vaccine/VaccineForm';
import { feedingService } from '@/lib/api/feeding';
import { medicineService } from '@/lib/api/medicine';
import { vaccineService } from '@/lib/api/vaccine';

interface RoomModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
  animals?: any[];
}

export default function RoomModal({ room, isOpen, onClose, animals = [] }: RoomModalProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!room) return null;

  const handleFeedingSubmit = async (data: any) => {
    try {
      await feedingService.addFeedingRecord({
        ...data,
        room_id: room.id,
        stage: room.stage,
      });
      alert('Feeding record added successfully!');
    } catch (error) {
      console.error('Error adding feeding record:', error);
      alert('Failed to add feeding record');
    }
  };

  const handleMedicineSubmit = async (data: any) => {
    try {
      await medicineService.addMedicineRecord(data);
      alert('Medicine record added successfully!');
    } catch (error) {
      console.error('Error adding medicine record:', error);
      alert('Failed to add medicine record');
    }
  };

  const handleVaccineSubmit = async (data: any) => {
    try {
      await vaccineService.addVaccineRecord(data);
      alert('Vaccine record added successfully!');
    } catch (error) {
      console.error('Error adding vaccine record:', error);
      alert('Failed to add vaccine record');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="text-2xl">{room.name}</span>
            <Badge variant="outline" className="text-lg">
              {room.current_occupancy}/{room.capacity} Animals
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="feeding">Feeding</TabsTrigger>
            <TabsTrigger value="medicine">Medicine</TabsTrigger>
            <TabsTrigger value="vaccine">Vaccine</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold mb-2">Room Information</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Stage:</span> {room.stage.replace('_', ' ').toUpperCase()}</p>
                  <p><span className="font-medium">Capacity:</span> {room.capacity} animals</p>
                  <p><span className="font-medium">Current Occupancy:</span> {room.current_occupancy} animals</p>
                  <p><span className="font-medium">Available Space:</span> {room.capacity - room.current_occupancy} animals</p>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold mb-2">Quick Stats</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Total Animals:</span> {animals.length}</p>
                  <p><span className="font-medium">Occupancy Rate:</span> {Math.round((room.current_occupancy / room.capacity) * 100)}%</p>
                </div>
              </div>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Animals in this Room</h3>
              {animals.length === 0 ? (
                <p className="text-sm text-gray-500">No animals in this room</p>
              ) : (
                <div className="space-y-2">
                  {animals.map((animal) => (
                    <div key={animal.id} className="flex items-center justify-between p-2 border rounded hover:bg-gray-50">
                      <div>
                        <p className="font-medium">ID: {animal.origin_calf_no}</p>
                        <p className="text-sm text-gray-600 capitalize">{animal.species}</p>
                      </div>
                      <Badge>{animal.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="feeding">
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-4">Add Feeding Record</h3>
              <FeedingForm
                roomId={room.id}
                stage={room.stage}
                onSubmit={handleFeedingSubmit}
              />
            </div>
          </TabsContent>

          <TabsContent value="medicine">
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-4">Add Medicine Record</h3>
              <p className="text-sm text-gray-600 mb-4">
                Select an animal from this room to add medicine record
              </p>
              <MedicineForm onSubmit={handleMedicineSubmit} />
            </div>
          </TabsContent>

          <TabsContent value="vaccine">
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-4">Add Vaccine Record</h3>
              <p className="text-sm text-gray-600 mb-4">
                Select an animal from this room to add vaccine record
              </p>
              <VaccineForm onSubmit={handleVaccineSubmit} />
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
