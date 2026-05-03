import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  desc: { type: String, required: true },
  tagline: { type: String, required: true },
  image: { type: String, required: true },
  iconName: { type: String, required: true }, // Store name of Lucide icon
  details: [String],
  specs: [{
    label: String,
    value: String
  }],
}, { timestamps: true });

export const Service = mongoose.models.Service || mongoose.model('Service', serviceSchema);
