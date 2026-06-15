import React, { useState, useEffect } from 'react';
import { Course } from './types';
import { buildCalendarGrid, toMonthParam, MONTH_NAMES, toDateString } from './utils/calendar';
import { useAssignments } from './hooks/useAssignments';
import { getCourses } from './api';
import CalendarGrid from './components/CalendarGrid';
import DayPanel from './components/DayPanel';
import AssignmentModal from './components/AssignmentModal';
import { CalendarDay } from './types';

const App: React.FC = () => {
  const today = new Date();
  const [year, setYear]   = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(toDateString(today));
  const [showModal, setShowModal] = useState(false);
  const [modalDate, setModalDate] = useState<Date | undefined>(undefined);
  const [courses, setCourses] = useState<Course[]>([]);

  const monthParam = toMonthParam(year, month);
  const { assignments, loading, addAssignment, toggleComplete, removeAssignment } = useAssignments(monthParam);

  useEffect(() => {
    getCourses().then(setCourses).catch(console.error);
  }, []);

  const calendarDays = buildCalendarGrid(year, month, assignments);

  const handlePrevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };

  const handleNextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const handleDayClick = (day: CalendarDay) => {
    setSelectedDate(toDateString(day.date));
  };

  const handleAddClick = () => {
    const date = selectedDate ? new Date(selectedDate + 'T12:00:00') : today;
    setModalDate(date);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📚</span>
          <h1 className="text-xl font-bold text-gray-900">CourseSync</h1>
        </div>

        {/* Course legend */}
        <div className="flex items-center gap-4">
          {courses.map(c => (
            <div key={c.id} className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
              <span className="text-sm text-gray-600">{c.code}</span>
            </div>
          ))}
          <button
            onClick={handleAddClick}
            className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            + Assignment
          </button>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Calendar area */}
        <div className="flex-1 flex flex-col p-6">
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={handlePrevMonth} className="p-2 hover:bg-gray-200 rounded-lg text-gray-600">
              &#8592;
            </button>
            <h2 className="text-xl font-semibold text-gray-800">
              {MONTH_NAMES[month]} {year}
            </h2>
            <button onClick={handleNextMonth} className="p-2 hover:bg-gray-200 rounded-lg text-gray-600">
              &#8594;
            </button>
          </div>

          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-gray-400">Loading...</p>
            </div>
          ) : (
            <CalendarGrid
              days={calendarDays}
              onDayClick={handleDayClick}
              selectedDate={selectedDate}
            />
          )}
        </div>

        {/* Day panel */}
        <DayPanel
          date={selectedDate}
          assignments={assignments}
          onToggleComplete={toggleComplete}
          onDelete={removeAssignment}
          onAddClick={handleAddClick}
        />
      </div>

      {/* Add assignment modal */}
      {showModal && (
        <AssignmentModal
          courses={courses}
          initialDate={modalDate}
          onSave={addAssignment}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default App;
