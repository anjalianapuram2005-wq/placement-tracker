import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  getApplicationByIdRequest,
  updateApplicationRequest,
} from '../services/applicationService';
import { extractErrorMessage } from '../services/api';
import Alert from '../components/common/Alert';
import Loader from '../components/common/Loader';
import ApplicationForm from '../components/applications/ApplicationForm';

const EditApplicationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    const fetchApplication = async () => {
      setLoading(true);
      setLoadError('');
      try {
        const data = await getApplicationByIdRequest(id);
        setApplication(data.application);
      } catch (err) {
        setLoadError(extractErrorMessage(err, 'Could not load this application.'));
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id]);

  const handleUpdate = async (payload) => {
    setSubmitting(true);
    setServerError('');
    try {
      await updateApplicationRequest(id, payload);
      navigate(`/applications/${id}`, {
        replace: true,
        state: { message: 'Application updated successfully.' },
      });
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Failed to update application.'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loader label="Loading application details..." />;
  }

  if (loadError) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <Alert type="error" message={loadError} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Edit Application</h1>
        <p className="mt-1 text-sm text-slate-500">
          Update status, interview date, or notes for {application?.companyName}.
        </p>
      </div>

      <ApplicationForm
        initialData={application}
        onSubmit={handleUpdate}
        submitting={submitting}
        submitLabel="Update Application"
        serverError={serverError}
        cancelTo={`/applications/${id}`}
      />
    </div>
  );
};

export default EditApplicationPage;
