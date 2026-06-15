import axios from 'axios';
import { Assignment, Course, NewAssignment, NewCourse } from '../types';

const api = axios.create({ baseURL: '/api' });

// Courses
export const getCourses = (): Promise<Course[]> =>
  api.get('/courses').then(r => r.data);

export const createCourse = (course: NewCourse): Promise<Course> =>
  api.post('/courses', course).then(r => r.data);

export const deleteCourse = (id: number): Promise<void> =>
  api.delete(`/courses/${id}`).then(r => r.data);

// Assignments
export const getAssignments = (params?: {
  month?: string;
  course_id?: number;
}): Promise<Assignment[]> =>
  api.get('/assignments', { params }).then(r => r.data);

export const createAssignment = (a: NewAssignment): Promise<Assignment> =>
  api.post('/assignments', a).then(r => r.data);

export const updateAssignment = (
  id: number,
  updates: Partial<Assignment>
): Promise<Assignment> =>
  api.patch(`/assignments/${id}`, updates).then(r => r.data);

export const deleteAssignment = (id: number): Promise<void> =>
  api.delete(`/assignments/${id}`).then(r => r.data);
