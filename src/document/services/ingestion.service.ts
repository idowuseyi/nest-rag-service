import { Injectable } from '@nestjs/common';
import { ExtractionService } from './extraction.service';
import { ChunkingService } from './chunking.service';
import { EmbeddingService } from './embedding.service';
import { VectorStoreService } from './vector-store.service';
import { DocumentService } from '../document.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class IngestionService {
  constructor(
    private readonly extractionService: ExtractionService,
    private readonly chunkingService: ChunkingService,
    private readonly embeddingService: EmbeddingService,
    private readonly vectorStoreService: VectorStoreService,
    private readonly documentService: DocumentService,
  ) { }

  async ingest(file: Express.Multer.File) {
    // 1. Extract text
    const text = await this.extractionService.extractText(file);

    // 2. Chunk text
    const chunks = this.chunkingService.chunkText(text);

    // 3. Generate embeddings and prepare for vector store
    const documentsToAdd: { id: string; text: string; embedding: number[]; metadata: any }[] = [];
    const docId = uuidv4();

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      const embedding = await this.embeddingService.generateEmbedding(chunk);
      const chunkId = `${docId}-${i}`;

      documentsToAdd.push({
        id: chunkId,
        text: chunk,
        embedding,
        metadata: {
          documentId: docId,
          filename: file.originalname,
          chunkIndex: i,
        },
      });
    }

    // 4. Store in Vector DB
    await this.vectorStoreService.addDocuments(documentsToAdd);

    // 5. Record metadata in DB
    const metadata = {
      id: docId,
      filename: file.originalname,
      chunkCount: chunks.length,
      uploadedAt: new Date(),
    };
    await this.documentService.saveMetadata(metadata);

    return {
      message: 'Document ingested successfully',
      documentId: docId,
      chunks: chunks.length,
    };
  }
}
