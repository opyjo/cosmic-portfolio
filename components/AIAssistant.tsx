"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquareText, Send, X, Loader2, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useOpenAI } from "@/hooks/useOpenAI";
import TypingIndicator from "@/components/TypingIndicator";
import Feedback from "@/components/Feedback";
import ReactMarkdown from "react-markdown";

interface Message {
  sender: "user" | "ai";
  text: string;
  pending?: boolean;
}

const WELCOME_MESSAGE =
  "Hi! I'm Johnson Ojo's portfolio assistant. Ask me about his 12+ EdTech websites, frontend engineering experience at Bell, CRA, or Genpact, or how to get in touch.";

const SUGGESTED_QUESTIONS = [
  "Which EdTech websites has Johnson built?",
  "Tell me about Adaptive Engine & Brain Bounce.",
  "What is his experience at Bell and CRA?",
  "How can I contact Johnson?",
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { generateResponse, isLoading } = useOpenAI();

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ sender: "ai", text: WELCOME_MESSAGE }]);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const toggleChat = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => inputRef.current?.focus(), 120);
      }
      return next;
    });
  };

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = (messageText ?? inputValue).trim();
    if (!textToSend || isLoading) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: textToSend },
      { sender: "ai", text: "Thinking…", pending: true },
    ]);
    setInputValue("");

    try {
      const response = await generateResponse(textToSend);
      setMessages((prev) => [
        ...prev.filter((m) => !m.pending),
        { sender: "ai", text: response },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev.filter((m) => !m.pending),
        {
          sender: "ai",
          text: "Sorry, I hit a snag replying right now. You can reach Johnson directly at johnsonoojo@gmail.com.",
        },
      ]);
    }
  };

  const clearChat = () => {
    setMessages([{ sender: "ai", text: WELCOME_MESSAGE }]);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            id="ai-assistant-toggle"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            onClick={toggleChat}
            aria-label="Open portfolio assistant"
            className="fixed bottom-5 right-5 z-40 inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card/95 px-3.5 text-xs font-medium text-foreground shadow-[0_8px_24px_-10px_rgba(20,20,19,0.28)] backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:bottom-6 md:right-6"
          >
            <MessageSquareText className="h-3.5 w-3.5 text-primary" />
            <span className="hidden sm:inline">Ask about my work</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            role="dialog"
            aria-label="Portfolio assistant chat"
            className="fixed bottom-4 right-4 z-50 flex h-[34rem] max-h-[85vh] w-[24rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-[0_24px_64px_-20px_rgba(20,20,19,0.35)] md:bottom-6 md:right-6"
          >
            <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MessageSquareText className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-tight text-foreground">
                    Portfolio Assistant
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    EdTech &amp; experience guide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearChat}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={toggleChat}
                  aria-label="Close assistant"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg, index) => (
                <div
                  key={`${msg.sender}-${index}`}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : "rounded-bl-sm border border-border bg-card text-foreground"
                    }`}
                  >
                    {msg.pending ? (
                      <TypingIndicator />
                    ) : (
                      <div className="prose prose-sm max-w-none dark:prose-invert prose-p:my-1 prose-ul:my-1 prose-li:my-0.5 prose-a:text-primary">
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                      </div>
                    )}
                  </div>
                  {msg.sender === "ai" && !msg.pending && index > 0 && (
                    <Feedback />
                  )}
                </div>
              ))}

              {messages.length === 1 && messages[0].sender === "ai" && (
                <div className="pt-2">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    Suggested questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => handleSendMessage(question)}
                        className="rounded-full border border-border bg-card px-3 py-1.5 text-left text-xs text-foreground/85 transition-colors hover:border-primary/40 hover:bg-muted"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2 border-t border-border bg-card px-3 py-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about EdTech projects or skills…"
                disabled={isLoading}
                className="h-9 flex-1 rounded-full border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-45"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
