import { Component, inject } from '@angular/core';
import { CoursesService } from '../courses-service';

@Component({
  imports: [],
  selector: 'app-devcourses',
  styleUrl: './devcourses.css',
  templateUrl: './devcourses.html',
})
export class Devcourses {
  coursesService = inject(CoursesService);

  get developmentCourses() {
    return this.coursesService.getCourses('Development');
  }
}
