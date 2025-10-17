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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const medicineSchema = z.object({
  animal_id: z.string().uuid('Invalid animal ID'),
  drug_name: z.string().min(1, 'Drug name is required'),
  company: z.string().min(1, 'Company name is required'),
  drug_type: z.enum(['ml', 'tablet', 'gram', 'injection']),
  dose: z.number().positive('Dose must be positive'),
  volume: z.number().positive('Volume must be positive'),
  total_price: z.number().positive('Price must be positive'),
  treatment_days: z.number().int().positive('Treatment days must be positive'),
  illness: z.string().optional(),
  date: z.string(),
});

type MedicineFormValues = z.infer<typeof medicineSchema>;

interface MedicineFormProps {
  animalId?: string;
  onSubmit: (data: MedicineFormValues) => Promise<void>;
  onCancel?: () => void;
}

export default function MedicineForm({ animalId, onSubmit, onCancel }: MedicineFormProps) {
  const form = useForm<MedicineFormValues>({
    resolver: zodResolver(medicineSchema),
    defaultValues: {
      animal_id: animalId || '',
      date: new Date().toISOString().split('T')[0],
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

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="drug_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Drug Name</FormLabel>
                <FormControl>
                  <Input placeholder="Drug name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Drug Company</FormLabel>
                <FormControl>
                  <Input placeholder="Company name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="drug_type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Drug Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select drug type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="ml">ML (Milliliters)</SelectItem>
                  <SelectItem value="tablet">Tablet</SelectItem>
                  <SelectItem value="gram">Gram</SelectItem>
                  <SelectItem value="injection">Injection</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="dose"
            render={({ field }: { field: any }) => (
              <FormItem>
                <FormLabel>Dose</FormLabel>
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
            name="volume"
            render={({ field }: { field: any }) => (
              <FormItem>
                <FormLabel>Volume</FormLabel>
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
            name="total_price"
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
            name="treatment_days"
            render={({ field }: { field: any }) => (
              <FormItem>
                <FormLabel>Treatment Days</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="0"
                    {...field}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(parseInt(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="illness"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Illness (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe the illness..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-2">
          <Button type="submit" className="flex-1">
            Add Medicine Record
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
