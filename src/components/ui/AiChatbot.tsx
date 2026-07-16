"use client";

import React, { useState, useEffect, useRef } from "react";

interface Message {
  sender: "user" | "bot";
  text: string;
}

export default function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hello! I am the LE2 Memorials Assistant. How can I help you choose or customize your tombstone today?",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const presetQuestions = [
    { q: "What is lay-by?", a: "We offer an interest-free lay-by plan. Pay a 30% deposit, then take 3 to 9 months to settle the balance before manufacturing starts." },
    { q: "Do you install?", a: "Yes, standard delivery and professional cemetery installation are included in all listed monument prices across our service provinces." },
    { q: "Premium vs Budget?", a: "Budget range uses polished Rustenburg Grey granite (From R6,500). Premium range uses Zimbabwe Black and Capricorn Gold granite with advanced custom columns (From R24,500)." },
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const newMessages: Message[] = [...messages, { sender: "user", text }];
    setMessages(newMessages);
    setInputText("");

    // Simulate bot response after a brief delay
    setTimeout(() => {
      let reply = "Thank you for asking. I recommend checking our catalogue or booking a call back with a designer to get customized dimensions.";
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes("lay-by") || lowerText.includes("layby")) {
        reply = "Our lay-by option is interest-free! You pay a 30% deposit to lock in the price, then settle the remainder over 3-9 months. Sourcing and engraving start upon final payment.";
      } else if (lowerText.includes("install") || lowerText.includes("delivery")) {
        reply = "Standard delivery and professional setting/anchoring are completely included in our pricing for Gauteng, KZN, Limpopo, Mpumalanga, Free State, and North West.";
      } else if (lowerText.includes("price") || lowerText.includes("cost")) {
        reply = "Our Budget Range starts from R6,500 and our Premium Range ranges from R24,500 up to R32,000 depending on stone customisation and dimensions.";
      } else if (lowerText.includes("zimbabwe") || lowerText.includes("black")) {
        reply = "Zimbabwe Black is our highest-grade premium granite, featuring a mirror-like deep black finish that is incredibly durable and elegant.";
      }

      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    }, 800);
  };

  return (
    <div style={{ position: "fixed", bottom: "100px", right: "var(--space-6)", zIndex: "var(--z-whatsapp)" }}>
      {/* 1. Toggle Chat Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant"
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            backgroundColor: "var(--color-obsidian)",
            color: "var(--color-white)",
            border: "2px solid var(--color-gold)",
            boxShadow: "var(--shadow-lg)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all var(--duration-normal)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      )}

      {/* 2. Chat Drawer Window */}
      {isOpen && (
        <div
          style={{
            width: "360px",
            height: "460px",
            backgroundColor: "var(--color-white)",
            borderRadius: "var(--radius-lg)",
            boxShadow: "var(--shadow-xl)",
            border: "1px solid var(--color-sand)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            animation: "scaleIn var(--duration-normal) var(--ease-out) both",
          }}
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: "var(--color-obsidian)",
              color: "var(--color-white)",
              padding: "var(--space-4)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "2px solid var(--color-gold)",
            }}
          >
            <div>
              <h4 style={{ fontSize: "var(--text-sm)", color: "var(--color-white)", fontWeight: "bold" }}>LE2 AI Assistant</h4>
              <span style={{ fontSize: "10px", color: "var(--color-sand)" }}>Online | Answers instantly</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: "none", border: "none", color: "var(--color-white)", cursor: "pointer", fontSize: "18px" }}
            >
              ×
            </button>
          </div>

          {/* Messages Body */}
          <div
            style={{
              flexGrow: 1,
              padding: "var(--space-4)",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-3)",
              backgroundColor: "var(--color-ivory)",
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.sender === "user" ? "flex-end" : "flex-start",
                  backgroundColor: m.sender === "user" ? "var(--color-gold)" : "var(--color-white)",
                  color: m.sender === "user" ? "var(--color-white)" : "var(--color-charcoal)",
                  padding: "var(--space-2) var(--space-3)",
                  borderRadius: "var(--radius-md)",
                  fontSize: "var(--text-xs)",
                  maxWidth: "80%",
                  lineHeight: "1.4",
                  boxShadow: "var(--shadow-xs)",
                }}
              >
                {m.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Helper Questions */}
          <div
            style={{
              padding: "var(--space-2) var(--space-4)",
              display: "flex",
              gap: "var(--space-2)",
              overflowX: "auto",
              backgroundColor: "var(--color-white)",
              borderTop: "1px solid var(--color-ivory)",
            }}
          >
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q.q)}
                style={{
                  fontSize: "10px",
                  padding: "4px 8px",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid var(--color-sand)",
                  backgroundColor: "var(--color-ivory)",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {q.q}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div
            style={{
              padding: "var(--space-3)",
              display: "flex",
              gap: "var(--space-2)",
              backgroundColor: "var(--color-white)",
              borderTop: "1px solid var(--color-ivory)",
            }}
          >
            <input
              type="text"
              placeholder="Ask a question..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputText)}
              style={{
                flexGrow: 1,
                padding: "6px 12px",
                fontSize: "var(--text-xs)",
                border: "1px solid var(--color-sand)",
                borderRadius: "var(--radius-md)",
                outline: "none",
              }}
            />
            <button
              onClick={() => handleSendMessage(inputText)}
              className="btn btn-primary"
              style={{ padding: "6px 12px", fontSize: "10px" }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
