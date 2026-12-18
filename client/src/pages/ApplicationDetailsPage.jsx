import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  ExternalLink,
  Globe,
  MapPin,
  Pencil,
  Trash2,
} from 'lucide-react';
import {
  deleteApplicationRequest,
  getApplicationByIdRequest,
} from '../services/applicationService';
import { extractErrorMessage } from '../services/api';
import { formatDate } from '../utils/formatters';
import Alert from '../components/common/Alert';
import ConfirmModal from '../components/common/ConfirmModal';
import Loader from '../components/common/Loader';
import StatusBadge from '../components/common/StatusBadge';

const ApplicationDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState(location.state?.message || '');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getApplicationByIdRequest(id);
        setApplication(data.application);
      } catch (err) {
        setError(extractErrorMessage(err, 'Application could not be loaded.'));
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteApplicationRequest(id);
      navigate('/applications', {
        replace: true,
        state: { message: `Deleted application for ${application.companyName}.` },
      });
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to delete application.'));
      setConfirmOpen(false);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <Loader label="Loading application details..." />;
  }

  if (error && !application) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <Link
          to="/applications"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Applications</span>
        </Link>
        <Alert type="error" message={error} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/applications"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Applications</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <Link
            to={`/applications/${id}/edit`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Pencil className="h-4 w-4" />
            <span>Edit</span>
          </Link>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      <Alert type="success" message={successMsg} onClose={() => setSuccessMsg('')} />
      <Alert type="error" message={error} onClose={() => setError('')} />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{application.companyName}</h1>
            <p className="mt-1 text-base font-medium text-slate-600">{application.jobRole}</p>
          </div>
          <StatusBadge status={application.applicationStatus} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Job Type</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-900">{application.jobType}</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <MapPin className="h-3.5 w-3.5" />
              <span>Location</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {application.jobLocation || 'Not specified'}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <Calendar className="h-3.5 w-3.5" />
              <span>Applied Date</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {formatDate(application.appliedDate)}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <Calendar className="h-3.5 w-3.5" />
              <span>Interview Date</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {formatDate(application.interviewDate)}
            </p>
          </div>
        </div>

        {(application.jobLink || application.companyWebsite) && (
          <div className="flex flex-wrap gap-3">
            {application.jobLink && (
              <a
                href={application.jobLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>View Job Posting</span>
              </a>
            )}
            {application.companyWebsite && (
              <a
                href={application.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Company Website</span>
              </a>
            )}
          </div>
        )}

        <div>
          <h2 className="text-sm font-semibold text-slate-900">Job Description</h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
            {application.jobDescription || 'No job description recorded.'}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">Personal Notes</h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
            {application.notes || 'No personal notes added yet.'}
          </p>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Delete Application"
        message={`Are you sure you want to delete your application for ${application.jobRole} at ${application.companyName}?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => !deleting && setConfirmOpen(false)}
      />
    </div>
  );
};

export default ApplicationDetailsPage;
