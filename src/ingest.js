import fs from "node:fs";

import pgvector from "pgvector";
import { pool, inicializarBanco } from "./db.js";
import { criarChunks } from "./chunker.js";
import { gerarEmbedding } from "./embeddings.js";

async function ingest() {
  await inicializarBanco();

  await pool.query(`
  TRUNCATE TABLE document_chunks RESTART IDENTITY
  `);

  const documentName = "empresa.txt";

  const texto = fs.readFileSync(
    new URL("../documents/empresa.txt", import.meta.url),
    "utf-8"
  );

  const chunks = criarChunks(texto, 180, 30);

  console.log(
    `Foram gerados ${chunks.length} chunks.`
  );

  for (const chunk of chunks) {
    console.log(
      `Gerando embedding do chunk ${chunk.index}...`
    );

    const embedding =
      await gerarEmbedding(chunk.content);

    console.log(
      `Embedding possui ${embedding.length} dimensões.`
    );

    await pool.query(
      `
      INSERT INTO document_chunks (
        document_name,
        chunk_index,
        content,
        embedding
      )
      VALUES ($1, $2, $3, $4)
      `,
      [
        documentName,
        chunk.index,
        chunk.content,
        pgvector.toSql(embedding)
      ]
    );

    console.log(
      `Chunk ${chunk.index} armazenado.`
    );
  }

  console.log("\nIngestão concluída.");

  await pool.end();
}

ingest().catch(console.error);