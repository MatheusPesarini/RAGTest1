export function criarChunks(
  texto,
  chunkSize = 500,
  overlap = 100
) {
  const chunks = [];

  let inicio = 0;
  let indice = 0;

  while (inicio < texto.length) {
    const fim = Math.min(
      inicio + chunkSize,
      texto.length
    );

    const conteudo = texto
      .slice(inicio, fim)
      .trim();

    if (conteudo.length > 0) {
      chunks.push({
        index: indice,
        content: conteudo
      });

      indice++;
    }

    inicio += chunkSize - overlap;
  }

  return chunks;
}