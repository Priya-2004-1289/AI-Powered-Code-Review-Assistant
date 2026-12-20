# AI-Powered Code Review Assistant

A web-based Python code review application built using React.js and FastAPI. It analyzes submitted Python code and identifies syntax errors and basic code-quality issues.

## Project Overview

The AI-Powered Code Review Assistant helps developers identify common Python coding issues through an easy-to-use web interface.

Users can submit Python code and receive instant feedback about syntax validity and code quality.

**Current implementation:** Python static analysis using the built-in `ast` module. GenAI-powered review suggestions are planned as a future enhancement.

## Features

- Submit Python code through a React interface.
- Check Python syntax validity.
- Identify functions missing docstrings.
- Detect print() statements and suggest using logging.
- Identify lines exceeding 79 characters.
- Display code review results instantly.
- Show syntax error messages and line numbers.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Python
- FastAPI
- Uvicorn
- Pydantic
- Python AST module

## Project Structure

```text
AI-Code-Review-Assistant/
│
├── Backend/
│   ├── main.py
│   └── requirements.txt
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## Installation and Execution

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AI-Code-Review-Assistant
```

### 2. Set up the backend

```bash
cd Backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Backend URL: http://127.0.0.1:8000

### 3. Set up the frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## How to Use

1. Open the frontend in your browser.
2. Enter or paste Python code in the editor.
3. Click the Review Code button.
4. View syntax status and detected quality issues.

## Future Enhancements

- Integrate a Generative AI model for intelligent code suggestions.
- Support additional programming languages.
- Provide code optimization recommendations.
- Improve the user interface and review reports.

## Author

Developed as a portfolio project to practice Python, React.js, API integration, and backend development.