import React from 'react';
import { CalendarDay } from '../types';
import { PRIORITY_COLORS } from '../utils/calendar';

interface Props {
  days: CalendarDay[];
  onDayClick: (day: CalendarDay) => void;
  selectedDate: string | null;
}

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CalendarGrid: React.FC<Props> = ({ days, onDayClick, selectedDate }) => {
  const today = new Date().toDateString();

  return (
    <div className="flex-1">
      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map(d => (
          <div key={d} className="text-center text-xs font-semibold text-gray-500 py-2">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
        {days.map((day, i) => {
          const dateStr = day.date.toDateString();
          const isToday = dateStr === today;
          const isSelected = selectedDate === day.date.toISOString().split('T')[0];

          return (
            <div
              key={i}
              onClick={() => onDayClick(day)}
              className={`
                bg-white min-h-[90px] p-1 cursor-pointer hover:bg-blue-50 transition-colors
                ${!day.isCurrentMonth ? 'bg-gray-50' : ''}
                ${isSelected ? 'ring-2 ring-inset ring-blue-500' : ''}
              `}
            >
              {/* Date number */}
              <div className={`
                text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full mb-1
                ${isToday ? 'bg-blue-600 text-white' : ''}
                ${!day.isCurrentMonth ? 'text-gray-400' : 'text-gray-700'}
              `}>
                {day.date.getDate()}
              </div>

              {/* Assignment dots — show up to 3, then "+N more" */}
              <div className="space-y-0.5">
                {day.assignments.slice(0, 3).map(a => (
                  <div
                    key={a.id}
                    className={`
                      text-xs px-1 py-0.5 rounded text-white truncate
                      ${a.completed ? 'opacity-40 line-through' : ''}
                    `}
                    style={{ backgroundColor: a.course_color }}
                    title={a.title}
                  >
                    <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1 ${PRIORITY_COLORS[a.priority]}`} />
                    {a.title}
                  </div>
                ))}
                {day.assignments.length > 3 && (
                  <div className="text-xs text-gray-400 pl-1">
                    +{day.assignments.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
