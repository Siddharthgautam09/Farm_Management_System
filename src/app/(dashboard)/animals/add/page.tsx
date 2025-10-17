'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AnimalForm from '@/components/animals/AnimalForm';
import { animalService } from '@/lib/api/animals';

export default function AddAnimalPage() {
  const router = useRouter();

  const handleSubmit = async (data: any) => {
    try {
      await animalService.createAnimal({
        ...data,
        current_stage: 'receiving' as const,
        status: 'active' as const,
      });
      alert('Animal added successfully!');
      router.push('/animals');
    } catch (error) {
      console.error('Error adding animal:', error);
      alert('Failed to add animal');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Add New Animal</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Animal Information</CardTitle>
        </CardHeader>
        <CardContent>
          <AnimalForm onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  );
}
