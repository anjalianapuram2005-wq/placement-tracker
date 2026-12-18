import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarClock,
  ClipboardCheck,
  FileCheck2,
  PlusCircle,
  Send,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getApplicationsRequest } from '../services/applicationService';
import { extractErrorMessage } from '../services/api';
import { formatDate } from '../utils/formatters';
import Alert from '../components/common/Alert';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import StatusBadge from '../components/common/StatusBadge';
import StatCard from '../components/dashboard/StatCard';
import StatusChart from '../components/dashboard/StatusChart';

const DashboardPage = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getApplicationsRequest();
        setApplications(data.applications || []);
      } catch (err) {
        setError(extractErrorMessage(err, 'Unable to load dashboard data.'));
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = useMemo(() => {
    const counts = {
      Applied: 0,
      Assessment: 0,
      Interview: 0,
      Selected: 0,
      Rejected: 0,
    };

    for (const app of applications) {
      if (counts[app.applicationStatus] !== undefined) {
        counts[app.applicationStatus] += 1;
      }
    }

    return counts;
  }, [applications]);

  const recentApplications = applications.slice(0, 5);
  const upcomingInterviews = applications
    .filter((app) => app.interviewDate && new Date(app.interviewDate) >= new Date().setHours(0, 0, 0, 0))
    .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate))
    .slice(0, 4);

  if (loading) {
    return <Loader label="Loading your placement dashboard..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {user?.name?.split(' ')[0] || 'Student'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here is a live summary of your placement and job applications.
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

      <Alert type="error" message={error} onClose={() => setError('')} />

      {/* Summary Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Applications"
          value={applications.length}
          icon={Briefcase}
          accent="indigo"
        />
        <StatCard
          title="Applied"
          value={stats.Applied}
          icon={Send}
          accent="blue"
        />
        <StatCard
          title="Assessment"
          value={stats.Assessment}
          icon={ClipboardCheck}
          accent="amber"
        />
        <StatCard
          title="Interview"
          value={stats.Interview}
          icon={FileCheck2}
          accent="purple"
        />
        <StatCard
          title="Selected"
          value={stats.Selected}
          icon={Award}
          accent="emerald"
        />
        <StatCard
          title="Rejected"
          value={stats.Rejected}
          icon={XCircle}
          accent="rose"
        />
      </div>

      {/* Chart + Upcoming Interviews */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <StatusChart stats={stats} total={applications.length} />
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-purple-600" />
              <h2 className="text-base font-semibold text-slate-900">Upcoming Interviews</h2>
            </div>
          </div>

          {upcomingInterviews.length === 0 ? (
            <p className="py-6 text-sm text-slate-500">
              No upcoming interview dates scheduled yet. Add or update an application when an interview is booked.
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingInterviews.map((app) => (
                <Link
                  key={app._id}
                  to={`/applications/${app._id}`}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 hover:border-indigo-200 hover:bg-indigo-50/40 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{app.companyName}</p>
                    <p className="truncate text-xs text-slate-500">{app.jobRole}</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-700">
                    {formatDate(app.interviewDate)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Applications */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">Recent Applications</h2>
          {applications.length > 0 && (
            <Link
              to="/applications"
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              <span>View all</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {recentApplications.length === 0 ? (
          <EmptyState
            title="No job applications yet"
            description="Track companies, roles, interview dates, and application statuses from one place."
            actionLabel="Add Your First Application"
            actionTo="/applications/new"
          />
        ) : (
          <div className="divide-y divide-slate-100">
            {recentApplications.map((app) => (
              <div
                key={app._id}
                className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <Link
                    to={`/applications/${app._id}`}
                    className="text-sm font-semibold text-slate-900 hover:text-indigo-600"
                  >
                    {app.companyName}
                  </Link>
                  <p className="text-xs text-slate-500">
                    {app.jobRole} • {app.jobType} • Applied {formatDate(app.appliedDate)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={app.applicationStatus} />
                  <Link
                    to={`/applications/${app._id}`}
                    className="text-xs font-semibold text-slate-600 hover:text-indigo-600"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
