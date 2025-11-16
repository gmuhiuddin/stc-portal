import mongoose from 'mongoose';

const stockSchema = new mongoose.Schema({
  materialName: { type: String, required: true },
  size: { type: String, required: true },
  weight: { type: Number, required: true },
  quantity: { type: Number, required: true },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Stock || mongoose.model('Stock', stockSchema);