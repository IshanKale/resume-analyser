# Resume Analyser

A full-stack application that analyzes a candidate’s resume (PDF) against a job description and returns an AI-generated JSON report (ATS score, strengths, missing skills, etc.).

## Project Structure

- `frontend/` - React + Vite UI (Tailwind CSS)
- `backend/` - Express API that extracts text from PDF and calls an LLM (Groq)

## Features

- Upload resume PDF (max 5MB)
- Optional job description input
- AI analysis returning structured JSON:
  - Overall summary
  - Seniority level
  - Key skills / missing skills
  - Strengths / weaknesses
  - ATS score
  - Suggestions

## Setup

### 1) Backend

1. Go to `backend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create environment variables (example):
   - `GROQ_API_KEY` (required)

4. Start the server:
   ```bash
   npm run dev
   ```

Backend runs on:

- `http://localhost:3000`

### 2) Frontend

1. Go to `frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React app:
   ```bash
   npm run dev
   ```

Frontend runs on (typically):

- `http://localhost:5173`

## Usage

1. Open the frontend URL.
2. Upload a resume PDF.
3. (Optional) Paste a job description.
4. Click **Analyze Resume**.
5. View the AI-generated results.

## API Reference

### `POST /api/analyze-resume`

Uploads a PDF and returns analysis JSON.

Request:

- `multipart/form-data`
  - `resume` (required): PDF file
  - `jobDescription` (optional): text

Response:

- JSON object wrapped as:
  ```json
  {
    "data": {
      /* analysis JSON */
    }
  }
  ```

## Notes

- The backend extracts text from PDFs using `pdfreader`.
- The LLM is called with response format `json_object`, and the backend parses it with `JSON.parse`.

## License

Add your license information here (MIT, Apache-2.0, etc.).
