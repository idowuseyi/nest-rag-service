import { Injectable } from '@nestjs/common';

@Injectable()
export class IngestionService {
  ingest = jest.fn();
}
