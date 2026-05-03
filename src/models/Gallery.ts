import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true },
  beforeImage: { type: String, required: true },
  afterImage: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Roofing', 'Plumbing', 'Painting', 'Kitchen/Bath', 'Waterproofing']
  },
}, { timestamps: true });

export const Gallery = mongoose.models.Gallery || mongoose.model('Gallery', gallerySchema);
