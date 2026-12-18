import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import {
  validateRegistrationInput,
  validateLoginInput,
  validateProfileUpdateInput,
  validateGraduationYear,
} from '../utils/validators.js';

/**
 * Formats user document into a safe public response object (never exposes password).
 */
const formatUserResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  college: user.college,
  branch: user.branch,
  graduationYear: user.graduationYear,
  targetRole: user.targetRole,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, college, branch, graduationYear, targetRole } = req.body;

    const validationError = validateRegistrationInput({
      name,
      email,
      password,
      graduationYear,
    });

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const gradCheck = validateGraduationYear(graduationYear);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      college: typeof college === 'string' ? college.trim() : '',
      branch: typeof branch === 'string' ? branch.trim() : '',
      graduationYear: gradCheck.value,
      targetRole: typeof targetRole === 'string' ? targetRole.trim() : '',
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account registered successfully.',
      token,
      user: formatUserResponse(user),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Authenticate user and return JWT
 * @route   POST /api/auth/login
 * @access  Public
 */
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const validationError = validateLoginInput({ email, password });
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Explicitly select password since User schema marks password with select: false
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      token,
      user: formatUserResponse(user),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get currently authenticated user's profile
 * @route   GET /api/auth/profile
 * @access  Private
 */
export const getProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    user: formatUserResponse(req.user),
  });
};

/**
 * @desc    Update currently authenticated user's profile (and optional password)
 * @route   PUT /api/auth/profile
 * @access  Private
 */
export const updateProfile = async (req, res, next) => {
  try {
    const { name, college, branch, graduationYear, targetRole, currentPassword, newPassword } =
      req.body;

    const validationError = validateProfileUpdateInput({
      name,
      graduationYear,
      currentPassword,
      newPassword,
    });

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    // Load full document (with password if password change requested) and use .save()
    // so Mongoose pre-save bcrypt hashing triggers safely.
    const query = User.findById(req.user._id);
    if (newPassword) {
      query.select('+password');
    }

    const user = await query;
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User account not found.',
      });
    }

    if (name !== undefined) user.name = name.trim();
    if (typeof college === 'string') user.college = college.trim();
    if (typeof branch === 'string') user.branch = branch.trim();
    if (graduationYear !== undefined) {
      user.graduationYear = validateGraduationYear(graduationYear).value;
    }
    if (typeof targetRole === 'string') user.targetRole = targetRole.trim();

    if (newPassword) {
      const isCurrentValid = await user.matchPassword(currentPassword);
      if (!isCurrentValid) {
        return res.status(401).json({
          success: false,
          message: 'Current password is incorrect.',
        });
      }
      user.password = newPassword;
    }

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: formatUserResponse(updatedUser),
    });
  } catch (error) {
    next(error);
  }
};
