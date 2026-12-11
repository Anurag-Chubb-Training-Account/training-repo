import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UpdateMarks } from './update-marks/update-marks';

@Component({
  imports: [RouterOutlet, UpdateMarks],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  studentName = 'Rahul Sharma';
  totalMarks = 0;
  percentage = 0;
  result = 'Fail';

  updateTotalMarks(newTotal: number) {
    this.totalMarks = newTotal;
    this.percentage = (this.totalMarks / 300) * 100;
    this.result = this.percentage >= 40 ? 'Pass' : 'Fail';
  }
}
