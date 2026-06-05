import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import multer from 'multer';
import cors from 'cors';
import { db } from './db/index.js';
import { operationalDocuments } from './db/schema.js';
import { extractDocumentData } from './services/aiService.js';
import { eq, sql } from 'drizzle-orm';

const app = express();
// Increase file size limit for high-res images/PDFs
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

app.use(cors());
app.use(express.json({ limit: '50mb' }));

app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const extracted = await extractDocumentData(req.file.buffer, req.file.mimetype);

    // Safely target the new rows array
    const extractedArray = extracted.rows || [];
    const fileUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

    // Filter out completely blank rows in case the AI scanned the empty grid lines (4-10)
    const validRows = extractedArray.filter((row: any) =>
      row.employeeNumber?.value || row.machineNumber?.value || row.quantityProduced?.value
    );

    const insertPromises = validRows.map(async (rowData: any, index: number) => {
      const hasErrors = Object.values(rowData).some((field: any) => field.error !== null || field.confidence < 70);
      const initialStatus = hasErrors ? 'EXCEPTION' : 'PENDING_REVIEW';

      return db.insert(operationalDocuments).values({
        filename: `${req.file!.originalname} (Row ${index + 1})`,
        fileUrl: fileUrl,
        status: initialStatus,
        shift: rowData.shift?.value || null,
        machineNumber: rowData.machineNumber?.value || null,
        quantityProduced: rowData.quantityProduced?.value || null,
        extractedData: rowData,
      }).returning();
    });

    const records = await Promise.all(insertPromises);
    res.status(201).json(records.map(r => r[0]));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Processing failed' });
  }
});

app.get('/api/documents', async (req, res) => {
  const records = await db.select().from(operationalDocuments).orderBy(sql`${operationalDocuments.createdAt} DESC`);
  res.json(records);
});

app.put('/api/documents/:id', async (req, res) => {
  const { id } = req.params;
  const { updatedData } = req.body;

  const [updatedRecord] = await db.update(operationalDocuments)
    .set({
      extractedData: updatedData,
      shift: updatedData.shift?.value,
      machineNumber: updatedData.machineNumber?.value,
      quantityProduced: updatedData.quantityProduced?.value ? parseInt(updatedData.quantityProduced.value) : null,
      status: 'REVIEWED',
      updatedAt: new Date(),
    })
    .where(eq(operationalDocuments.id, parseInt(id)))
    .returning();

  res.json(updatedRecord);
});

app.get('/api/analytics', async (req, res) => {
  const summary = await db.select({
    status: operationalDocuments.status,
    count: sql<number>`count(*)`,
    totalQuantity: sql<number>`sum(${operationalDocuments.quantityProduced})`
  }).from(operationalDocuments).groupBy(operationalDocuments.status);

  res.json(summary);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server operating on port ${PORT}`));