import React, { useState, useEffect, useRef } from "react";

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("https://chatbot-backend-production-2c6b.up.railway.app/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userText: input }),
      });

      const data = await res.json();
      const botMsg = {
        sender: "bot",
        text: data.reply || "An error occurred.",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Network error. Try again." },
      ]);
    }

    setInput("");
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div style={styles.wrapper}>
      {/* HEADER */}
      <div style={styles.header}>AYSCRIPT Football AI</div>

      {/* CHAT AREA */}
      <div style={styles.chatContainer}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.messageBlock,
              backgroundColor: msg.sender === "bot" ? "#2a2b32" : "#3a3b41",
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              borderLeft: msg.sender === "bot" ? "4px solid #10a37f" : "none",
            }}
          >
            {msg.text}
          </div>
        ))}

        {/* TYPING DOT ANIMATION */}
        {loading && (
          <div style={{ ...styles.messageBlock, ...styles.typingBlock }}>
            <div style={styles.typingDots}>
              <span style={{ animationDelay: "0s" }}></span>
              <span style={{ animationDelay: "0.2s" }}></span>
              <span style={{ animationDelay: "0.4s" }}></span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* INPUT BAR */}
      <div style={styles.inputBar}>
        <input
          style={styles.input}
          placeholder="Ask something about football…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
        />
        <button style={styles.sendBtn} onClick={sendMessage}>
          ➤
        </button>
      </div>

      {/* TYPING DOTS STYLES */}
      <style>{`
        @keyframes blink {
          0% { opacity: 0.2; }
          20% { opacity: 1; }
          100% { opacity: 0.2; }
        }
        .typing-dot {
          width: 8px;
          height: 8px;
          background: #ccc;
          border-radius: 50%;
          display: inline-block;
          margin: 0 2px;
          animation: blink 1.4s infinite both;
        }
      `}</style>
    </div>
  );
};

export default ChatBot;

// ---- Styles ----
const styles = {
  wrapper: {
    backgroundColor: "#1e1f24",
    height: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Inter, sans-serif",
  },
  header: {
    backgroundColor: "#2a2b32",
    padding: "18px",
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "600",
    color: "#fff",
    borderBottom: "1px solid #3d3f45",
  },
  chatContainer: {
    flex: 1,
    overflowY: "auto",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  messageBlock: {
    maxWidth: "75%",
    padding: "14px 18px",
    borderRadius: "10px",
    fontSize: "15px",
    lineHeight: "1.5",
    color: "#e9e9e9",
    whiteSpace: "pre-wrap",
  },
  typingBlock: {
    width: "70px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "12px",
    opacity: 0.7,
  },
  typingDots: { display: "flex" },
  inputBar: {
    display: "flex",
    padding: "12px",
    backgroundColor: "#2a2b32",
    borderTop: "1px solid #3d3f45",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "14px",
    borderRadius: "8px",
    outline: "none",
    border: "1px solid #4a4b52",
    backgroundColor: "#3a3b41",
    color: "#fff",
    fontSize: "15px",
  },
  sendBtn: {
    padding: "0 18px",
    borderRadius: "8px",
    backgroundColor: "#10a37f",
    border: "none",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
  },
};
