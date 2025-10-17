'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

const vaccineSchema = z.object({
  animal_id: z.string().uuid('Invalid animal ID'),
  vaccine_name: z.string().min(1, 'Vaccine name is required'),
  volume: z.number().positive('Volume must be positive'),
  price: z.number().positive('Price must be positive'),
  dose: z.number().positive('Dose must be positive'),
  first_dose_date: z.string(),
  second_dose_interval_days: z.number().int().positive('Interval must be positive'),
});

type VaccineFormValues = z.infer<typeof vaccineSchema>;

interface VaccineFormProps {
  animalId?: string;
  onSubmit: (data: VaccineFormValues) => Promise<void>;
  onCancel?: () => void;
}

export default function VaccineForm({ animalId, onSubmit, onCancel }: VaccineFormProps) {
  const form = useForm<VaccineFormValues>({
    resolver: zodResolver(vaccineSchema),
    defaultValues: {
      animal_id: animalId || '',
      first_dose_date: new Date().toISOString().split('T')[0],
      second_dose_interval_days: 21, // Default 21 days
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {!animalId && (
          <FormField
            control={form.control}
            name="animal_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Animal ID</FormLabel>
                <FormControl>
                  <Input placeholder="Enter animal ID" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="vaccine_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Vaccine Name</FormLabel>
              <FormControl>
                <Input placeholder="Vaccine name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="volume"
            render={({ field }: { field: any }) => (
              <FormItem>
                <FormLabel>Volume (ml)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="0.0"
                    {...field}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(parseFloat(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dose"
            render={({ field }: { field: any }) => (
              <FormItem>
                <FormLabel>Dose (ml)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="0.0"
                    {...field}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(parseFloat(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="price"
            render={({ field }: { field: any }) => (
              <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    {...field}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(parseFloat(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="first_dose_date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Dose Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="second_dose_interval_days"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Second Dose Interval (days)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="21"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex gap-2">
          <Button type="submit" className="flex-1">
            Add Vaccine Record
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Form>
  );
}
