import React, { useState } from "react";
import { MessageSquare, Send, X, Sparkles } from "lucide-react";

export default function CopilotDrawer({ open, setOpen, messages, onSend, loading }) {
  const [input, setInput] = useState("");

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-3.5 rounded-full shadow-xl hover:scale-105 transition font-semibold text-sm no-print"
      >
        <MessageSquare className="w-4 h-4" /> AI Travel Copilot
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden no-print">
      <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="font-bold text-sm">VoyageAI Copilot</span>
        </div>
        <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-3 h-80 overflow-y-auto bg-slate-50">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                m.role === "user" ? "bg-indigo-600 text-white" : "bg-white border border-slate-200 text-slate-800"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && <div className="text-xs text-slate-400 italic">Thinking...</div>}
      </div>

      <div className="px-3 pt-2 flex flex-wrap gap-1.5 bg-white border-t border-slate-100">
        {["Rainy day backup", "Best food spots", "Save 15% budget"].map((q) => (
          <button
            key={q}
            onClick={() => onSend(q)}
            className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 hover:bg-indigo-50 text-slate-700"
          >
            {q}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          onSend(input.trim());
          setInput("");
        }}
        className="p-3 bg-white flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about routes, food, hidden gems..."
          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none"
        />
        <button type="submit" disabled={loading} className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
