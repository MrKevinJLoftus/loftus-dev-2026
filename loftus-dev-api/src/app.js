import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRouter from './routes/api.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();

  app.use('/api', apiRouter);

  if (process.env.NODE_ENV === 'production') {
    const uiDistPath = path.join(
      __dirname,
      '../../loftus-dev-ui/dist/loftus-dev-ui/browser',
    );

    app.use(express.static(uiDistPath));

    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) {
        return next();
      }
      res.sendFile(path.join(uiDistPath, 'index.html'));
    });
  }

  return app;
}
