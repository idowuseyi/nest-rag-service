# RAG Service

A robust Retrieval-Augmented Generation (RAG) service built with NestJS, designed to ingest documents, generate embeddings, and provide semantic search capabilities.

## 🚀 Features

- **Document Ingestion**: Supports uploading PDF, DOCX, and TXT files.
- **Text Extraction**: Automatically extracts text content from uploaded documents.
- **Smart Chunking**: Implements a word-based chunking strategy with overlap to preserve context.
- **Vector Storage**: Uses ChromaDB for efficient vector storage and retrieval.
- **Embeddings**: Generates high-quality embeddings for semantic search.
- **API Documentation**: Fully documented API using Swagger.

## 🛠️ System Architecture

### Chunking Strategy
The system uses a **word-based chunking** method to ensure that semantic meaning is preserved as much as possible.
- **Chunk Size**: 500 words
- **Overlap**: 50 words

This overlap ensures that context is not lost at the boundaries of chunks, improving the quality of retrieval results.

### Tech Stack
- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: ChromaDB (Vector Store)
- **Documentation**: Swagger UI

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd rag_service
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory:
    ```env
    # Add your environment variables here
    ```

4.  **Run with Docker**
    ```bash
    docker-compose up --build
    ```

## 🏃‍♂️ Running Locally

To run the application without Docker:

```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode
npm run start:prod
```

## 🧪 Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

## 📚 API Documentation

Once the application is running, you can access the Swagger UI documentation at:

```
http://localhost:4100/api
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
