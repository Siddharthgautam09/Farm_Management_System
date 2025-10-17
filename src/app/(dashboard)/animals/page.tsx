'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { animalService } from '@/lib/api/animals';
import { Animal } from '@/types/animal';
import { Plus } from 'lucide-react';

export default function AnimalsPage() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const router = useRouter();

  useEffect(() => {
    loadAnimals();
  }, [filter]);

  const loadAnimals = async () => {
    try {
      const data = await animalService.getAllAnimals(
        filter !== 'all' ? { status: filter } : undefined
      );
      setAnimals(data);
    } catch (error) {
      console.error('Error loading animals:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'sold': return 'bg-blue-100 text-blue-800';
      case 'dead': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Animals</h1>
        <Button onClick={() => router.push('/animals/add')}>
          <Plus className="w-4 h-4 mr-2" />
          Add New Animal
        </Button>
      </div>

      <div className="flex gap-2">
        {['all', 'active', 'sold', 'dead'].map((status) => (
          <Button
            key={status}
            variant={filter === status ? 'default' : 'outline'}
            onClick={() => setFilter(status)}
            className="capitalize"
          >
            {status}
          </Button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Loading animals...</p>
        </div>
      ) : animals.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center h-64">
            <p className="text-gray-500 mb-4">No animals found</p>
            <Button onClick={() => router.push('/animals/add')}>
              Add Your First Animal
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {animals.map((animal) => (
            <Card
              key={animal.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => router.push(`/animals/${animal.id}`)}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-lg">{animal.origin_calf_no}</span>
                  <Badge className={getStatusColor(animal.status)}>
                    {animal.status}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Species:</span>
