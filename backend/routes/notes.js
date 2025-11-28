import express from 'express';
import multer from 'multer';
import path from 'path';
import { db } from '../db.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Add note (only authenticated users)
router.post('/add', authenticate, upload.single('file'), (req, res) => {
  const { title, subject, semester } = req.body;
  const filePath = req.file ? req.file.path : null;
  const uploaded_by = req.user.id;
  const sql = 'INSERT INTO notes (title, subject, semester, file, uploaded_by) VALUES (?)';
  const values = [title, subject, semester, filePath, uploaded_by];
  db.query(sql, [values], (err, result) => {
    if (err) return res.status(500).json({ success:false, error:err });
    res.json({ success:true, id: result.insertId });
  });
});

// Admin upload (admins can upload on behalf)
router.post('/admin/add', authenticate, requireAdmin, upload.single('file'), (req, res) => {
  const { title, subject, semester, uploaded_by } = req.body;
  const filePath = req.file ? req.file.path : null;
  const sql = 'INSERT INTO notes (title, subject, semester, file, uploaded_by) VALUES (?)';
  const values = [title, subject, semester, uploaded_by || null, filePath];
  db.query(sql, [values], (err, result) => {
    if (err) return res.status(500).json({ success:false, error:err });
    res.json({ success:true, id: result.insertId });
  });
});

// Get all notes (with optional subject/semester filter)
router.get('/', (req, res) => {
  const { subject, semester, q } = req.query;
  let sql = 'SELECT n.*, u.name as uploader FROM notes n LEFT JOIN users u ON n.uploaded_by = u.id';
  const conditions = [];
  const params = [];
  if (subject) { conditions.push('n.subject = ?'); params.push(subject); }
  if (semester) { conditions.push('n.semester = ?'); params.push(semester); }
  if (q) { conditions.push('(n.title LIKE ? OR n.subject LIKE ?)'); params.push('%'+q+'%','%'+q+'%'); }
  if (conditions.length) sql += ' WHERE ' + conditions.join(' AND ');
  sql += ' ORDER BY n.uploaded_at DESC';
  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ success:false, error:err });
    res.json(results);
  });
});

// Download / get note by id
router.get('/:id', (req, res) => {
  db.query('SELECT * FROM notes WHERE id = ?', [req.params.id], (err, results) => {
    if (err || results.length === 0) return res.status(404).json({ message:'Not found' });
    res.json(results[0]);
  });
});

// Delete note (owner or admin)
router.delete('/:id', authenticate, (req, res) => {
  const userId = req.user.id;
  db.query('SELECT * FROM notes WHERE id = ?', [req.params.id], (err, results) => {
    if (err || results.length === 0) return res.status(404).json({ message:'Not found' });
    const note = results[0];
    if (note.uploaded_by !== userId && req.user.role !== 'admin') return res.status(403).json({ message:'Forbidden' });
    db.query('DELETE FROM notes WHERE id = ?', [req.params.id], (err2) => {
      if (err2) return res.status(500).json({ message:'Delete error' });
      res.json({ success:true });
    });
  });
});

export default router;
