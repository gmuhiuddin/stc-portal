import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  material: { type: String, required: true },
  size: { type: String, required: true },
  weight: { type: Number, required: true },
  rate: { type: Number, required: true },
  total: { type: Number, required: true },
});

const invoiceSchema = new mongoose.Schema({
  invoiceNo: { type: String, required: true, unique: true },
  clientName: { type: String, required: true },
  items: [itemSchema],
  totalAmount: { type: Number, required: true },
  fbrStatus: { type: String, enum: ['pending', 'success', 'failed'], default: 'pending' },
  fbrResponse: mongoose.Schema.Types.Mixed,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Invoice || mongoose.model('Invoice', invoiceSchema);