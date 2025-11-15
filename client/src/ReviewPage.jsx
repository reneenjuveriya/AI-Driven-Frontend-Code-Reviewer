import { useState } from "react";
import axios from "axios";
import Editor from "@monaco-editor/react";

export default function ReviewPage() {
  const [code, setCode] = useState("// paste your React code here");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const reviewCode = async () => {
    setLoading(true);
    const res = await axios.post("http://localhost:8000/review", { code });
    setResult(res.data);
    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>AI Frontend Code Reviewer (Free, Local)</h2>

      <Editor
        height="300px"
        theme="vs-dark"
        defaultLanguage="javascript"
        value={code}
        onChange={setCode}
      />

      <button onClick={reviewCode}>Review Code</button>

      {loading && <p>Reviewing…</p>}

      {result && (
        <pre style={{ background: "#222", padding: 20, color: "#fff" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
