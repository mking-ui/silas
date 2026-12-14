import mongoose from 'mongoose';

const portfolioItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    enum: ['web', 'design', 'typing'],
    required: true,
    lowercase: true,
    trim: true,
  },
  purpose: {
    type: String,
    required: true,
    trim: true,
  },
  result: {
    type: String,
    required: true,
    trim: true,
  },
  liveLink: {
    type: String,
    default: '',
    trim: true,
  },
  date: {
    type: String,
    default: new Date().toISOString().slice(0, 10),
  },
  imageUrl: {
    type: String,
    required: true,
  },
  publicId: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.PortfolioItem || mongoose.model('PortfolioItem', portfolioItemSchema);
