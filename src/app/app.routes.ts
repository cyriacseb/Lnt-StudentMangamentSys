import { Routes } from '@angular/router';
// Note the cleaner import paths due to your naming convention
import { StudentListComponent } from './components/student-list/student-list';
import { CourseList } from './components/course-list/course-list';
import { EnrollStudentComponent } from './components/enroll-student/enroll-student';

export const routes: Routes = [
  { path: '', redirectTo: '/courses', pathMatch: 'full' },
  { path: 'students', component: StudentListComponent },
  { path: 'courses', component: CourseList },
  { path: 'enroll', component: EnrollStudentComponent }
];