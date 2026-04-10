import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    enum: ['King Room', 'Suite Room', 'Family Room', 'Deluxe Room', 'Luxury Room', 'Superior Room'] 
  },
  mainImage: { type: String, required: true },
  description: { type: String, required: true },

  offerPercentage: { 
    type: Number, 
    default: 0, 
    min: 0, 
    max: 100 
  }
}, { timestamps: true });

const Category = mongoose.model('Category', categorySchema);

export default Category; // ✅ IMPORTANT