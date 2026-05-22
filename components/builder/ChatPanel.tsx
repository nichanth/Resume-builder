'use client';

import { BackIcon, SparkleSmIcon, UserIcon, MenuDotsIcon, AttachIcon, MicIcon, SendIcon } from '@/components/shared/Icons';
import type { ChatMessage, GeneratingState } from '@/lib/types';
import Link from 'next/link';

interface StepState {
  num: number;
  total: number;
  progress: number;
  label: string;
}

interface HeaderThumbProps {}

function HeaderThumb({}: HeaderThumbProps) {
  return (
    <div style={{ position: 'relative', width: 32, height: 42, transform: 'scale(0.054)', transformOrigin: 'top left' }}>
      <div style={{
        position: 'absolute', width: 595, height: 842, top: 0, left: 0,
        background: '#FBFAF6', borderRadius: 6, padding: '52px 56px',
        color: '#1A1D27', fontFamily: 'Geist, sans-serif', boxSizing: 'border-box',
      }}>
        <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 600, fontSize: 34, letterSpacing: '-0.035em' }}>Eliza Mendoza</div>
        <div style={{ fontSize: 13, color: '#5B5F6E', marginTop: 6 }}>Senior Product Designer</div>
        <div style={{ height: 1, background: '#E5E2D9', margin: '18px 0' }} />
        <div style={{ height: 10, width: '70%', background: 'rgba(0,0,0,0.08)', borderRadius: 2, marginBottom: 8 }} />
        <div style={{ height: 10, width: '50%', background: 'rgba(0,0,0,0.08)', borderRadius: 2 }} />
      </div>
    </div>
  );
}

interface MessageItemProps {
  msg: ChatMessage;
}

export function MessageItem({ msg }: MessageItemProps) {
  if (msg.kind === 'suggest') {
    return (
      <div className="msg ai">
        <div className="msg-avatar"><SparkleSmIcon /></div>
        <div style={{ flex: 1 }}>
          <div className="bubble-suggest">
            <div className="bubble-suggest-label">
              <SparkleSmIcon width={11} height={11} />
              Suggested bullet
            </div>
            <div className="bubble-suggest-text">&quot;{msg.text}&quot;</div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`msg ${msg.role}`}>
      <div className="msg-avatar">
        {msg.role === 'ai' ? <SparkleSmIcon /> : <UserIcon />}
      </div>
      <div className="bubble">{msg.text}</div>
    </div>
  );
}

interface ChatPanelProps {
  messages: ChatMessage[];
  isTyping: boolean;
  chips: string[] | null;
  step: StepState;
  input: string;
  setInput: (v: string) => void;
  onSubmit: (text: string) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  busy: React.RefObject<boolean>;
}

export function ChatPanel({
  messages, isTyping, chips, step, input, setInput, onSubmit, scrollRef,
}: ChatPanelProps) {
  return (
    <section className="chat">
      <header className="chat-header">
        <Link href="/templates" className="back" title="Back to templates"><BackIcon /></Link>
        <div className="chat-header-thumb"><HeaderThumb /></div>
        <div className="chat-header-info">
          <div className="chat-header-name">Monolith template</div>
          <div className="chat-header-meta">Editorial · Single column · Free</div>
        </div>
        <div className="chat-header-progress">
          <div className="chat-header-progress-label">
            <span>Step <strong>{step.num}</strong> of {step.total} · {step.label}</span>
            <span>{Math.round(step.progress)}%</span>
          </div>
          <div className="progressbar">
            <div style={{ width: `${step.progress}%` }} />
          </div>
        </div>
        <button className="chat-header-menu"><MenuDotsIcon /></button>
      </header>

      <div className="chat-scroll" ref={scrollRef}>
        <div className="chat-inner">
          <div className="day-label">Today · 4:12 PM</div>

          {messages.map((m, i) => (
            <MessageItem key={i} msg={m} />
          ))}

          {isTyping && (
            <div className="msg ai">
              <div className="msg-avatar"><SparkleSmIcon /></div>
              <div className="typing"><span /><span /><span /></div>
            </div>
          )}

          {chips && !isTyping && (
            <div className="chips-wrap">
              {chips.map((c, i) => (
                <button key={i} className="chip" onClick={() => onSubmit(c)}>
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="chat-input">
        <form
          className="chat-input-inner"
          onSubmit={(e) => { e.preventDefault(); onSubmit(input); }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your answer…"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                onSubmit(input);
              }
            }}
          />
          <div className="input-actions">
            <button type="button" className="input-icon-btn" aria-label="Attach"><AttachIcon /></button>
            <button type="button" className="input-icon-btn" aria-label="Voice"><MicIcon /></button>
            <button type="submit" className="input-send" disabled={!input.trim()}>
              <SendIcon />
            </button>
          </div>
        </form>
        <div className="input-hint">
          <kbd>Enter</kbd> to send · <kbd>Shift</kbd>+<kbd>Enter</kbd> for newline · Vellum can make mistakes
        </div>
      </div>
    </section>
  );
}
