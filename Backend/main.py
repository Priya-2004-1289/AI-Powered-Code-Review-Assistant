import ast
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Allow React frontend to connect to FastAPI backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CodeInput(BaseModel):
    code: str


@app.get("/")
def home():
    return {
        "message": "Welcome to AI-Powered Code Review Assistant!",
        "status": "Backend is running successfully"
    }


@app.post("/review")
def review_code(data: CodeInput):
    try:
        tree = ast.parse(data.code)
        issues = []

        # Check missing function docstrings
        for node in ast.walk(tree):
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                if ast.get_docstring(node) is None:
                    issues.append(
                        f"Function '{node.name}' is missing a docstring"
                    )

        # Check print statements
        for node in ast.walk(tree):
            if (
                isinstance(node, ast.Call)
                and isinstance(node.func, ast.Name)
                and node.func.id == "print"
            ):
                issues.append(
                    f"Line {node.lineno}: Consider using logging instead of print()"
                )

        # Check long lines
        for line_number, line in enumerate(
            data.code.splitlines(), start=1
        ):
            if len(line) > 79:
                issues.append(
                    f"Line {line_number} exceeds 79 characters"
                )

        return {
            "submitted_code": data.code,
            "syntax_status": "Valid",
            "quality_issues": issues,
            "total_issues": len(issues),
            "message": "Code analysis completed successfully!"
        }

    except SyntaxError as error:
        return {
            "submitted_code": data.code,
            "syntax_status": "Invalid",
            "error": error.msg,
            "line": error.lineno
        }



