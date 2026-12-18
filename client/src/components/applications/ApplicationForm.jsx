import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  isValidHttpUrl,
  toDateInputValue,
} from '../../utils/formatters';
import Alert from '../common/Alert';

const buildInitialState = (initialData = {}) => ({
  companyName: initialData.companyName || '',
  jobRole: initialData.jobRole || '',
  jobLocation: initialData.jobLocation || '',
  jobType: initialData.jobType || 'Full-time',
  applicationStatus: initialData.applicationStatus || 'Applied',
  appliedDate: toDateInputValue(initialData.appliedDate) || toDateInputValue(new Date()),
  interviewDate: toDateInputValue(initialData.interviewDate) || '',
  jobLink: initialData.jobLink || '',
  companyWebsite: initialData.companyWebsite || '',
  jobDescription: initialData.jobDescription || '',
  notes: initialData.notes || '',
});

const ApplicationForm = ({
  initialData,
  onSubmit,
  submitting = false,
  submitLabel = 'Save Application',
  serverError = '',
  cancelTo = '/applications',
}) => {
  const [formData, setFormData] = useState(() => buildInitialState(initialData));
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.companyName.trim()) {
      nextErrors.companyName = 'Company name is required.';
    }
    if (!formData.jobRole.trim()) {
      nextErrors.jobRole = 'Job role is required.';
    }
    if (!isValidHttpUrl(formData.jobLink)) {
      nextErrors.jobLink = 'Enter a valid URL starting with http:// or https://';
    }
    if (!isValidHttpUrl(formData.companyWebsite)) {
      nextErrors.companyWebsite = 'Enter a valid URL starting with http:// or https://';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...formData,
      companyName: formData.companyName.trim(),
      jobRole: formData.jobRole.trim(),
      jobLocation: formData.jobLocation.trim(),
      jobLink: formData.jobLink.trim(),
      companyWebsite: formData.companyWebsite.trim(),
      jobDescription: formData.jobDescription.trim(),
      notes: formData.notes.trim(),
      interviewDate: formData.interviewDate || null,
    });
  };

  const inputClass = (field) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
        : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
      <Alert type="error" message={serverError} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="companyName" className="mb-1.5 block text-sm font-medium text-slate-700">
            Company Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="e.g., Frigga Cloud"
            className={inputClass('companyName')}
          />
          {errors.companyName && <p className="mt-1 text-xs text-rose-600">{errors.companyName}</p>}
        </div>

        <div>
          <label htmlFor="jobRole" className="mb-1.5 block text-sm font-medium text-slate-700">
            Job Role <span className="text-rose-500">*</span>
          </label>
          <input
            id="jobRole"
            name="jobRole"
            type="text"
            value={formData.jobRole}
            onChange={handleChange}
            placeholder="e.g., Software Developer Intern"
            className={inputClass('jobRole')}
          />
          {errors.jobRole && <p className="mt-1 text-xs text-rose-600">{errors.jobRole}</p>}
        </div>

        <div>
          <label htmlFor="jobLocation" className="mb-1.5 block text-sm font-medium text-slate-700">
            Job Location
          </label>
          <input
            id="jobLocation"
            name="jobLocation"
            type="text"
            value={formData.jobLocation}
            onChange={handleChange}
            placeholder="e.g., Bengaluru / Remote"
            className={inputClass('jobLocation')}
          />
        </div>

        <div>
          <label htmlFor="jobType" className="mb-1.5 block text-sm font-medium text-slate-700">
            Job Type
          </label>
          <select
            id="jobType"
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
            className={inputClass('jobType')}
          >
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="applicationStatus" className="mb-1.5 block text-sm font-medium text-slate-700">
            Application Status
          </label>
          <select
            id="applicationStatus"
            name="applicationStatus"
            value={formData.applicationStatus}
            onChange={handleChange}
            className={inputClass('applicationStatus')}
          >
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="appliedDate" className="mb-1.5 block text-sm font-medium text-slate-700">
            Applied Date
          </label>
          <input
            id="appliedDate"
            name="appliedDate"
            type="date"
            value={formData.appliedDate}
            onChange={handleChange}
            className={inputClass('appliedDate')}
          />
        </div>

        <div>
          <label htmlFor="interviewDate" className="mb-1.5 block text-sm font-medium text-slate-700">
            Interview Date
          </label>
          <input
            id="interviewDate"
            name="interviewDate"
            type="date"
            value={formData.interviewDate}
            onChange={handleChange}
            className={inputClass('interviewDate')}
          />
        </div>

        <div>
          <label htmlFor="jobLink" className="mb-1.5 block text-sm font-medium text-slate-700">
            Job Posting Link
          </label>
          <input
            id="jobLink"
            name="jobLink"
            type="url"
            value={formData.jobLink}
            onChange={handleChange}
            placeholder="https://company.com/careers/role"
            className={inputClass('jobLink')}
          />
          {errors.jobLink && <p className="mt-1 text-xs text-rose-600">{errors.jobLink}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="companyWebsite" className="mb-1.5 block text-sm font-medium text-slate-700">
            Company Website
          </label>
          <input
            id="companyWebsite"
            name="companyWebsite"
            type="url"
            value={formData.companyWebsite}
            onChange={handleChange}
            placeholder="https://company.com"
            className={inputClass('companyWebsite')}
          />
          {errors.companyWebsite && (
            <p className="mt-1 text-xs text-rose-600">{errors.companyWebsite}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="jobDescription" className="mb-1.5 block text-sm font-medium text-slate-700">
            Job Description
          </label>
          <textarea
            id="jobDescription"
            name="jobDescription"
            rows={3}
            value={formData.jobDescription}
            onChange={handleChange}
            placeholder="Key responsibilities, required skills, or stipend/package details..."
            className={inputClass('jobDescription')}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-slate-700">
            Personal Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={formData.notes}
            onChange={handleChange}
            placeholder="Referral details, recruiter name, assessment prep reminders..."
            className={inputClass('notes')}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
        <Link
          to={cancelTo}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-60"
        >
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ApplicationForm;
