import { APPLICATION_STATUSES, STATUS_STYLES } from '../../utils/formatters';

const StatusChart = ({ stats, total }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Pipeline Breakdown</h2>
          <p className="text-xs text-slate-500">Distribution of your job applications by stage</p>
        </div>
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {total} Total
        </span>
      </div>

      <div className="space-y-4">
        {APPLICATION_STATUSES.map((status) => {
          const count = stats[status] || 0;
          const percent = total > 0 ? Math.round((count / total) * 100) : 0;
          const barClass = STATUS_STYLES[status]?.bar || 'bg-indigo-500';

          return (
            <div key={status}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">{status}</span>
                <span className="text-xs font-semibold text-slate-600">
                  {count} ({percent}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${barClass}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusChart;
