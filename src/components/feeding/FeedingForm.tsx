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

const feedingSchema = z.object({
  animal_id: z.string().uuid('Invalid animal ID').optional().or(z.literal('')),
  feed_type: z.enum(['mcr', 'concentrate', 'alfa_alfa', 'hey', 'premix']),
  company: z.string().min(1, 'Company name is required'),
  quantity: z.number().positive('Quantity must be positive'),
  daily_use: z.number().positive('Daily use must be positive'),
  price_per_unit: z.number().positive('Price must be positive'),
  date: z.string(),
});

type FeedingFormValues = z.infer<typeof feedingSchema>;

interface FeedingFormProps {
  roomId?: number;
  stage?: string;
  animalId?: string;
  onSubmit: (data: FeedingFormValues) => Promise<void>;
  onCancel?: () => void;
}

export default function FeedingForm({
  roomId,
  stage,
  animalId,
  onSubmit,
  onCancel,
}: FeedingFormProps) {
  const form = useForm<FeedingFormValues>({
    resolver: zodResolver(feedingSchema),
    defaultValues: {
      animal_id: animalId || '',
      date: new Date().toISOString().split('T')[0],
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {!animalId && !roomId && (
          <FormField
            control={form.control}
            name="animal_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Animal ID (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="Enter animal ID or leave empty for room-level" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="feed_type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Feed Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select feed type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="mcr">MCR (Milk Cow Replacement)</SelectItem>
                  <SelectItem value="concentrate">Concentrated Feed</SelectItem>
                  <SelectItem value="alfa_alfa">Alfa Alfa</SelectItem>
                  <SelectItem value="hey">Hey</SelectItem>
                  <SelectItem value="premix">Premix / Food Additives</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Company/Provider</FormLabel>
              <FormControl>
                <Input placeholder="Company name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Quantity</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="0.0"
                    {...field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="daily_use"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Daily Use</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="0.0"
                    {...field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="price_per_unit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price per Unit</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    {...field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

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

        <div className="flex gap-2">
          <Button type="submit" className="flex-1">
            Add Feeding Record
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
