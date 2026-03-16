import { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function Chat({ session, onNewSession, onScan }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [locked, setLocked] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const bottomRef = useRef(null);

  // TEMP USER (same as before)
  const userId = "vivek123";

  // 👉 Welcome screen condition (CRITICAL FIX)
  const isWelcome = !session && messages.length === 0;

  /* =========================
     LOAD HISTORY
  ========================= */
  useEffect(() => {
    if (!session) {
      setMessages([]);
      setLocked(false);
      setSuggestions([]);
      return;
    }

    axios
      .get(`/api/chat/session/${session}`)
      .then(res => {
        const rebuilt = [];
        let first = true;

        res.data.forEach(c => {
          rebuilt.push({
            role: "user",
            text: c.message
          });

          rebuilt.push({
            role: "ai",
            text: c.aiResult?.ai || "",
            impact: first ? c.aiResult?.impact : null,
            action: first ? c.aiResult?.action : null
          });

          if (first && c.aiResult?.suggestions) {
            setSuggestions(c.aiResult.suggestions);
          }

          first = false;
        });

        setMessages(rebuilt);
        setLocked(res.data.length > 0);
      });
  }, [session]);

  /* =========================
     AUTOSCROLL
  ========================= */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, suggestions]);

  /* =========================
     SEND MESSAGE
  ========================= */
  const send = async (textOverride) => {
    const text = textOverride ?? input;
    if (!text.trim()) return;

    let s = session;

    if (!s) {
      s = crypto.randomUUID();
      onNewSession?.(s);
      setMessages([]);
      setLocked(false);
      setSuggestions([]);
    }

    setMessages(m => [...m, { role: "user", text }]);
    setInput("");

    try {
      const res = await axios.post("/api/chat", {
        userId,
        sessionId: s,
        message: text
      });

      const ai = res.data;

      setMessages(m => [
        ...m,
        {
          role: "ai",
          text: ai.ai,
          impact: !locked ? ai.impact : null,
          action: !locked ? ai.action : null
        }
      ]);

      if (!locked) {
        setSuggestions(ai.suggestions || []);
        onScan?.(ai); // update RiskPanel with live AI risk
        setLocked(true);
      }
    } catch {
      setMessages(m => [
        ...m,
        { role: "ai", text: "⚠️ Server not reachable" }
      ]);
    }
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      
      {/* =======================
         WELCOME SCREEN
      ======================= */}
      {isWelcome && (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            textAlign: "center",
            padding: 20
          }}
        >
          <h1 style={{ fontSize: 32 }}>What can I help with?</h1>
          <p style={{ color: "#9ca3af" }}>
            Ask GuardLY about suspicious messages, links, scams, or online risks.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {[
              "Someone sent me a fake UPI link",
              "I got a suspicious WhatsApp message",
              "Is this email a phishing attempt?",
              "How can I stay safe from online scams?"
            ].map((q, i) => (
              <button
                key={i}
                onClick={() => send(q)}
                style={{
                  background: "#020617",
                  border: "1px solid #1e293b",
                  color: "white",
                  padding: "10px 16px",
                  borderRadius: 20,
                  cursor: "pointer"
                }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* =======================
         CHAT AREA
      ======================= */}
      {!isWelcome && (
        <div
          style={{
            flex: 1,
            padding: 20,
            overflowY: "auto",
            scrollbarWidth: "thin"
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                marginBottom: 16
              }}
            >
              <div style={{ maxWidth: "70%" }}>
                <div
                  style={{
                    background: m.role === "user" ? "#2563eb" : "#020617",
                    border: "1px solid #1e293b",
                    color: "white",
                    padding: 14,
                    borderRadius: 14
                  }}
                >
                  <b>{m.role === "user" ? "You" : "GuardLY"}</b>
                  <div>{m.text}</div>
                </div>

                {m.role === "ai" && m.impact && (
                  <div
                    style={{
                      marginTop: 8,
                      background: "#020617",
                      border: "1px solid #1e293b",
                      padding: 12,
                      borderRadius: 10,
                      fontSize: 14
                    }}
                  >
                    <div>
                      <span style={{ color: "#ef4444", fontWeight: 600 }}>
                        Impact:
                      </span>{" "}
                      {m.impact}
                    </div>
                    <div style={{ marginTop: 6 }}>
                      <span style={{ color: "#22c55e", fontWeight: 600 }}>
                        Action:
                      </span>{" "}
                      {m.action}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Suggested questions */}
          {locked && suggestions.length > 0 && (
            <div style={{ marginTop: 12 }}>
              <div style={{ color: "#9ca3af", marginBottom: 6 }}>
                Suggested follow-ups
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {suggestions.slice(0, 4).map((q, i) => (
                  <button
                    key={i}
                    onClick={() => send(q)}
                    style={{
                      background: "#020617",
                      border: "1px solid #1e293b",
                      color: "white",
                      padding: "8px 14px",
                      borderRadius: 20,
                      cursor: "pointer"
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      )}

      {/* =======================
         INPUT BAR
      ======================= */}
      <div
        style={{
          display: "flex",
          padding: 14,
          borderTop: "1px solid #1e293b",
          gap: 10
        }}
      >
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask GuardLY..."
          style={{
            flex: 1,
            background: "#020617",
            border: "1px solid #1e293b",
            padding: 12,
            borderRadius: 20,
            color: "white"
          }}
          onKeyDown={e => e.key === "Enter" && send()}
        />

        <button
          onClick={() => send()}
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: "#2563eb",
            color: "white",
            border: "none"
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
}
