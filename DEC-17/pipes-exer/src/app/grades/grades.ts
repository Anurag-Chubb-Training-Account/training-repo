import { Component } from '@angular/core';
import { GradePipe } from '../grade-pipe';

@Component({
  imports: [GradePipe],
  selector: 'app-grades',
  styleUrl: './grades.css',
  templateUrl: './grades.html',
})
export class Grades {
  
  marks = [95, 82, 67, 54, 38, -1];
}
