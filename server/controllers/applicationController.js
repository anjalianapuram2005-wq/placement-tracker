import mongoose from 'mongoose';
import Application from '../models/Application.js';
import { validateApplicationInput } from '../utils/validators.js';

const STRING_FIELDS = [
  'companyName',
  'jobRole',
  'jobDescription',
  'jobLocation',
  'jobLink',
  'companyWebsite',
  'notes',
];

/**
 * Extracts and normalizes only permitted application fields from request body.
 * Never reads `user` from request body.
 */
const buildApplicationFields = (body) => {
  const fields = {};

  for (const key of STRING_FIELDS) {
    if (typeof body[key] === 'string') {
      fields[key] = body[key].trim();
    }
  }

  if (body.jobType !== undefined && body.jobType !== '') {
    fields.jobType = body.jobType;
  }

  if (body.applicationStatus !== undefined && body.applicationStatus !== '') {
    fields.applicationStatus = body.applicationStatus;
  }

  if (body.appliedDate !== undefined) {
    fields.appliedDate = body.appliedDate ? new Date(body.appliedDate) : new Date();
  }

  if (body.interviewDate !== undefined) {
    fields.interviewDate = body.interviewDate ? new Date(body.interviewDate) : null;
  }

  return fields;
};

const ensureValidObjectId = (id, res) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({
      success: false,
      message: 'Invalid application ID format.',
    });
    return false;
  }
  return true;
};

/**
 * @desc    Create a new job application for the logged-in user
 * @route   POST /api/applications
 * @access  Private
 */
export const createApplication = async (req, res, next) => {
  try {
    const validationError = validateApplicationInput(req.body, { isUpdate: false });
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const fields = buildApplicationFields(req.body);

    const application = await Application.create({
      ...fields,
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Application created successfully.',
      application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all job applications belonging to the logged-in user
 * @route   GET /api/applications
 * @access  Private
 */
export const getApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ user: req.user._id }).sort({
      appliedDate: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single job application by ID (owned by logged-in user)
 * @route   GET /api/applications/:id
 * @access  Private
 */
export const getApplicationById = async (req, res, next) => {
  try {
    if (!ensureValidObjectId(req.params.id, res)) {
      return;
    }

    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    res.status(200).json({
      success: true,
      application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a job application (owned by logged-in user)
 * @route   PUT /api/applications/:id
 * @access  Private
 */
export const updateApplication = async (req, res, next) => {
  try {
    if (!ensureValidObjectId(req.params.id, res)) {
      return;
    }

    const validationError = validateApplicationInput(req.body, { isUpdate: true });
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    const updates = buildApplicationFields(req.body);
    Object.assign(application, updates);

    const updatedApplication = await application.save();

    res.status(200).json({
      success: true,
      message: 'Application updated successfully.',
      application: updatedApplication,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a job application (owned by logged-in user)
 * @route   DELETE /api/applications/:id
 * @access  Private
 */
export const deleteApplication = async (req, res, next) => {
  try {
    if (!ensureValidObjectId(req.params.id, res)) {
      return;
    }

    const deleted = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
