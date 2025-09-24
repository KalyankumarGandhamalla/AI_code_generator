import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [message, setMessage] = useState(""); // full explanatory text
  const [code, setCode] = useState(""); // full code
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true); // 🌙 dark by default

  // For typing effect
  const [displayedMessage, setDisplayedMessage] = useState("");
  const [displayedCode, setDisplayedCode] = useState("");
  const [codeFinished, setCodeFinished] = useState(false);

  // Refs for intervals + abort controller
  const msgIntervalRef = useRef(null);
  const codeIntervalRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Function to extract code from text
  const extractCode = (text) => {
    const match = text.match(/```[a-z]*\n([\s\S]*?)```/);
    return match ? match[1].trim() : "";
  };

  const extractMessage = (text) => {
    const match = text.match(/```[a-z]*\n([\s\S]*?)```/);
    if (match) {
      return text.replace(match[0], "").trim(); // ✅ remove only first code block
    }
    return text.trim();
  };

  const handleGenerate = async () => {
    setLoading(true);
    setDisplayedMessage("");
    setDisplayedCode("");
    setCodeFinished(false);

    // Cancel any previous fetch
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    try {
      const res = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
        signal: abortControllerRef.current.signal,
      });

      const data = await res.json();

      const explanation = extractMessage(data.code);
      const codePart = extractCode(data.code);

      setMessage(explanation);
      setCode(codePart);
    } catch (err) {
      if (err.name === "AbortError") {
        console.log("Fetch aborted ✅");
      } else {
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    clearInterval(msgIntervalRef.current);
    clearInterval(codeIntervalRef.current);

    setCodeFinished(true);
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    alert("✅ Code copied to clipboard!");
  };

  // Typing effect for explanation → then code
  useEffect(() => {
    if (!message) return;

    const typingSpeed = 15;
    setDisplayedMessage("");
    setDisplayedCode("");
    setCodeFinished(false);

    let i = 0;
    msgIntervalRef.current = setInterval(() => {
      if (i < message.length) {
        setDisplayedMessage(message.slice(0, i + 1));
        i++;
      } else {
        clearInterval(msgIntervalRef.current);
        setDisplayedMessage(message);

        if (code) {
          let j = 0;
          codeIntervalRef.current = setInterval(() => {
            if (j < code.length) {
              setDisplayedCode(code.slice(0, j + 1));
              j++;
            } else {
              clearInterval(codeIntervalRef.current);
              setDisplayedCode(code);
              setCodeFinished(true);
            }
          }, typingSpeed);
        } else {
          setCodeFinished(true);
        }
      }
    }, typingSpeed);

    return () => {
      clearInterval(msgIntervalRef.current);
      clearInterval(codeIntervalRef.current);
    };
  }, [message, code]);

  return (
    <div className={darkMode ? "container dark" : "container light"}>
      {/* Top-left label with rocket emoji */}
      <div
        style={{
          position: "absolute",
          top: "10px",
          left: "15px",
          fontSize: "15px",
          opacity: 0.85,
          color: darkMode ? "#f0f0f0" : "#222",
        }}
      >
        🚀 Built using <strong>React + Node.js</strong>
      </div>

      {/* Toggle Switch */}
      <div className="theme-toggle">
        <label className="switch">
          <input
            type="checkbox"
            checked={!darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          <span className="slider"></span>
        </label>
        <span className="mode-label">{darkMode ? "🌙 Dark" : "☀️ Light"}</span>
      </div>

      <h1>⚡ AI Code Generator</h1>

      <textarea
        placeholder="Enter your prompt..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Code"}
      </button>

      {(displayedMessage || displayedCode) && (
        <div className="output-container">
          {displayedMessage && (
            <div className="explanation">{displayedMessage}</div>
          )}

          {displayedCode && (
            <pre className="output">
              <code>{displayedCode}</code>
            </pre>
          )}

          <div className="output-actions">
            {!codeFinished ? (
              <button onClick={handleSkip}>⏹ Stop</button>
            ) : (
              <button onClick={handleCopy}>📋 Copy Code</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
