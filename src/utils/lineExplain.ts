import { Language } from '../types';

export function explainCodeLine(rawLine: string, language: Language): string | null {
  const t = rawLine.trim();
  if (!t || t === '{' || t === '}' || t.startsWith('#') || t.startsWith('//')) {
    return null;
  }

  if (language === 'java') {
    if (t.startsWith('public ') || t.startsWith('private ')) return '// Method signature & parameter types';
    if (t.includes('Integer.MIN_VALUE') || t.includes('Integer.MAX_VALUE')) return '// 32-bit int sentinel bound';
    if (t.includes('new HashMap')) return '// O(1) average hash map lookup';
    if (t.includes('new HashSet')) return '// O(1) average unique set';
    if (t.includes('new ArrayDeque')) return '// Fast stack / queue (ArrayDeque)';
    if (t.includes('new PriorityQueue')) return '// Min-heap / priority queue (O(log n))';
    if (t.includes('new StringBuilder')) return '// Mutable string buffer (O(n) total)';
    if (t.includes('Arrays.sort')) return '// Sort array in O(n log n)';
    if (t.startsWith('for (') && t.includes(':')) return '// Enhanced for-each loop';
    if (t.startsWith('for (')) return '// Indexed loop';
    if (t.startsWith('while (')) return '// Condition-driven loop';
    if (t.startsWith('else if (')) return '// Secondary branch condition';
    if (t.startsWith('if (')) return '// Conditional check';
    if (t.startsWith('else')) return '// Fallback branch';
    if (t.startsWith('return ')) return '// Return final result';
    if (/^(int|long|double|boolean|String|char)\b/.test(t)) return '// Typed variable declaration';
    return '// State / pointer update';
  }

  // Python
  if (t.startsWith('from ') || t.startsWith('import ')) return '# Standard library import';
  if (t.startsWith('def ')) return '# Function definition & parameters';
  if (t.startsWith('class ')) return '# Class / data structure definition';
  if (t.includes("float('-inf')") || t.includes("float('inf')")) return '# Float infinity sentinel (-inf / +inf)';
  if (t.includes('enumerate(')) return '# Loop with both index and value';
  if (t.includes('range(')) return '# Index range iteration';
  if (t.includes('Counter(') || t.includes('defaultdict(')) return '# collections frequency / grouping map';
  if (t.includes('deque(')) return '# Double-ended queue (O(1) ends)';
  if (t.includes('heapq.')) return '# Binary min-heap operation (O(log n))';
  if (t.includes('bisect')) return '# Binary search helper (O(log n))';
  if (t.includes('= {}') || t.includes('dict(')) return '# Hash map (dict) for O(1) lookup';
  if (t.includes('set(')) return '# Hash set for O(1) membership';
  if (t.includes('.sort(') || t.includes('sorted(')) return '# Timsort in O(n log n)';
  if (t.includes('.append(') || t.includes('.pop(')) return '# Dynamic list O(1) end operation';
  if (/,\s*\w+\s*=\s*.*,\s*/.test(t)) return '# Tuple unpacking / simultaneous swap';
  if (t.startsWith('for ')) return '# Iterate over sequence';
  if (t.startsWith('while ')) return '# Loop while condition holds';
  if (t.startsWith('elif ')) return '# Secondary conditional branch';
  if (t.startsWith('if ')) return '# Conditional check';
  if (t.startsWith('else:')) return '# Fallback branch';
  if (t.startsWith('return ')) return '# Return computed result';
  if (t.startsWith('result =')) return '# Sample call to trace execution';
  if (t.includes('=')) return '# Variable assignment / update';
  return '# Expression evaluation';
}
