import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

const staticPath = __dirname;

// Serve static files with html extension fallback
app.use(express.static(staticPath, {
  extensions: ['html', 'htm']
}));

// Route handler for /settings or /setting
app.get(['/settings', '/setting', '/settings.html'], (req, res) => {
  res.sendFile(path.join(staticPath, 'themes.html'));
});

// Route handler for /games and any game paths like /games/slope or /games/2048.html
app.get(['/games', '/games/*'], (req, res, next) => {
  const reqPath = path.join(staticPath, req.path);
  if (fs.existsSync(reqPath) && fs.statSync(reqPath).isFile()) {
    return res.sendFile(reqPath);
  }
  res.sendFile(path.join(staticPath, 'games', 'index.html'));
});

// Fallback to 404 page
app.use((req, res) => {
  res.status(404).sendFile(path.join(staticPath, '404.html'), (err) => {
    if (err) {
      res.status(404).send('Page not found');
    }
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
