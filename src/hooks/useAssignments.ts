import { useState, useEffect, useCallback } from 'react';
import { Assignment } from '../types';
import * as api from '../api';

/**
 * Custom hook encapsulating all assignment state and operations.
 *
 * Design decision: fetching is keyed on `month` so switching calendar
 * months only re-fetches what's needed rather than pulling all assignments.
 * This is the tradeoff discussed in interviews — it's efficient for large
 * datasets but means we need to refetch when the user changes months.
 */
export function useAssignments(month: string) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getAssignments({ month });
      setAssignments(data);
    } catch (err) {
      setError('Failed to load assignments');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [month]);

  useEffect(() => { fetch(); }, [fetch]);

  const addAssignment = async (a: Parameters<typeof api.createAssignment>[0]) => {
    const created = await api.createAssignment(a);
    // Only add to local state if it belongs to the current month view
    if (created.due_date.startsWith(month)) {
      setAssignments(prev => [...prev, created].sort(
        (a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime()
      ));
    }
    return created;
  };

  const toggleComplete = async (id: number, completed: boolean) => {
    const updated = await api.updateAssignment(id, { completed });
    setAssignments(prev =>
      prev.map(a => a.id === id ? updated : a)
    );
  };

  const removeAssignment = async (id: number) => {
    await api.deleteAssignment(id);
    setAssignments(prev => prev.filter(a => a.id !== id));
  };

  return { assignments, loading, error, addAssignment, toggleComplete, removeAssignment, refetch: fetch };
}
