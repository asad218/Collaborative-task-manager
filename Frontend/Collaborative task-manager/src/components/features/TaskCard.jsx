import { formatDate, timeAgo, statusColor, statusLabel } from '../../utils/helpers.js';
import Button from '../ui/Button.jsx';

/**
 * TaskCard — displays a single task with title, body, status, date, and actions.
 * Supports hover animations, status badge, and action buttons.
 */
function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const title = task.taskTitle || task.title || 'Untitled Task';
  const body = task.taskBody || task.body || '';
  const date = task.taskDate || task.createdAt;
  const status = task.status || 'pending';
  const taskId = task._id || task.id;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1">
      <div className="p-6">
        {/* Header: Badge + Date */}
        <div className="flex items-start justify-between mb-4">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColor(status)}`}
          >
            {statusLabel(status)}
          </span>
          <div className="flex items-center gap-2">
            {date && (
              <span className="text-xs text-gray-400 font-medium" title={formatDate(date)}>
                {timeAgo(date)}
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2">
          {title}
        </h3>

        {/* Body */}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{body}</p>
      </div>

      {/* Footer: Status + Actions */}
      <div className="bg-gray-50/80 px-6 py-3 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {statusLabel(status)}
          </span>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {onStatusChange && status !== 'completed' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                onStatusChange(
                  taskId,
                  status === 'pending' ? 'in_progress' : 'completed',
                )
              }
              className="!px-2 !py-1"
            >
              {status === 'pending' ? '▶ Start' : '✓ Done'}
            </Button>
          )}
          {onEdit && (
            <Button variant="ghost" size="sm" onClick={() => onEdit(task)} className="!px-2 !py-1">
              ✏️
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(taskId)}
              className="!px-2 !py-1 hover:!text-red-500"
            >
              🗑️
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
