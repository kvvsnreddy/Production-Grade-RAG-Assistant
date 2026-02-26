 Production  Grade RAG Assistant

 Table of Contents
1. [Overview](overview)
2. [Architecture](architecture)
3. [Features](features)
4. [Setup Instructions](setup  instructions)
5. [Embedding Strategy](embedding  strategy)
6. [Similarity Search](similarity  search)
7. [Prompt Design](prompt  design)

┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │  External APIs  │
│   (React)       │◄──►│   (Node.js)     │◄──►│  (Gemini)       │
│                 │    │                 │    │                 │
│ - Chat UI       │    │ - API Routes    │    │ - Embeddings    │
│ - State Mgmt    │    │ - Vector Math   │    │ - LLM Responses │
│ - LocalStorage  │    │ - Document      │    │                 │
└─────────────────┘    │   Processing    │    └─────────────────┘
                       └─────────────────┘
                                │
                       ┌─────────────────┐
                       │  Data Storage   │
                       │                 │
                       │ - docs.json     │
                       │ - vector_store. │
                       │   json          │
                       └─────────────────┘
 Overview

This project implements a   Retrieval  Augmented Generation (RAG)   assistant that retrieves factual information from a private knowledge base and generates accurate responses using a Large Language Model (LLM). The system prevents AI hallucinations by grounding responses in retrieved context, ensuring the assistant provides reliable, company  specific information.

      

 Architecture
Structure
Organize your files as follows to maintain a production-grade codebase:
rag-assistant/
├── backend/
│   ├── data/
│   │   ├── docs.json
│   │   └── vector_store.json
│   ├── scripts/
│   │   └── ingest.js
│   ├── utils/
│   │   └── vector_math.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── Message.jsx
│   │   │   └── InputField.jsx
│   │   └── App.jsx
│   ├── index.html
│   └── package.json
├── package.json
└── README.md


 System Components
1.   Frontend  :
      Built with React.js for a responsive chat interface.
      Handles user input, displays messages, and manages session state using `localStorage`.

2.   Backend  :
      Built with Node.js and Express.js.
      Implements RESTful API endpoints for chat interactions.
      Handles document ingestion, embedding generation, similarity search, and LLM integration.

3.   Data Storage  :
      `docs.json`: Stores raw documents (knowledge base).
      `vector_store.json`: Stores processed document chunks and their embeddings.

4.   External APIs  :
        Gemini API  : Used for generating embeddings and LLM responses.
        Cosine Similarity Library  : Computes similarity scores between vectors.

 Workflow
1.   Ingestion  :
      Documents are chunked into smaller pieces.
      Embeddings are generated for each chunk and stored in `vector_store.json`.

2.   Query Processing  :
      User queries are converted into embeddings.
      Similarity search retrieves the most relevant document chunks.

3.   Response Generation  :
      Retrieved chunks are injected into the LLM prompt.
      The LLM generates grounded responses based on the provided context.

      

 Features

✅   Document Knowledge Base  :
      Supports JSON  based storage of documents.
      Implements proper chunking with overlap to preserve context.

✅   RAG Implementation  :
      Embedding  based retrieval ensures accurate context matching.
      Similarity threshold prevents irrelevant matches.

✅   LLM Integration  :
      Real API integration with Gemini.
      Structured prompts ensure grounded responses.

✅   Chat Interface  :
      Responsive React UI with message history.
      Loading indicators and error handling for a smooth user experience.

✅   Context Handling  :
      Maintains conversation history while prioritizing retrieved context.
      Limits history to prevent memory issues.

✅   API Endpoints  :
      `/api/chat`: Handles chat requests and returns structured responses.
      `/api/health`: Provides system health status.

      

 Setup Instructions

 Prerequisites
   Node.js (v18+)
   npm or yarn
   Gemini API Key

 Steps

1.   Clone the Repository  :
   ```bash
   git clone https://github.com/your  repo/rag  assistant.git
   cd rag  assistant
   ```

2.   Install Dependencies  :
   ```bash
   npm run setup
   ```

3.   Set Environment Variables  :
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```

4.   Generate Embeddings  :
   Process the knowledge base and generate embeddings:
   ```bash
   npm run ingest
   ```

5.   Start the Backend Server  :
   ```bash
   npm start
   ```

6.   Run the Frontend  :
   In a separate terminal:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

7.   Access the Application  :
   Open your browser and navigate to `http://localhost:5173`.

      

 Embedding Strategy

 Document Chunking
     Chunk Size  : 300 words per chunk.
     Overlap  : 50 words to preserve context between chunks.
     Benefits  :
     Ensures manageable embedding sizes.
     Prevents context loss during retrieval.

 Embedding Generation
   Uses Gemini's `embedContent` API to generate high  dimensional vectors.
   Each chunk is converted into an embedding and stored alongside its metadata.

      

 Similarity Search

 Algorithm
     Cosine Similarity  : Measures the cosine of the angle between two vectors.
     Threshold  : Only chunks with a similarity score above 0.3 are considered relevant.
     Top  K Retrieval  : Retrieves the top 3 most relevant chunks.

 Implementation
   Implemented in `backend/utils/vector_math.js`.
   Efficiently filters and sorts chunks based on similarity scores.

      

 Prompt Design

 Template
```plaintext
You are a helpful support assistant. Answer the user's question using ONLY the context provided below. 
If the answer cannot be found in the provided context, politely say that you don't have enough information to answer the question.

CONTEXT:
1. {retrievedChunks[0].content}
2. {retrievedChunks[1].content}

USER QUESTION: {userMessage}

ANSWER (be concise and helpful):
```

 Key Principles
     Grounding  : Responses are strictly based on retrieved context.
     Conciseness  : Prompts encourage brief, focused answers.
     Safety  : Prevents hallucinations by limiting the LLM's scope.

      

 Future Enhancements

1.   Database Integration  :
      Replace `vector_store.json` with a scalable database like PostgreSQL or MongoDB.

2.   Advanced Search  :
      Implement hybrid search combining keyword matching and embeddings.

3.   User Authentication  :
      Add user login and personalized sessions.

4.   Analytics Dashboard  :
      Track usage metrics and popular queries.

5.   Multi  Language Support  :
      Extend the system to handle multiple languages.

6.   Deployment  :
      Containerize the application using Docker.
      Deploy to cloud platforms like AWS, GCP, or Azure.

      


