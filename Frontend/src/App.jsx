import { useState } from "react";
import "./App.css";

function App() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const reviewCode = async () => {
    if (!code.trim()) {
      setError("Please enter Python code to review.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        throw new Error("Unable to connect to the backend.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Backend connection failed. Please check whether the FastAPI server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>AI-Powered Code Review Assistant</h1>
        <p>Analyze your Python code and identify quality issues.</p>
      </header>

      <main className="container">
        <h2>Code Editor</h2>
        <p>Paste your Python code below:</p>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter your Python code here..."
          rows="12"
        />

        <button onClick={reviewCode} disabled={loading}>
          {loading ? "Reviewing..." : "Review Code"}
        </button>

        {error && <p className="error">{error}</p>}

        {result && (
          <section className="results">
            <h2>Review Results</h2>

            <p>
              <strong>Syntax Status:</strong>{" "}
              {result.syntax_status}
            </p>

            {result.syntax_status === "Invalid" ? (
              <p className="error">
                {result.error} (Line {result.line})
              </p>
            ) : (
              <>
                <p>
                  <strong>Total Issues:</strong>{" "}
                  {result.total_issues}
                </p>

                {result.quality_issues.length > 0 ? (
                  <ul>
                    {result.quality_issues.map((issue, index) => (
                      <li key={index}>{issue}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No quality issues found!</p>
                )}
              </>
            )}
          </section>
        )}
      </main>

      <footer>
        <p>AI-Powered Code Review Assistant | Python & React</p>
      </footer>
    </div>
  );
}

export default App;
