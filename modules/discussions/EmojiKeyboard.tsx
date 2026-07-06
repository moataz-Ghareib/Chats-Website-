'use client';

import { useCallback } from 'react';

const QUICK_PHRASES = [
  { label: '👍 Great!', text: 'Great! ' },
  { label: '🔥 Amazing', text: 'Amazing content! ' },
  { label: '💡 Helpful', text: 'Very helpful, thank you! ' },
  { label: '🎯 Clear', text: 'Very clear explanation! ' },
  { label: '❓ Question', text: 'I have a question about this: ' },
  { label: '🙏 Thanks', text: 'Thank you for the lesson! ' },
  { label: '⭐ Excellent', text: 'Excellent work! ' },
  { label: '🤔 Confused', text: 'I am a bit confused about ' },
  { label: '✅ Got it', text: 'Got it, makes sense now! ' },
  { label: '📌 Note', text: 'Important note: ' },
];

interface EmojiKeyboardProps {
  textareaRef: React.RefObject<HTMLTextAreaElement>;
  onChange: (value: string) => void;
  value: string;
}

export default function EmojiKeyboard({ textareaRef, onChange, value }: EmojiKeyboardProps) {
  const appendAtCursor = useCallback(
    (text: string) => {
      const el = textareaRef.current;
      if (!el) {
        onChange(value + text);
        return;
      }
      const start = el.selectionStart ?? value.length;
      const end = el.selectionEnd ?? value.length;
      const newValue = value.slice(0, start) + text + value.slice(end);
      onChange(newValue);
      // Restore cursor after state update
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(start + text.length, start + text.length);
      });
    },
    [textareaRef, value, onChange]
  );

  return (
    <div className="flex flex-wrap gap-1.5 p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
      {QUICK_PHRASES.map((phrase) => (
        <button
          key={phrase.label}
          type="button"
          onClick={() => appendAtCursor(phrase.text)}
          className="text-xs font-medium px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#2DC572] hover:text-[#2DC572] hover:bg-[#E8F8F0] transition-all duration-150 active:scale-95"
        >
          {phrase.label}
        </button>
      ))}
    </div>
  );
}
