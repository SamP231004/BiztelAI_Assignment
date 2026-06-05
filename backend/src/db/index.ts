import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema.js';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the serverless connection to Neon Postgres
const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });