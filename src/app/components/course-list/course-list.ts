import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // Required for *ngFor
import { DataService } from '../../services/data'; // Importing from data.ts
import { Course } from '../../models/types';      // Importing from types.ts

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule], 
  // Updated paths
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList implements OnInit {
  courses: Course[] = [];
  // Injecting the service
  private dataService = inject(DataService);

  ngOnInit(): void {
    this.dataService.getCourses().subscribe(data => {
      this.courses = data;
    });
  }
}