import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  height_cm: Number,
  weight_kg: Number,
  goal: String,
  food_preference: String,
  email: { type: String, unique: true, sparse: true }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
