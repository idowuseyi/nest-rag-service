import { Controller, Post, UseInterceptors, UploadedFile, Get, Param, ParseFilePipeBuilder, HttpStatus, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes, ApiBody, ApiResponse } from '@nestjs/swagger';
import { IngestionService } from './services/ingestion.service';
import { DocumentService } from './document.service';

@ApiTags('documents')
@Controller('documents')
export class DocumentController {
  constructor(
    private readonly ingestionService: IngestionService,
    private readonly documentService: DocumentService,
  ) { }

  @Post('upload')
  @ApiOperation({ summary: 'Upload a document (PDF, DOCX, TXT)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Document uploaded and processed successfully.' })
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({
          fileType: '.(pdf|docx|txt)$',
        })
        .build({
          fileIsRequired: true,
          errorHttpStatusCode: HttpStatus.BAD_REQUEST,
          exceptionFactory: (errors) => {
            return new BadRequestException('Invalid file type. Expected PDF, DOCX, or TXT.');
          }
        }),
    )
    file: Express.Multer.File,
  ) {
    return this.ingestionService.ingest(file);
  }

  @Get()
  @ApiOperation({ summary: 'List all uploaded documents' })
  @ApiResponse({ status: 200, description: 'List of documents.' })
  async findAll() {
    return this.documentService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get document details by ID' })
  @ApiResponse({ status: 200, description: 'Document details.' })
  async findOne(@Param('id') id: string) {
    return this.documentService.findOne(id);
  }
}
