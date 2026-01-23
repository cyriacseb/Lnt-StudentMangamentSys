import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { DataService } from '../../services/data'; // Import from data.ts
import { Student } from '../../models/types';     // Import from types.ts

@Component({
  selector: 'app-enroll-student',
  standalone: true,
  // ReactiveFormsModule is crucial for [formGroup] to work
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule, 
    MatSelectModule
  ],
  templateUrl: './enroll-student.html',
  styleUrl: './enroll-student.css'
})
export class EnrollStudentComponent {
  enrollmentForm: FormGroup;
  private fb = inject(FormBuilder);
  private dataService = inject(DataService);

  constructor() {
    // strict TypeScript typing ensures safety
    this.enrollmentForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      courseId: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.enrollmentForm.valid) {
      const newStudent: Student = {
        id: Math.floor(Math.random() * 1000), // Simulating ID generation
        fullName: this.enrollmentForm.value.fullName,
        email: this.enrollmentForm.value.email,
        enrollmentDate: new Date(),
        status: 'Active'
      };

      this.dataService.addStudent(newStudent);
      alert('Student Enrolled Successfully!');
      this.enrollmentForm.reset();
    }
  }
}