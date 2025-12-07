import { Test, TestingModule } from '@nestjs/testing';
import { DocumentController } from './document.controller';
import { IngestionService } from './services/ingestion.service';
import { DocumentService } from './document.service';
import { BadRequestException } from '@nestjs/common';

jest.mock('./services/ingestion.service');
jest.mock('./document.service');

describe('DocumentController', () => {
  let controller: DocumentController;
  let ingestionService: IngestionService;

  const mockIngestionService = {
    ingest: jest.fn(),
  };

  const mockDocumentService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DocumentController],
      providers: [
        {
          provide: IngestionService,
          useValue: mockIngestionService,
        },
        {
          provide: DocumentService,
          useValue: mockDocumentService,
        },
      ],
    }).compile();

    controller = module.get<DocumentController>(DocumentController);
    ingestionService = module.get<IngestionService>(IngestionService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('uploadFile', () => {
    it('should upload a valid PDF file', async () => {
      const file = {
        fieldname: 'file',
        originalname: 'test.pdf',
        encoding: '7bit',
        mimetype: 'application/pdf',
        buffer: Buffer.from('test'),
        size: 100,
      } as Express.Multer.File;

      mockIngestionService.ingest.mockResolvedValue({ message: 'success' });

      const result = await controller.uploadFile(file);
      expect(result).toEqual({ message: 'success' });
      expect(ingestionService.ingest).toHaveBeenCalledWith(file);
    });

    it('should upload a valid DOCX file', async () => {
      const file = {
        fieldname: 'file',
        originalname: 'test.docx',
        encoding: '7bit',
        mimetype: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        buffer: Buffer.from('test'),
        size: 100,
      } as Express.Multer.File;

      mockIngestionService.ingest.mockResolvedValue({ message: 'success' });

      const result = await controller.uploadFile(file);
      expect(result).toEqual({ message: 'success' });
    });

    it('should upload a valid TXT file', async () => {
      const file = {
        fieldname: 'file',
        originalname: 'test.txt',
        encoding: '7bit',
        mimetype: 'text/plain',
        buffer: Buffer.from('test'),
        size: 100,
      } as Express.Multer.File;

      mockIngestionService.ingest.mockResolvedValue({ message: 'success' });

      const result = await controller.uploadFile(file);
      expect(result).toEqual({ message: 'success' });
    });
  });
});
