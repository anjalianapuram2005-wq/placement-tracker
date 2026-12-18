import mongoose from 'mongoose';

export const JOB_TYPES = ['Full-time', 'Internship', 'Part-time', 'Contract'];
export const APPLICATION_STATUSES = [
  'Applied',
  'Assessment',
  'Interview',
  'Selected',
  'Rejected',
];

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Application must belong to a user'],
      index: true,
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [120, 'Company name cannot exceed 120 characters'],
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
      maxlength: [120, 'Job role cannot exceed 120 characters'],
    },
    jobDescription: {
      type: String,
      trim: true,
      maxlength: [5000, 'Job description cannot exceed 5000 characters'],
      default: '',
    },
    jobLocation: {
      type: String,
      trim: true,
      maxlength: [120, 'Job location cannot exceed 120 characters'],
      default: '',
    },
    jobType: {
      type: String,
      enum: {
        values: JOB_TYPES,
        message: `Job type must be one of: ${JOB_TYPES.join(', ')}`,
      },
      default: 'Full-time',
    },
    applicationStatus: {
      type: String,
      enum: {
        values: APPLICATION_STATUSES,
        message: `Application status must be one of: ${APPLICATION_STATUSES.join(', ')}`,
      },
      default: 'Applied',
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    interviewDate: {
      type: Date,
      default: null,
    },
    jobLink: {
      type: String,
      trim: true,
      maxlength: [500, 'Job link cannot exceed 500 characters'],
      default: '',
    },
    companyWebsite: {
      type: String,
      trim: true,
      maxlength: [500, 'Company website cannot exceed 500 characters'],
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [3000, 'Notes cannot exceed 3000 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes for fast per-user listing and status aggregation
applicationSchema.index({ user: 1, appliedDate: -1 });
applicationSchema.index({ user: 1, applicationStatus: 1 });

const Application = mongoose.model('Application', applicationSchema);

export default Application;
