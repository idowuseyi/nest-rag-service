import { Injectable } from '@nestjs/common';

@Injectable()
export class DocumentService {
  // This service will handle metadata storage/retrieval (e.g., from a Postgres DB if we had one, or just mocking/using Chroma metadata for now)
  // For this task, we might just list what's in Chroma or keep a simple in-memory list or file-based list if needed.
  // Requirement says "Record document metadata in DB". I'll assume we can use a simple JSON file or just rely on Chroma for now, 
  // but to be "production ready" I should probably use a real DB or at least a persistent store. 
  // Given the constraints and "Vector DB + OpenRouter" focus, I'll stick to Chroma for vector data.
  // But for "/documents" list, querying Chroma might be slow or limited.
  // I'll implement a simple in-memory store for metadata for now, or use SQLite if needed.
  // Let's start with in-memory for simplicity and speed, but structure it so it can be swapped.

  private documents: any[] = []; // Mock DB

  async saveMetadata(metadata: any) {
    this.documents.push(metadata);
    return metadata;
  }

  async findAll() {
    return this.documents;
  }

  async findOne(id: string) {
    return this.documents.find(doc => doc.id === id);
  }
}
