// 1. Base Interface
export interface Person {
  id: number;
  fullName: string;
  email: string;
}

// 2. Student Interface (Inherits from Person)
export interface Student extends Person {
  enrollmentDate: Date;
  status: 'Active' | 'Inactive';
}

// 3. Course Interface
export interface Course {
  courseId: number;
  title: string;
  description: string;
  instructor: string;
  capacity: number;
}

// 4. Enrollment Interface (Connects Student and Course)
export interface Enrollment {
  enrollmentId: number;
  studentId: number;
  courseId: number;
  date: Date;
}