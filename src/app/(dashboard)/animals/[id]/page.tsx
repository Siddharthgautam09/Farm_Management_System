'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { animalService } from '@/lib/api/animals';
import { reportService } from '@/lib/api/reports';

export default function AnimalDetailPage() {
  const params = useParams();
  const animalId = params.id as string;
  const [data, setData] = useState<any>(null);
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnimalData();
  }, [animalId]);

  const loadAnimalData = async () => {
    try {
      const [animalData, summaryData] = await Promise.all([
        animalService.getAnimalById(animalId),
        reportService.getAnimalSummary(animalId),
      ]);
      setData(animalData);
      setSummary(summaryData);
    } catch (error) {
      console.error('Error loading animal data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading animal details...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Animal not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Animal ID: {data.origin_calf_no}</h1>
          <p className="text-gray-500 capitalize">{data.species} • {data.incoming_company}</p>
        </div>
        <Badge className={data.status === 'active' ? 'bg-green-500' : 'bg-gray-500'}>
          {data.status}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Current Stage</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold capitalize">{data.current_stage.replace('_', ' ')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Age</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{data.age} months</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Entry Weight</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{data.weight_entry} kg</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Cost</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${summary?.costs?.total?.toFixed(2) || '0.00'}</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="weights">Weights</TabsTrigger>
          <TabsTrigger value="feeding">Feeding</TabsTrigger>
          <TabsTrigger value="medicine">Medicine</TabsTrigger>
          <TabsTrigger value="vaccine">Vaccine</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Origin Calf No</p>
                <p className="font-medium">{data.origin_calf_no}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Entry Date</p>
                <p className="font-medium">{new Date(data.entry_date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Incoming Company</p>
                <p className="font-medium">{data.incoming_company}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Calf Price</p>
                <p className="font-medium">${data.calf_price}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Room Number</p>
                <p className="font-medium">{data.room_no}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-600">Calf Price</span>
                  <span className="font-medium">${summary?.costs?.calfPrice?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-600">Feeding Cost</span>
                  <span className="font-medium">${summary?.costs?.feeding?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-600">Medicine Cost</span>
                  <span className="font-medium">${summary?.costs?.medicine?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-600">Vaccine Cost</span>
                  <span className="font-medium">${summary?.costs?.vaccine?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="font-semibold text-lg">Total Cost</span>
                  <span className="font-bold text-lg">${summary?.costs?.total?.toFixed(2) || '0.00'}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weights">
          <Card>
            <CardHeader>
              <CardTitle>Weight History</CardTitle>
            </CardHeader>
            <CardContent>
              {data.animal_weights?.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No weight records found</p>
              ) : (
                <div className="space-y-2">
                  {data.animal_weights?.map((weight: any) => (
                    <div key={weight.id} className="flex justify-between items-center p-3 border rounded">
                      <div>
                        <p className="font-medium">LBW {weight.sequence_number}</p>
                        <p className="text-sm text-gray-600 capitalize">{weight.stage.replace('_', ' ')}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{weight.weight} kg</p>
                        <p className="text-sm text-gray-600">{new Date(weight.measurement_date).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feeding">
          <Card>
            <CardHeader>
              <CardTitle>Feeding Records</CardTitle>
            </CardHeader>
            <CardContent>
              {data.feeding_records?.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No feeding records found</p>
              ) : (
                <div className="space-y-2">
                  {data.feeding_records?.map((record: any) => (
                    <div key={record.id} className="p-3 border rounded">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium capitalize">{record.feed_type.replace('_', ' ')}</p>
                          <p className="text-sm text-gray-600">{record.company}</p>
                        </div>
                        <Badge>${record.cost}</Badge>
                      </div>
                      <div className="text-sm text-gray-600">
                        <p>Daily Use: {record.daily_use} | Date: {new Date(record.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="medicine">
          <Card>
            <CardHeader>
              <CardTitle>Medicine Records</CardTitle>
            </CardHeader>
            <CardContent>
              {data.medicine_records?.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No medicine records found</p>
              ) : (
                <div className="space-y-2">
                  {data.medicine_records?.map((record: any) => (
                    <div key={record.id} className="p-3 border rounded">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium">{record.drug_name}</p>
                          <p className="text-sm text-gray-600">{record.company}</p>
                        </div>
                        <Badge>${record.cost}</Badge>
                      </div>
                      <div className="text-sm text-gray-600">
                        <p>Dose: {record.dose} {record.drug_type} | Treatment Days: {record.treatment_days}
