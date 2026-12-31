'use client';

import { useState } from 'react';

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'select'>('idle');
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      const el = document.getElementById('email-text');
      if (el) {
        const r = document.createRange();
        r.selectNodeContents(el);
        const s = window.getSelection();
        s?.removeAllRanges();
        s?.addRange(r);
      }
      setState('select');
    }
    setTimeout(() => setState('idle'), 2000);
  }
  return (
    <button type="button" className="pill" onClick={copy} aria-live="polite">
      {state === 'copied' ? 'Copied' : state === 'select' ? 'Selected, press Ctrl+C' : 'Copy email'}
    </button>
  );
}
