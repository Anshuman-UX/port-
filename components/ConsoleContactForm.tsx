"use client";

import React, { useState, useEffect } from "react";

export default function ConsoleContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const [loadingDots, setLoadingDots] = useState(".");
  const [typedHeading, setTypedHeading] = useState("");
  const [typedMessage, setTypedMessage] = useState("");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === "sending") {
      setLoadingDots(".");
      interval = setInterval(() => {
        setLoadingDots((prev) => (prev.length >= 3 ? "." : prev + "."));
      }, 400);
    }
    return () => clearInterval(interval);
  }, [status]);

  useEffect(() => {
    let hInterval: NodeJS.Timeout;
    let mInterval: NodeJS.Timeout;

    if (status === "success") {
      setTypedHeading("");
      setTypedMessage("");
      
      const headingTarget = "Message sent";
      const messageTarget = "Your message has been successfully transmitted.";
      
      let hIndex = 0;
      let mIndex = 0;
      
      hInterval = setInterval(() => {
        if (hIndex < headingTarget.length) {
          setTypedHeading(headingTarget.slice(0, hIndex + 1));
          hIndex++;
        } else {
          clearInterval(hInterval);
          mInterval = setInterval(() => {
            if (mIndex < messageTarget.length) {
              setTypedMessage(messageTarget.slice(0, mIndex + 1));
              mIndex++;
            } else {
              clearInterval(mInterval);
            }
          }, 30);
        }
      }, 80);
    }
    return () => {
      clearInterval(hInterval);
      clearInterval(mInterval);
    };
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setStatus("idle");
  };

  return (
    <div className="border border-[var(--navbar-border)] p-6 md:p-8 bg-transparent w-full max-w-[620px] font-mono text-xs relative">
      <style>{`
        @keyframes borderPulse {
          0%, 100% { border-color: rgba(34, 197, 94, 0.3); box-shadow: 0 0 0 rgba(34, 197, 94, 0); }
          50% { border-color: rgba(34, 197, 94, 0.8); box-shadow: 0 0 8px rgba(34, 197, 94, 0.4); }
        }
        .animate-border-pulse {
          animation: borderPulse 2s infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
        @keyframes scanLine {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan-line {
          animation: scanLine 2s linear infinite;
        }
      `}</style>

      <span className="text-accent mb-4 block">{"// terminal.transmit_message.sh"}</span>

      {status === "idle" && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-dark font-semibold">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-transparent border border-[var(--navbar-border)] text-dark px-3 py-2 outline-none focus:border-accent w-full text-xs font-mono"
              placeholder="e.g. John Doe"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-dark font-semibold">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-transparent border border-[var(--navbar-border)] text-dark px-3 py-2 outline-none focus:border-accent w-full text-xs font-mono"
              placeholder="john@example.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-dark font-semibold">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
              className="bg-transparent border border-[var(--navbar-border)] text-dark px-3 py-2 outline-none focus:border-accent w-full text-xs font-mono resize-none"
              placeholder="Building something with AI or need a hand? Let's talk."
            />
          </div>

          <button
            type="submit"
            className="border border-accent text-accent px-6 py-2.5 font-bold hover:bg-accent hover:text-white transition-colors duration-200 uppercase w-fit cursor-none mt-2 self-start"
          >
            Execute Transmission [Send]
          </button>
        </form>
      )}

      {status === "sending" && (
        <div className="relative overflow-hidden w-full">
          <div className="absolute left-0 right-0 h-[2px] bg-accent/70 shadow-[0_0_8px_var(--accent)] animate-scan-line z-10 pointer-events-none"></div>
          <form onSubmit={e => e.preventDefault()} className="flex flex-col gap-4 opacity-50 relative pointer-events-none">
            <div className="flex flex-col gap-1.5">
              <label className="text-dark font-semibold">Name</label>
              <input
                type="text"
                value={name}
                disabled
                className="bg-transparent border border-[var(--navbar-border)] text-dark px-3 py-2 outline-none w-full text-xs font-mono"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-dark font-semibold">Email</label>
              <input
                type="email"
                value={email}
                disabled
                className="bg-transparent border border-[var(--navbar-border)] text-dark px-3 py-2 outline-none w-full text-xs font-mono"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-dark font-semibold">Message</label>
              <textarea
                value={message}
                disabled
                rows={4}
                className="bg-transparent border border-[var(--navbar-border)] text-dark px-3 py-2 outline-none w-full text-xs font-mono resize-none"
              />
            </div>

            <button
              disabled
              type="button"
              className="border border-accent text-accent px-6 py-2.5 font-bold uppercase w-fit mt-2 self-start flex items-center gap-2 cursor-not-allowed"
            >
              Transmitting{loadingDots}
            </button>
          </form>
        </div>
      )}

      {status === "success" && (
        <div className="flex flex-col gap-4 text-center py-8">
          <div className="text-green-500 font-extrabold text-lg select-none drop-shadow-[0_0_12px_rgba(34,197,94,0.6)] flex items-center justify-center h-7">
            {typedHeading}
            {typedHeading.length === "Message sent".length && typedMessage.length !== "Your message has been successfully transmitted.".length && (
              <span className="inline-block w-2.5 h-4 bg-green-500 ml-1 animate-blink"></span>
            )}
          </div>
          <p className="font-sans text-sm text-dark/80 leading-relaxed max-w-[420px] mx-auto min-h-[40px] flex items-center justify-center">
            {typedMessage}
            {typedMessage.length === "Your message has been successfully transmitted.".length && (
              <span className="inline-block w-2 h-3.5 bg-dark/60 ml-1 animate-blink"></span>
            )}
          </p>
          <button
            onClick={handleReset}
            className="border text-dark/70 hover:text-dark px-4 py-2 font-bold transition-colors w-fit mx-auto cursor-none mt-2 animate-border-pulse hover:animate-none hover:border-green-500 hover:text-green-600"
          >
            Clear Shell & Reset Form
          </button>
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-col gap-4 text-center py-8">
          <div className="text-red-500 font-extrabold text-lg select-none">
            Failed to send
          </div>
          <p className="font-sans text-sm text-dark/80 leading-relaxed max-w-[420px] mx-auto">
            An error occurred while transmitting your message. Please try again.
          </p>
          <button
            onClick={handleReset}
            className="border border-[var(--navbar-border)] text-dark/70 hover:text-dark px-4 py-2 font-bold transition-colors w-fit mx-auto cursor-none mt-2"
          >
            Reset Form
          </button>
        </div>
      )}
    </div>
  );
}
