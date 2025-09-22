import { useState } from "react";
import ResultBox from "./components/ResultBox";
import "./index.css";

function App() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDecode = async () => {
    if (!code && !error) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://localhost:5000/api/bug", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, error }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({
        explanation: "Backend not reachable.",
        fix: "Check server.",
        correctedCode: "",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Bug Decoder Pro</h1>

      <textarea
        rows="6"
        placeholder="Paste your code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <textarea
        rows="3"
        placeholder="Paste your error message here..."
        value={error}
        onChange={(e) => setError(e.target.value)}
      />

      <button onClick={handleDecode} disabled={loading}>
        {loading ? "Analyzing..." : "Decode Bug"}
      </button>

      {result && (
        <>
          <ResultBox title="🔍 Bug Analysis" content={result.explanation} />
          <ResultBox title="💡 Suggested Fix" content={result.fix} />
          <ResultBox title="✅ Corrected Code" content={result.correctedCode} />
        </>
      )}
    </div>
  );
}

export default App;
