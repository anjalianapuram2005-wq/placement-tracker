import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createApplicationRequest } from '../services/applicationService';
import { extractErrorMessage } from '../services/api';
import ApplicationForm from '../components/applications/ApplicationForm';

const AddApplicationPage = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleCreate = async (payload) => {
    setSubmitting(true);
    setServerError('');
    try {
      await createApplicationRequest(payload);
      navigate('/applications', {
        replace: true,
        state: { message: `Added application for ${payload.companyName}.` },
      });
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Failed to add application.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Add Job Application</h1>
        <p className="mt-1 text-sm text-slate-500">
          Record details of a new company and role you applied for.
        </p>
      </div>

      <ApplicationForm
        onSubmit={handleCreate}
        submitting={submitting}
        submitLabel="Add Application"
        serverError={serverError}
      />
    </div>
  );
};

export default AddApplicationPage;
