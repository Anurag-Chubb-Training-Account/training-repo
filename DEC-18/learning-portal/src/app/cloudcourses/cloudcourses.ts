import { Component, inject } from '@angular/core';
import { CoursesService } from '../courses-service';

@Component({
  imports: [],
  selector: 'app-cloudcourses',
  styleUrl: './cloudcourses.css',
  templateUrl: './cloudcourses.html',
})
export class Cloudcourses {
  coursesService = inject(CoursesService);

  get cloudCourses() {
    return this.coursesService.getCourses('Cloud');
  }
}
