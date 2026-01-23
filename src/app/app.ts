import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar'; // Import your Navbar

@Component({
  selector: 'app-root',
  standalone: true,
  // Add NavbarComponent to the imports array
  imports: [RouterOutlet, NavbarComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'student-enrollment-system';
}