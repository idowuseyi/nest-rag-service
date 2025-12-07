import { Injectable } from '@nestjs/common';
import { EmbeddingService } from '../../document/services/embedding.service';
import { VectorStoreService } from '../../document/services/vector-store.service';
import { LlmService } from './llm.service';

@Injectable()
export class RagService {
  constructor(
    private readonly embeddingService: EmbeddingService,
    private readonly vectorStoreService: VectorStoreService,
    private readonly llmService: LlmService,
  ) { }

  async answerQuestion(question: string) {
    // 1. Embed question
    const questionEmbedding = await this.embeddingService.generateEmbedding(question);

    // 2. Retrieve relevant chunks
    const results = await this.vectorStoreService.search(questionEmbedding, 3);

    // Extract text and metadata from results
    // Chroma query result structure: { ids: [[]], distances: [[]], metadatas: [[]], documents: [[]] }
    const relevantDocs = results.documents[0];
    const metadatas = results.metadatas[0];
    const distances = results.distances ? results.distances[0] : [];

    // 3. Construct Prompt
    const context = relevantDocs.join('\n\n');
    const prompt = `Context:\n${context}\n\nQuestion: ${question}\n\nAnswer:`;

    // 4. Generate Answer
    const answer = await this.llmService.generateAnswer(prompt);

    return {
      question,
      answer,
      sources: metadatas.map((m, i) => ({
        ...m,
        similarity: distances[i] ? 1 - distances[i] : undefined, // Chroma returns distance, similarity is roughly 1-distance for cosine
        text: relevantDocs[i],
      })),
    };
  }
}
