import React from 'react';
import { Assignment } from '../types';
import { formatDate, PRIORITY_COLORS } from '../utils/calendar';

interface Props {
  date: string | null;
  assignments: Assignment[];
  onToggleComplete: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
  onAddClick: () => void;
}

const DayPanel: React.FC<Props> = ({ date, assignments, onToggleComplete, onDelete, onAddClick }) => {
  if (!date) {
    return (
      <div className="w-72 bg-gray-50 border-l border-gray-200 p-4 flex items-center justify-center">
        <p className="text-gray-400 text-sm text-center">Click a day to see assignments</p>
      </div>
    );
  }

  const dayAssignments = assignments.filter(a => a.due_date === date);
  const pending   = dayAssignments.filter(a => !a.completed);
  const completed = dayAssignments.filter(a => a.completed);

  return (
    <div className="w-72 bg-white border-l border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Selected</p>
            <h3 className="font-semibold text-gray-800">{formatDate(date)}</h3>
          </div>
          <button
            onClick={onAddClick}
            className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-blue-700 font-medium"
          >
            + Add
          </button>
        </div>
      </div>

      {/* Assignment list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {dayAssignments.length === 0 && (
          <p className="text-sm text-gray-400 text-center pt-8">No assignments due</p>
        )}

        {pending.length > 0 && (
          <>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Due</p>
            {pending.map(a => <AssignmentCard key={a.id} a={a} onToggle={onToggleComplete} onDelete={onDelete} />)}
          </>
        )}

        {completed.length > 0 && (
          <>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mt-3 mb-1">Completed</p>
            {completed.map(a => <AssignmentCard key={a.id} a={a} onToggle={onToggleComplete} onDelete={onDelete} />)}
          </>
        )}
      </div>
    </div>
  );
};

const AssignmentCard: React.FC<{
  a: Assignment;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}> = ({ a, onToggle, onDelete }) => (
  <div className={`p-3 rounded-lg border ${a.completed ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-200'}`}>
    <div className="flex items-start gap-2">
      <input
        type="checkbox"
        checked={a.completed}
        onChange={() => onToggle(a.id, !a.completed)}
        className="mt-0.5 accent-blue-600 cursor-pointer"
      />
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${a.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
          {a.title}
        </p>
        <div className="flex items-center gap-1.5 mt-1">
          <span
            className="text-xs px-1.5 py-0.5 rounded text-white"
            style={{ backgroundColor: a.course_color }}
          >
            {a.course_code}
          </span>
          <span className={`inline-block w-2 h-2 rounded-full ${PRIORITY_COLORS[a.priority]}`} />
          <span className="text-xs text-gray-400 capitalize">{a.priority}</span>
        </div>
        {a.description && (
          <p className="text-xs text-gray-400 mt-1 truncate">{a.description}</p>
        )}
      </div>
      <button
        onClick={() => onDelete(a.id)}
        className="text-gray-300 hover:text-red-400 text-sm ml-1 shrink-0"
        title="Delete"
      >
        ✕
      </button>
    </div>
  </div>
);

export default DayPanel;
