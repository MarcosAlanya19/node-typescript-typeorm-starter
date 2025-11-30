import 'reflect-metadata';
import app from './app';
import { ensureDatabaseExists } from './db/createDatabase';
import { AppDataSource } from './db/data-source';

const port = Number(process.env.PORT || 3000);

async function start() {
  try {
    await ensureDatabaseExists();
    await AppDataSource.initialize();
  } catch (err) {
    console.error('DB init failed:', err);
  }

  app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

start();
