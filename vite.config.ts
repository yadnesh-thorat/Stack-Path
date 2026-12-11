import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

function pythonRunnerPlugin() {
  return {
    name: 'python-runner-middleware',
    configureServer(server: any) {
      server.middlewares.use('/api/run-python', async (req: any, res: any) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }
        let body = '';
        req.on('data', (chunk: Buffer) => {
          body += chunk.toString();
        });
        req.on('end', async () => {
          try {
            const { code } = JSON.parse(body || '{}');
            if (typeof code !== 'string') {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Missing code' }));
              return;
            }
            const { stdout, stderr } = await execFileAsync('python', ['-c', code], {
              timeout: 4000,
              maxBuffer: 1024 * 256,
            });
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ stdout, stderr, ok: true }));
          } catch (err: any) {
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                stdout: err.stdout || '',
                stderr: err.stderr || err.message || 'Execution failed',
                ok: false,
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pythonRunnerPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'lucide-react'],
          'data-dsa': ['./src/data/curriculum.ts', './src/data/realTestCases.ts', './src/data/javaSolutions.ts', './src/data/jsSolutions.ts'],
          'data-sql': ['./src/data/sqlQuestions.ts', './src/data/sqlConcepts.ts', './src/data/sqlTheory.ts'],
          'data-web-git': ['./src/data/gitQuestions.ts', './src/data/jsReactQuestions.ts'],
          'data-interview': ['./src/data/interviewPrep.ts', './src/data/dataAndQa.ts', './src/data/osTopics.ts'],
        },
      },
    },
  },
});
