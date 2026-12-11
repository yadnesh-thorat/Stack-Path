import React, { useState } from 'react';
import { X } from 'lucide-react';
import { TheoryQA, PracticalSolution } from '../types';

interface TheoryModalProps {
  open: boolean;
  onClose: () => void;
  theory: TheoryQA[];
  practical: PracticalSolution[];
}

export const TheoryModal: React.FC<TheoryModalProps> = ({ open, onClose, theory, practical }) => {
  const [tab, setTab] = useState<'theory' | 'practical'>('theory');
  const [q, setQ] = useState('');

  if (!open) return null;

  const ql = q.trim().toLowerCase();
  const filteredTheory = theory.filter(
    (t) => !ql || t.question.toLowerCase().includes(ql) || t.answer.toLowerCase().includes(ql)
  );
  const filteredPractical = practical.filter(
    (p) => !ql || p.title.toLowerCase().includes(ql) || p.summary.toLowerCase().includes(ql)
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <strong style={{ fontSize: 16 }}>Junior Dev DSA Question Bank</strong>
            <div className="card-tabs">
              <button
                className={`tab-btn ${tab === 'theory' ? 'active' : ''}`}
                onClick={() => setTab('theory')}
              >
                25 Theory Q&A
              </button>
              <button
                className={`tab-btn ${tab === 'practical' ? 'active' : ''}`}
                onClick={() => setTab('practical')}
              >
                20 Practical Patterns
              </button>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} style={{ width: 30, height: 30 }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: '12px 18px 0' }}>
          <input
            className="drawer-search"
            placeholder="Filter theory questions or coding patterns..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div style={{ padding: '8px 18px 18px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {tab === 'theory'
            ? filteredTheory.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 11,
                    border: '1px solid var(--line)',
                    background: 'var(--surface-2)',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                    {item.id}. {item.question}
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                    {item.answer}
                  </div>
                </div>
              ))
            : filteredPractical.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '11px 14px',
                    borderRadius: 11,
                    border: '1px solid var(--line)',
                    background: 'var(--surface-2)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    {item.id}. {item.title}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink-2)' }}>{item.summary}</div>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};
