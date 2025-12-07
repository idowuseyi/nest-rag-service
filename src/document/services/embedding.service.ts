import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class EmbeddingService {
  private readonly apiKey: string;
  private readonly apiUrl = 'https://openrouter.ai/api/v1/embeddings'; // Verify this endpoint

  constructor(private readonly configService: ConfigService) {
    this.apiKey = this.configService.get<string>('OPENROUTER_API_KEY') || '';
  }

  async generateEmbedding(text: string): Promise<number[]> {
    const maxRetries = 3;
    let attempt = 0;

    while (attempt < maxRetries) {
      try {
        const response = await axios.post(
          this.apiUrl,
          {
            model: 'text-embedding-ada-002',
            input: text,
          },
          {
            headers: {
              'Authorization': `Bearer ${this.apiKey}`,
              'Content-Type': 'application/json',
            },
            timeout: 5000, // 5s timeout
          },
        );
        return response.data.data[0].embedding;
      } catch (error) {
        attempt++;
        console.error(`Error generating embedding (Attempt ${attempt}/${maxRetries}):`, error.message);

        if (attempt >= maxRetries) {
          console.error('Final error details:', error.response?.data || error.message);
          throw new Error(`Failed to generate embedding after ${maxRetries} attempts`);
        }

        // Exponential backoff: 1s, 2s, 4s
        const delay = Math.pow(2, attempt - 1) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
    throw new Error('Failed to generate embedding: Max retries reached');
  }
}
