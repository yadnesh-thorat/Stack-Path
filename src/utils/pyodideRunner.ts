declare global {
  interface Window {
    loadPyodide?: (opts?: { indexURL?: string }) => Promise<any>;
  }
}

let pyodidePromise: Promise<any> | null = null;
const loadedPackages = new Set<string>();

async function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      if (!window.loadPyodide) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Failed to load Pyodide runtime from CDN.'));
          document.head.appendChild(script);
        });
      }
      if (!window.loadPyodide) {
        throw new Error('Pyodide loader unavailable.');
      }
      return window.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
      });
    })();
  }
  return pyodidePromise;
}

export async function runPythonCode(code: string): Promise<{ text: string; isErr: boolean }> {
  // 1. Try local dev runner only in Vite dev mode (avoids 405 on static Vercel hosting)
  if ((import.meta as any).env?.DEV) {
    try {
      const res = await fetch('/api/run-python', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const data = await res.json();
        if (data.ok) {
          return { text: data.stdout || '(No stdout — add print() to inspect)', isErr: false };
        }
        return { text: data.stderr || 'Execution error', isErr: true };
      }
    } catch {
      // Fall through to client-side Pyodide
    }
  }

  // 2. Client-side Pyodide fallback (works on Vercel & static hosting)
  try {
    const py = await getPyodide();
    const needed: string[] = [];
    if (/\bnumpy\b/.test(code) && !loadedPackages.has('numpy')) needed.push('numpy');
    if (/\bpandas\b/.test(code) && !loadedPackages.has('pandas')) needed.push('pandas');
    if (needed.length > 0) {
      await py.loadPackage(needed);
      needed.forEach((p) => loadedPackages.add(p));
    }

    py.globals.set('__user_code__', code);
    const resultJson = await py.runPythonAsync(`
import sys, io, json, traceback
_out, _err = io.StringIO(), io.StringIO()
_old_out, _old_err = sys.stdout, sys.stderr
sys.stdout, sys.stderr = _out, _err
_ok = True
try:
    exec(__user_code__, {})
except Exception:
    _ok = False
    traceback.print_exc(file=_err)
finally:
    sys.stdout, sys.stderr = _old_out, _old_err
json.dumps({"ok": _ok, "stdout": _out.getvalue(), "stderr": _err.getvalue()})
`);
    const parsed = JSON.parse(resultJson);
    if (parsed.ok) {
      return { text: parsed.stdout || '(No stdout — add print() to inspect)', isErr: false };
    }
    return { text: parsed.stderr || 'Python execution error', isErr: true };
  } catch (err: any) {
    return {
      text: err?.message || 'Unable to execute Python in browser.',
      isErr: true,
    };
  }
}
