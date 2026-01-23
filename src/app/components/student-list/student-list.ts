import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table'; // Material Table
import { DataService } from '../../services/data';
import { Student } from '../../models/types';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent implements OnInit {
  // Columns to display in the Material Table
  displayedColumns: string[] = ['id', 'fullName', 'email', 'status'];
  dataSource: Student[] = [];
  
  private dataService = inject(DataService);

  ngOnInit(): void {
    // Subscribe to the observable to get data
    this.dataService.getStudents().subscribe(data => {
      this.dataSource = data;
    });
  }
}