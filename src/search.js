import pgvector from "pgvector";

import { pool } from "./db.js";
import { gerarEmbedding } from "./embeddings.js";

async function buscar(pergunta) {
  console.log("\nPergunta:");
  console.log(pergunta);

  const queryEmbedding =
    await gerarEmbedding(pergunta);

  const result = await pool.query(
    `
    SELECT
      id,
      document_name,
      chunk_index,
      content,

      1 - (embedding <=> $1) AS similarity

    FROM document_chunks

    ORDER BY embedding <=> $1

    LIMIT 3
    `,
    [
      pgvector.toSql(queryEmbedding)
    ]
  );

  console.log("\nChunks encontrados:\n");

  for (const row of result.rows) {
    console.log(
      `ID: ${row.id} | Chunk: ${row.chunk_index}`
    );

    console.log(
      `Similaridade: ${Number(row.similarity).toFixed(4)}`
    );

    console.log(row.content);

    console.log("--------------------------");
  }
}

await buscar(
  "Quanto tempo de férias um funcionário possui?"
);

await pool.end();