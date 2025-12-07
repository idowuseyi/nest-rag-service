import { Injectable } from '@nestjs/common';

@Injectable()
export class ChunkingService {
  chunkText(text: string, chunkSize: number = 500, overlap: number = 50): string[] {
    // Simple character/word based chunking for now. 
    // Ideally use a tokenizer, but for "clean programming" and speed, simple split is okay initially.
    // Let's do a simple word-based chunking to avoid splitting words.

    const words = text.split(/\s+/);
    const chunks: string[] = [];

    for (let i = 0; i < words.length; i += (chunkSize - overlap)) {
      const chunk = words.slice(i, i + chunkSize).join(' ');
      chunks.push(chunk);
    }

    return chunks;
  }
}
