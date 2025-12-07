import { ApiProperty } from '@nestjs/swagger';

export class QueryDto {
  @ApiProperty({
    description: 'The question to ask the RAG system',
    example: 'What is the content of the uploaded document?',
  })
  question: string;
}
