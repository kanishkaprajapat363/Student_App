import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db.js';

const router = express.Router();

// Signup
router.post('/signup', (req, res) => {
  const { name, email, password, role } = req.body;
  const hashed = bcrypt.hashSync(password, 10);
  const sql = 'INSERT INTO users (name,email,password,role) VALUES (?)';
  const values = [name, email, hashed, role || 'student'];
  db.query(sql, [values], (err, result) => {
    if (err) return res.status(500).json({ success:false, error: err });
    res.json({ success:true, id: result.insertId });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err || results.length === 0) return res.status(400).json({ success:false, message:'User not found' });
    const user = results[0];
    const ok = bcrypt.compareSync(password, user.password);
    if (!ok) return res.status(401).json({ success:false, message:'Invalid credentials' });
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
    res.json({ success:true, token, user:{ id:user.id, name:user.name, email:user.email, role:user.role } });
  });
});

export default router;
