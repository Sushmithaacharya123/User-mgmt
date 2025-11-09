import { Request, Response } from 'express';
import User from '../models/User';

export const getUsers = async (_req: Request, res: Response) => {
  const users = await User.find();
  res.json(users);
};

export const createUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, email, age, role } = req.body;

    // Basic validation
    if (!name || !email || !age || !role) {
      return res.status(400).json({ message: 'All fields are required: name, email, age, role' });
    }

    // Check for existing user by email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User with this email already exists' });
    }

    // Create and save new user
    const newUser = new User({ name, email, age, role });
    const savedUser = await newUser.save();

    if (!savedUser) {
      return res.status(500).json({ message: 'User not saved due to unknown error' });
    }

    return res.status(201).json({
      message: 'User created successfully',
      user: savedUser,
    });
  } catch (error: any) {
    console.error('Error creating user:', error);
    return res.status(500).json({
      message: 'Server error while creating user',
      error: error.message || 'Internal Server Error',
    });
  }
};
export const updateUser = async (req: Request, res: Response) => {
  const { email } = req.params;
  const updateData = req.body;

  const updatedUser = await User.findOneAndUpdate({ email }, { $set: updateData }, { new: true });
  if (!updatedUser) return res.status(404).json({ message: 'User not found' });

  res.json(updatedUser);
};

export const deleteUser = async (req: Request, res: Response) => {
  const { email } = req.params;

  const deleted = await User.findOneAndDelete({ email });
  if (!deleted) return res.status(404).json({ message: 'User not found' });

  res.json({ message: 'User deleted successfully' });
};
