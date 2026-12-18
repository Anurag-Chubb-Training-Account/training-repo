import { Component, inject } from '@angular/core';
import { CoursesService } from '../courses-service';

@Component({
  imports: [],
  selector: 'app-databasecourses',
  styleUrl: './databasecourses.css',
  templateUrl: './databasecourses.html',
})
export class Databasecourses {
  coursesService = inject(CoursesService);

  get databaseCourses() {
    return this.coursesService.getCourses('Database');
  }
}
