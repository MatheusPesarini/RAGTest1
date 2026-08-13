import pg from "pg";
import pgvector from "pgvector/pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

pool.on("connect", async (client) => {
  await pgvector.registerTypes(client);
});

export async function inicializarBanco() {
  await pool.query(`
    CREATE EXTENSION IF NOT EXISTS vector
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS document_chunks (
      id BIGSERIAL PRIMARY KEY,

      document_name TEXT NOT NULL,

      chunk_index INTEGER NOT NULL,

      content TEXT NOT NULL,

      embedding VECTOR(768) NOT NULL,

      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);
}