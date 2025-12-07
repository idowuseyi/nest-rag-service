import { Module } from '@nestjs/common';
import { QueryController } from './query.controller';
import { RagService, LlmService } from './services';
import { ConfigModule } from '@nestjs/config';
import { DocumentModule } from '../document/document.module';
import { VectorStoreService } from '../document/services/vector-store.service';
import { EmbeddingService } from '../document/services/embedding.service';

@Module({
  imports: [ConfigModule, DocumentModule],
  controllers: [QueryController],
  providers: [RagService, LlmService, VectorStoreService, EmbeddingService],
})
export class QueryModule { }
