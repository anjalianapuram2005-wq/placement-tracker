import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Eye, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import {
  deleteApplicationRequest,
  getApplicationsRequest,
} from '../services/applicationService';
import { extractErrorMessage } from '../services/api';
import { formatDate } from '../utils/formatters';
import useDebounce from '../hooks/useDebounce';
import Alert from '../components/common/Alert';
import ConfirmModal from '../components/common/ConfirmModal';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import StatusBadge from '../components/common/StatusBadge';
import FilterBar from '../components/applications/FilterBar';

const ApplicationsListPage = () => {
  const location = useLocation();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState(location.state?.message || '');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const debouncedSearch = useDebounce(search, 250);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getApplicationsRequest();
        setApplications(data.applications || []);
      } catch (err) {
        setError(extractErrorMessage(err, 'Failed to fetch applications.'));
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const filteredApplications = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();

    return applications
      .filter((app) => {
        const matchesSearch =
          !q ||
          app.companyName.toLowerCase().includes(q) ||
          app.jobRole.toLowerCase().includes(q);
        const matchesStatus =
          statusFilter === 'All' || app.applicationStatus === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        const da = new Date(a.appliedDate || a.createdAt).getTime();
        const db = new Date(b.appliedDate || b.createdAt).getTime();
        return sortOrder === 'oldest' ? da - db : db - da;
      });
  }, [applications, debouncedSearch, statusFilter, sortOrder]);

  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setSortOrder('newest');
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setError('');
    try {
      await deleteApplicationRequest(deleteTarget._id);
      setApplications((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      setSuccessMsg(`Deleted application for ${deleteTarget.companyName}.`);
      setDeleteTarget(null);
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to delete application.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Job Applications</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and track all your submitted applications ({filteredApplications.length} shown)
          </p>
        </div>
        <Link
          to="/applications/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition-colors"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Add Application</span>
        </Link>
      </div>

      <Alert type="success" message={successMsg} onClose={() => setSuccessMsg('')} />
      <Alert type="error" message={error} onClose={() => setError('')} />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        onReset={handleResetFilters}
      />

      {loading ? (
        <Loader label="Loading your applications..." />
      ) : applications.length === 0 ? (
        <EmptyState
          title="No applications added yet"
          description="Click below to record your first placement or job application."
          actionLabel="Add Application"
          actionTo="/applications/new"
        />
      ) : filteredApplications.length === 0 ? (
        <EmptyState
          title="No matching applications"
          description="Try clearing your search query or switching the status filter."
          actionLabel="Clear Filters"
          onAction={handleResetFilters}
        />
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Company &amp; Role
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Location &amp; Type
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Applied Date
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Status
                  </th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredApplications.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-4">
                      <Link
                        to={`/applications/${app._id}`}
                        className="font-semibold text-slate-900 hover:text-indigo-600"
                      >
                        {app.companyName}
                      </Link>
                      <p className="text-xs text-slate-500">{app.jobRole}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      <p>{app.jobLocation || '—'}</p>
                      <p className="text-xs text-slate-400">{app.jobType}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {formatDate(app.appliedDate)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={app.applicationStatus} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/applications/${app._id}`}
                          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-indigo-600"
                          title="View details"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/applications/${app._id}/edit`}
                          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-amber-600"
                          title="Edit application"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(app)}
                          className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                          title="Delete application"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {filteredApplications.map((app) => (
              <div
                key={app._id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      to={`/applications/${app._id}`}
                      className="text-base font-semibold text-slate-900"
                    >
                      {app.companyName}
                    </Link>
                    <p className="text-sm text-slate-600">{app.jobRole}</p>
                  </div>
                  <StatusBadge status={app.applicationStatus} />
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span>{app.jobType}</span>
                  {app.jobLocation && <span>• {app.jobLocation}</span>}
                  <span>• Applied {formatDate(app.appliedDate)}</span>
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                  <Link
                    to={`/applications/${app._id}`}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    View
                  </Link>
                  <Link
                    to={`/applications/${app._id}/edit`}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(app)}
                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Application"
        message={
          deleteTarget
            ? `Are you sure you want to delete your application for ${deleteTarget.jobRole} at ${deleteTarget.companyName}?`
            : ''
        }
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => !deleting && setDeleteTarget(null)}
      />
    </div>
  );
};

export default ApplicationsListPage;
