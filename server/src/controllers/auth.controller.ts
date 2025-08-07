import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user.model';
import type { IUser } from '../models/user.model';

const JWT_SECRET = process.env.JWT_SECRET || 'changeMe';

export const register = async (req: Request, res: Response) => {
  try {
    const { fullName, phoneNumber, password } = req.body;
    if (!fullName || !phoneNumber || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const existing = await User.findOne({ phoneNumber });
    if (existing) {
      return res.status(400).json({ error: 'phoneNumber already in use' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ fullName, phoneNumber, password: hashed });
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        phoneNumber: user.phoneNumber,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { phoneNumber, password } = req.body;
    if (!phoneNumber || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({
      token,
      user: {
        id: user._id,
        phoneNumber: user.phoneNumber,
        fullName: user.fullName,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const me = async (req: Request, res: Response) => {
  const user = req.user as IUser | undefined;
  if (!user) return res.status(401).json({ error: 'Unauthorized' });
  res.json({
    id: user._id,
    fullName: user.fullName,
    phoneNumber: user.phoneNumber,
  });
};
