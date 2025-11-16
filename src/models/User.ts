import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  role: { type: String, enum: ['owner', 'manager'], default: 'manager' },
  passwordSet: { type: Boolean, default: false },
});

export default mongoose.models.User || mongoose.model('User', userSchema);