const mongoose = require('mongoose');

const farmerProfileSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true
  },
  language: {
    type: String,
    enum: ['hindi', 'english', 'punjabi', 'marathi', 'gujarati', 'tamil', 'telugu', 'kannada', 'bengali'],
    default: 'hindi'
  },
  location: {
    state: {
      type: String,
      default: ''
    },
    district: {
      type: String,
      default: ''
    },
    village: {
      type: String,
      default: ''
    }
  },
  fieldSize: {
    value: {
      type: Number,
      default: 0
    },
    unit: {
      type: String,
      enum: ['acres', 'hectares', 'bigha'],
      default: 'acres'
    }
  },
  soilType: {
    type: String,
    enum: ['black', 'red', 'alluvial', 'sandy', 'clayey', 'loamy', ''],
    default: ''
  },
  currentSeason: {
    type: String,
    enum: ['kharif', 'rabi', 'zaid', ''],
    default: ''
  },
  onboardingStep: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  isOnboardingComplete: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
farmerProfileSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('FarmerProfile', farmerProfileSchema);
