const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  level: {
    type: String,
    enum: ['L1', 'L2', 'L3'],
    required: true,
  },
  semester: {
    type: String,
    enum: ['S1', 'S2'],
    required: true,
  },
  fileUrl: { type: String, required: true },
  fileType: { type: String },
  fileName: { type: String },
  publicId: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Lesson', lessonSchema);