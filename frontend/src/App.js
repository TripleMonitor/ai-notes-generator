import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle file selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setSummary(""); // Clear previous summary
  };

  // Upload audio and get summary
  const handleSubmit = async () => {
    if (!file) {
      alert("Please select an audio file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:8000/transcribe", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setSummary(data.summary); // Only show summary
    } catch (error) {
      console.error(error);
      alert("Error generating summary!");
    }
    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>AI Notes Generator</h1>

      <input type="file" accept="audio/*" onChange={handleFileChange} />
      <button
        onClick={handleSubmit}
        style={{ marginLeft: "10px", padding: "10px" }}
      >
        {loading ? "Generating..." : "Generate Summary"}
      </button>

      {summary && (
        <div
          style={{
            marginTop: "30px",
            width: "60%",
            marginLeft: "auto",
            marginRight: "auto",
            textAlign: "left",
          }}
        >
          <h2>Summary:</h2>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default App;
