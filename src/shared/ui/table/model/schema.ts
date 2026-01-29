import { z } from 'zod';

export const ServiceOptionSchema = z.object({
  id: z.string(),
  label: z.string(),
  price: z.number(),
});

export const ServiceGroupSchema = z.object({
  id: z.string(),
  title: z.string(),
  options: z.array(ServiceOptionSchema),
});

export const TableColumnSchema = z.object({
  key: z.string(),
  title: z.string(),
  align: z.enum(['left', 'center', 'right']).optional(),
});

export const TableSchema = z.object({
  header: z.string().optional(),
  columns: z.array(TableColumnSchema),
  data: z.array(ServiceGroupSchema),
});

export type TableProps = z.infer<typeof TableSchema>;
export type TableColumn = z.infer<typeof TableColumnSchema>
export type ServiceGroup = z.infer<typeof ServiceGroupSchema>
export type ServiceOption = z.infer<typeof ServiceOptionSchema>
