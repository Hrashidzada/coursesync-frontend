export interface Course {
  id: number;
  name: string;
  code: string;
  color: string;
  created_at: string;
}

export interface Assignment {
  id: number;
  course_id: number;
  title: string;
  description: string | null;
  due_date: string;          // ISO date string "YYYY-MM-DD"
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  created_at: string;
  // Joined fields from courses table
  course_name: string;
  course_code: string;
  course_color: string;
}

export type NewAssignment = Omit<Assignment,
  'id' | 'created_at' | 'course_name' | 'course_code' | 'course_color' | 'completed'
>;

export type NewCourse = Omit<Course, 'id' | 'created_at'>;

// Calendar types
export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  assignments: Assignment[];
}
