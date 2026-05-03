import mongoose from 'mongoose';

const offerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  discount: { type: String, required: true },
  description: { type: String },
  expiryDate: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Offer = mongoose.models.Offer || mongoose.model('Offer', offerSchema);
