import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import type { ChatMessage } from '../types';
import { DemoBanner } from './ui';

interface AIChatProps {
  title: string;
  subtitle: string;
  initialMessages?: ChatMessage[];
  suggestions?: string[];
  respondTo: (input: string) => string;
}

function nowTime() {
  return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function AIChat({ title, subtitle, initialMessages = [], suggestions = [], respondTo }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setMessages((m) => [...m, { id: `m-${Date.now()}`, from: 'user', text: trimmed, time: nowTime() }]);
    setInput('');
    setTyping(true);
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: `m-${Date.now()}`, from: 'ai', text: respondTo(trimmed), time: nowTime() },
      ]);
      setTyping(false);
    }, 1400);
  };

  return (
    <div className="card flex flex-col h-[600px] max-h-[75vh]">
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
        <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center">
          <Bot className="h-5 w-5 text-primary-600" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-bold text-slate-900 truncate">{title}</p>
            <span className="demo-tag">Demo</span>
          </div>
          <p className="text-xs text-slate-500 truncate">{subtitle}</p>
        </div>
      </div>

      <div className="px-5 pt-3">
        <DemoBanner label="Responses are scripted for demonstration and are not medical advice or a diagnosis." />
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-400">
            <Sparkles className="h-8 w-8 mb-2" />
            <p className="text-sm">Start the conversation below</p>
          </div>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center ${
                m.from === 'ai' ? 'bg-primary-100 text-primary-700' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {m.from === 'ai' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
            </div>
            <div className={`max-w-[80%] ${m.from === 'user' ? 'items-end text-right' : ''}`}>
              <div
                className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.from === 'ai'
                    ? 'bg-slate-100 text-slate-800 rounded-tl-sm'
                    : 'bg-primary-600 text-white rounded-tr-sm'
                }`}
              >
                {m.text}
              </div>
              <p className="text-[10px] text-slate-400 mt-1 px-1">
                {m.from === 'ai' ? 'DEMO assistant · ' : ''}
                {m.time}
              </p>
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-3">
            <div className="h-8 w-8 shrink-0 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center">
              <Bot className="h-4 w-4" />
            </div>
            <div className="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1.5">
              <span className="typing-dot h-2 w-2 rounded-full bg-slate-400" />
              <span className="typing-dot h-2 w-2 rounded-full bg-slate-400" />
              <span className="typing-dot h-2 w-2 rounded-full bg-slate-400" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {suggestions.length > 0 && messages.length <= 1 && (
        <div className="px-5 pb-2 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="text-xs font-medium rounded-full border border-primary-200 text-primary-700 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="border-t border-slate-100 p-4 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="input flex-1"
        />
        <button type="submit" disabled={!input.trim() || typing} className="btn-primary px-4">
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

export function buildPatientResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('appointment') || lower.includes('book') || lower.includes('schedule')) {
    return '[DEMO] You can book from the "Appointments" page — pick a doctor, date, and time slot. Your next visit on file is Dec 22 with Dr. Amara Chen. In a real deployment I would check live availability; here everything is simulated.';
  }
  if (lower.includes('document') || lower.includes('upload') || lower.includes('report') || lower.includes('lab')) {
    return '[DEMO] Your most recent document is "Blood Panel — Nov 2026.pdf" (marked Processed). To add a new one, use Medical Records → Upload Document. I only simulate reviewing files in this prototype.';
  }
  if (lower.includes('pain') || lower.includes('hurt') || lower.includes('symptom')) {
    return '[DEMO] Thanks for describing that. Based on your submission history, I can suggest tracking severity for 48 hours and sharing the note with your doctor. This is a scripted demo reply — please consult a real clinician for anything urgent.';
  }
  if (lower.includes('medication') || lower.includes('medicine') || lower.includes('dose')) {
    return '[DEMO] Your profile lists Cetirizine 10 mg (once daily) and Ferrous sulfate 325 mg (every morning). For questions about dosing, contact your prescriber — I cannot adjust medications, and this demo output is not medical advice.';
  }
  return '[DEMO] I noted: "' + input + '". In this prototype my replies are scripted examples, so I cannot provide real medical guidance. For actual concerns, please contact your care team or emergency services.';
}

export function buildDoctorResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('summar') || lower.includes('patient')) {
    return '[DEMO] Consultation summary (simulated): Patient reports intermittent symptoms over recent submissions with moderate severity ratings. Suggested talking points — review triggers, medication adherence, and schedule follow-up. Generated for demonstration only.';
  }
  if (lower.includes('triage') || lower.includes('urgent') || lower.includes('priority')) {
    return '[DEMO] Simulated triage ranking: 1) James Carter — chest pressure, severity 4/5, flagged for prompt review. 2) Priya Raman — recurring migraine, severity 4/5. Always verify against your own clinical judgment; this ranking is fictional.';
  }
  if (lower.includes('document') || lower.includes('report')) {
    return '[DEMO] Simulated document digest: recent labs within reference ranges per the fictional dataset; one referral (Priya Raman) is flagged for review. These summaries are scripted placeholders, not real analysis.';
  }
  return '[DEMO] Query received: "' + input + '". This prototype returns canned responses so you can explore the interface — no real clinical reasoning is performed.';
}
