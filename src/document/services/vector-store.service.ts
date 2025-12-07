import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ChromaClient, Collection } from 'chromadb';

import { EmbeddingFunction } from 'chromadb';

class DummyEmbeddingFunction implements EmbeddingFunction {
  async generate(texts: string[]): Promise<number[][]> {
    // We generate embeddings manually, so this is just to satisfy Chroma's requirement
    return texts.map(() => []);
  }
}

@Injectable()
export class VectorStoreService implements OnModuleInit {
  private client: ChromaClient;
  private collection: Collection;

  constructor(private readonly configService: ConfigService) {
    const chromaUrl = this.configService.get<string>('CHROMA_DB_URL');
    this.client = new ChromaClient({ path: chromaUrl });
  }

  async onModuleInit() {
    this.collection = await this.client.getOrCreateCollection({
      name: 'documents',
      embeddingFunction: new DummyEmbeddingFunction(),
    });
  }

  async addDocuments(documents: { id: string; text: string; embedding: number[]; metadata: any }[]) {
    if (documents.length === 0) return;

    await this.collection.add({
      ids: documents.map(d => d.id),
      embeddings: documents.map(d => d.embedding),
      metadatas: documents.map(d => d.metadata),
      documents: documents.map(d => d.text),
    });
  }

  async search(queryEmbedding: number[], limit: number = 5) {
    const results = await this.collection.query({
      queryEmbeddings: [queryEmbedding],
      nResults: limit,
    });
    return results;
  }
}
