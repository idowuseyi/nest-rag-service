import { Module } from '@nestjs/common';
import { DocumentController } from './document.controller';
import { DocumentService } from './document.service';
import { ExtractionService } from './services/extraction.service';
import { ChunkingService } from './services/chunking.service';
import { EmbeddingService } from './services/embedding.service';
import { VectorStoreService } from './services/vector-store.service';
import { IngestionService } from './services/ingestion.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  controllers: [DocumentController],
  providers: [
    DocumentService,
    ExtractionService,
    ChunkingService,
    EmbeddingService,
    VectorStoreService,
    IngestionService,
  ],
})
export class DocumentModule { }
