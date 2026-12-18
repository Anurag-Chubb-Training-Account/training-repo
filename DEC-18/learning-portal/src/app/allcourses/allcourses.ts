import { Component, inject } from '@angular/core';
import { CoursesService } from '../courses-service';

@Component({
  imports: [],
  selector: 'app-allcourses',
  styleUrl: './allcourses.css',
  templateUrl: './allcourses.html',
})
export class Allcourses {
  coursesService = inject(CoursesService);

  get allCourses() {
    return this.coursesService.courses;
  }
}
