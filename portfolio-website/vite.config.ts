import 'dotenv/config';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function contactMiddleware(): Plugin {
  return {
    name: 'portfolio-contact',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        const respond = (status: number, message: string) => {
          res.writeHead(status, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message }));
        };
        try {
          const request: typeof req & { body?: unknown } = req;
          if (req.method === 'POST') {
            const chunks: Buffer[] = [];
            let length = 0;
            for await (const chunk of req.iterator({ destroyOnReturn: false })) {
              length += chunk.length;
              if (length > 32_768) {
                req.resume();
                return respond(413, 'Message data is too large.');
              }
              chunks.push(chunk);
            }
            try {
              request.body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
            } catch {
              return respond(400, 'Invalid message data.');
            }
          }
          const { default: contact } = await server.ssrLoadModule('/api/contact.ts');
          await contact(request, res);
        } catch {
          if (!res.headersSent) respond(500, 'The message could not be sent.');
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), contactMiddleware()],
  build: {
    chunkSizeWarningLimit: 950,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'webgl-engine', test: /node_modules[/\\]three[/\\]src[/\\]renderers/u, priority: 2 },
            { name: 'webgl-core', test: /node_modules[/\\]three[/\\]/u, priority: 1 },
            { name: 'webgl-effects', test: /node_modules[/\\](?:postprocessing|@react-three)[/\\]/u },
          ],
        },
      },
    },
  },
});
