import { useEffect, useState } from "react";
import axios from "axios";

/* Remove filler words */
const STOP_WORDS = [
  "i","me","my","you","your","we","they","is","are","was","were","to","the",
  "a","an","and","or","but","if","then","this","that","these","those",
  "what","how","why","can","could","should","would","do","did","does",
  "tell","explain","please","help","about"
];

/* Generate ChatGPT-style clean title */
function makeTitle(text) {
  if (!text) return "New Chat";

  // clean text
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(" ")
    .filter(w => w.length > 2 && !STOP_WORDS.includes(w));

  if (words.length === 0) {
    return text.length > 25 ? text.slice(0, 25) + "…" : text;
  }

  // take first 3–4 meaningful words
  const titleWords = words.slice(0, 4);

  // capitalize
  return titleWords
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function History({ onSelect, onNew }) {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    axios
      .get("/api/user/sessions/vivek123")
      .then(res => setSessions(res.data));
  }, []);

  return (
    <div
      style={{
        width: 200,
        background: "#020617",
        borderRight: "1px solid #1e293b",
        padding: 12,
        overflowY: "auto"
      }}
    >
      <button
        onClick={onNew}
        style={{
          width: "100%",
          padding: 10,
          marginBottom: 12,
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: 8,
          fontWeight: 600
        }}
      >
        + New Chat
      </button>

      {sessions.map(s => (
        <div
          key={s._id}
          onClick={() => onSelect(s._id)}
          style={{
            padding: "10px 12px",
            marginBottom: 10,
            background: "#020617",
            border: "1px solid #1e293b",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 14,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
        >
          {makeTitle(s.last)}
        </div>
      ))}
    </div>
  );
}
