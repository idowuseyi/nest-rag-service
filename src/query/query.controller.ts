import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RagService } from './services/rag.service';
import { QueryDto } from './dto/query.dto';

@ApiTags('query')
@Controller('query')
export class QueryController {
  constructor(private readonly ragService: RagService) { }

  @Post()
  @ApiOperation({ summary: 'Ask a question based on uploaded documents' })
  @ApiResponse({ status: 201, description: 'Answer retrieved successfully.' })
  async query(@Body() queryDto: QueryDto) {
    return this.ragService.answerQuestion(queryDto.question);
  }
}
