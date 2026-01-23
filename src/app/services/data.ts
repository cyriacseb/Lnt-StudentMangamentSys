import { Injectable } from '@angular/core';
import { Course, Student } from '../models/types';
import { of, Observable } from 'rxjs'; // 'of' simulates an observable response

@Injectable({
  providedIn: 'root'
})
export class DataService {

  // Mock Data
  private courses: Course[] = [
    { courseId: 101, title: 'Intro to Angular', description: 'Basics of Angular', instructor: 'Dr. Smith', capacity: 30 },
    { courseId: 102, title: 'TypeScript Mastery', description: 'Advanced TS', instructor: 'Prof. Jones', capacity: 25 }
  ];

  private students: Student[] = [
    { id: 1, fullName: 'John Doe', email: 'john@example.com', enrollmentDate: new Date(), status: 'Active' }
  ];

  constructor() { }

  // Simulate GET request
  getCourses(): Observable<Course[]> {
    return of(this.courses);
  }

  getStudents(): Observable<Student[]> {
    return of(this.students);
  }

  // Simulate POST request
  addStudent(student: Student): void {
    this.students.push(student);
  }
}