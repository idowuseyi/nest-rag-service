import { Injectable } from '@nestjs/common';
import { PDFParse } from 'pdf-parse';
import * as mammoth from 'mammoth';

@Injectable()
export class ExtractionService {
  async extractText(file: Express.Multer.File): Promise<string> {
    const mimeType = file.mimetype;
    const buffer = file.buffer;

    if (mimeType === 'application/pdf') {
      const pdfParser = new PDFParse({ data: buffer });
      const data = await pdfParser.getText();
      return data.text;
    } else if (
      mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      const result = await mammoth.extractRawText({ buffer });
      return result.value;
    } else if (mimeType === 'text/plain') {
      return buffer.toString('utf-8');
    } else {
      throw new Error('Unsupported file type');
    }
  }
}
