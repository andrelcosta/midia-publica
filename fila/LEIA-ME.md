# Fila de publicação (Instagram)

Um post por item em `fila.json`.
- tipo: CARROSSEL, REELS ou FOTO
- links: endereços públicos das mídias (1 para REELS/FOTO; 2 a 10 para CARROSSEL)
- publicar_em: data e hora com fuso (ex.: 2026-12-08T12:00:00-03:00)
- status: aguardando -> aprovado (só o André aprova) -> publicado | erro

O n8n confere a cada 15 minutos e publica só o que estiver `aprovado` e com a hora vencida.
Nunca colocar token ou senha aqui. Esta pasta é pública.
