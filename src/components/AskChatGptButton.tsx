import React from 'react';
import { Sparkles } from 'lucide-react';

interface AskChatGptButtonProps {
  title: string;
  context?: string;
  language?: string;
  code?: string;
  compact?: boolean;
}

const stripMd = (s: string) => s.replace(/\*\*/g, '').replace(/`/g, '');

export function buildChatGptUrl({
  title,
  context,
  language,
  code,
}: Omit<AskChatGptButtonProps, 'compact'>): string {
  const parts: string[] = [
    `I am studying "${stripMd(title)}"${language ? ` in ${language}` : ''}.`,
  ];
  if (context) {
    parts.push(`Concept: ${stripMd(context)}`);
  }
  if (code) {
    parts.push(`Here is the code/reference:\n\`\`\`\n${code.slice(0, 2500)}\n\`\`\``);
  }
  parts.push(
    'Please explain the intuition step-by-step, walk through an example, mention common edge cases/mistakes, and give me 1-2 follow-up practice variations.'
  );
  const prompt = parts.join('\n\n');
  return `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
}

export const AskChatGptButton: React.FC<AskChatGptButtonProps> = ({
  title,
  context,
  language,
  code,
  compact = false,
}) => {
  const url = buildChatGptUrl({ title, context, language, code });

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title="Open this question directly in ChatGPT"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: compact ? '4px 9px' : '5px 11px',
        borderRadius: 8,
        border: '1px solid var(--line-2)',
        background: 'var(--surface)',
        color: 'var(--ink)',
        fontSize: 12,
        fontWeight: 600,
        textDecoration: 'none',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
      }}
    >
      <Sparkles size={13} style={{ color: 'var(--accent)' }} />
      <span>Ask ChatGPT</span>
    </a>
  );
};
