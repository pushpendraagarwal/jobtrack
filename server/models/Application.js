const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    companyName: { type: String, required: [true, 'Company name is required'], trim: true },
    role: { type: String, required: [true, 'Role/position is required'], trim: true },
    jobLink: { type: String, default: '', trim: true },
    location: { type: String, default: '', trim: true },
    salary: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Saved', 'Applied', 'Online Assessment', 'Interview', 'Rejected', 'Selected'],
      default: 'Saved',
    },
    appliedDate: { type: Date, default: null },
    notes: { type: String, default: '', maxlength: [2000, 'Notes cannot exceed 2000 characters'] },
    source: { type: String, default: '' },
  },
  { timestamps: true }
);

ApplicationSchema.index({ user: 1, status: 1 });
ApplicationSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Application', ApplicationSchema);
