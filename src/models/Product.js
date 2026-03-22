const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Xe số', 'Xe tay ga', 'Xe côn tay', 'Xe điện'],
    },
    brand: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    description: { type: String, required: true },
    specifications: {
      engine: String,
      power: String,
      fuelCapacity: String,
      weight: String,
      colors: [String],
    },
    image: { type: String, default: '/images/placeholder-bike.svg' },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
