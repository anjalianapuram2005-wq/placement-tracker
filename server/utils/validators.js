const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (email) =>
  typeof email === 'string' && EMAIL_REGEX.test(email.trim());

export const validateGraduationYear = (year) => {
  if (year === undefined || year === null || year === '') {
    return { valid: true, value: null };
  }

  const parsed = Number(year);
  if (!Number.isInteger(parsed) || parsed < 1990 || parsed > 2040) {
    return { valid: false, message: 'Graduation year must be a valid year between 1990 and 2040.' };
  }

  return { valid: true, value: parsed };
};

export const validateRegistrationInput = ({ name, email, password, graduationYear }) => {
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return 'Full name is required and must be at least 2 characters.';
  }

  if (!isValidEmail(email)) {
    return 'Please provide a valid email address.';
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    return 'Password is required and must be at least 6 characters.';
  }

  const gradCheck = validateGraduationYear(graduationYear);
  if (!gradCheck.valid) {
    return gradCheck.message;
  }

  return null;
};

export const validateLoginInput = ({ email, password }) => {
  if (!isValidEmail(email)) {
    return 'Please provide a valid email address.';
  }

  if (!password || typeof password !== 'string') {
    return 'Password is required.';
  }

  return null;
};

export const validateProfileUpdateInput = ({
  name,
  graduationYear,
  currentPassword,
  newPassword,
}) => {
  if (name !== undefined && (typeof name !== 'string' || name.trim().length < 2)) {
    return 'Name must be at least 2 characters.';
  }

  if (graduationYear !== undefined) {
    const gradCheck = validateGraduationYear(graduationYear);
    if (!gradCheck.valid) {
      return gradCheck.message;
    }
  }

  if (newPassword !== undefined && newPassword !== '') {
    if (!currentPassword || typeof currentPassword !== 'string') {
      return 'Current password is required to set a new password.';
    }
    if (typeof newPassword !== 'string' || newPassword.length < 6) {
      return 'New password must be at least 6 characters.';
    }
  }

  return null;
};

export const JOB_TYPES = ['Full-time', 'Internship', 'Part-time', 'Contract'];
export const APPLICATION_STATUSES = [
  'Applied',
  'Assessment',
  'Interview',
  'Selected',
  'Rejected',
];

export const isValidHttpUrl = (value) => {
  if (value === undefined || value === null || value === '') {
    return true;
  }
  if (typeof value !== 'string') {
    return false;
  }
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const isValidDateInput = (value) => {
  if (value === undefined || value === null || value === '') {
    return true;
  }
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
};

export const validateApplicationInput = (payload, { isUpdate = false } = {}) => {
  const {
    companyName,
    jobRole,
    jobType,
    applicationStatus,
    appliedDate,
    interviewDate,
    jobLink,
    companyWebsite,
  } = payload;

  if (!isUpdate || companyName !== undefined) {
    if (!companyName || typeof companyName !== 'string' || !companyName.trim()) {
      return 'Company name is required.';
    }
  }

  if (!isUpdate || jobRole !== undefined) {
    if (!jobRole || typeof jobRole !== 'string' || !jobRole.trim()) {
      return 'Job role is required.';
    }
  }

  if (jobType !== undefined && jobType !== '' && !JOB_TYPES.includes(jobType)) {
    return `Job type must be one of: ${JOB_TYPES.join(', ')}.`;
  }

  if (
    applicationStatus !== undefined &&
    applicationStatus !== '' &&
    !APPLICATION_STATUSES.includes(applicationStatus)
  ) {
    return `Application status must be one of: ${APPLICATION_STATUSES.join(', ')}.`;
  }

  if (!isValidDateInput(appliedDate)) {
    return 'Applied date must be a valid date.';
  }

  if (!isValidDateInput(interviewDate)) {
    return 'Interview date must be a valid date.';
  }

  if (!isValidHttpUrl(jobLink)) {
    return 'Job link must be a valid http:// or https:// URL.';
  }

  if (!isValidHttpUrl(companyWebsite)) {
    return 'Company website must be a valid http:// or https:// URL.';
  }

  return null;
};
