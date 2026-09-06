import 'dotenv/config';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function apiDevServerPlugin(): Plugin {
  return {
    name: 'api-contact-dev-server',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res) => {
        if (req.method === 'OPTIONS') {
          res.statusCode = 200;
          res.end();
          return;
        }

        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: false, message: 'Method Not Allowed' }));
          return;
        }

        let bodyStr = '';
        req.on('data', (chunk: Buffer) => {
          bodyStr += chunk.toString();
        });

        req.on('end', async () => {
          try {
            const body = JSON.parse(bodyStr || '{}');
            (req as unknown as Record<string, unknown>).body = body;

            const contactModule = await server.ssrLoadModule('/api/contact.ts');
            const handler = contactModule.default;

            const resAdapter = Object.assign(res, {
              status(code: number) {
                res.statusCode = code;
                return resAdapter;
              },
              json(jsonBody: unknown) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(jsonBody));
                return resAdapter;
              },
              send(data: unknown) {
                res.end(typeof data === 'string' ? data : JSON.stringify(data));
                return resAdapter;
              },
              redirect(url: string) {
                res.statusCode = 302;
                res.setHeader('Location', url);
                res.end();
                return resAdapter;
              }
            });

            await handler(req, resAdapter);
          } catch (err) {
            console.error('Error in local /api/contact dev middleware:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Failed to send message' }));
          }
        });
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apiDevServerPlugin()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('three') || id.includes('@react-three')) {
              return 'three-vendor';
            }
            if (id.includes('framer-motion')) {
              return 'motion-vendor';
            }
            if (id.includes('lucide-react')) {
              return 'lucide-vendor';
            }
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'react-vendor';
            }
          }
        }
      }
    }
  }
});
