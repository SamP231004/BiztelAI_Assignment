import { pgTable, serial, text, integer, jsonb, timestamp } from 'drizzle-orm/pg-core';

export const operationalDocuments = pgTable('operational_documents', {
    id: serial('id').primaryKey(),
    filename: text('filename').notNull(),
    fileUrl: text('file_url').notNull(),
    status: text('status', { enum: ['PENDING_REVIEW', 'REVIEWED', 'EXCEPTION'] }).default('PENDING_REVIEW').notNull(),

    shift: text('shift'),
    machineNumber: text('machine_number'),
    quantityProduced: integer('quantity_produced'),

    extractedData: jsonb('extracted_data').notNull().$type<{
        date: { value: string; confidence: number; error: string | null };
        shift: { value: string; confidence: number; error: string | null };
        employeeNumber: { value: string; confidence: number; error: string | null };
        operationCode: { value: string; confidence: number; error: string | null };
        machineNumber: { value: string; confidence: number; error: string | null };
        workOrderNumber: { value: string; confidence: number; error: string | null };
        quantityProduced: { value: number | null; confidence: number; error: string | null };
        timeTaken: { value: string; confidence: number; error: string | null };
    }>(),

    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
});