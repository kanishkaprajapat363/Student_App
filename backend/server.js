import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import notesRoutes from './routes/notes.js';
import { db } from './db.js';
import path from 'path';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(path.resolve(), 'uploads')));

app.use('/auth', authRoutes);
app.use('/notes', notesRoutes);

const PORT = process.env.PORT || 5000;
db.connect(err => {
  if (err) console.error('DB connect error:', err);
  else console.log('MySQL connected');
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
