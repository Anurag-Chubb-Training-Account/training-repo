import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-update-marks',
  styleUrl: './update-marks.css',
  templateUrl: './update-marks.html',
})
export class UpdateMarks {
  maths = 0;
  science = 0;
  english = 0;

  totalMarksChanged = output<number>();

  resetMarks() {
    this.maths = 0;
    this.science = 0;
    this.english = 0;
    this.totalMarksChanged.emit(0);
  }

  increaseMarks(subject: string) {
    if (subject === 'maths') {
      this.maths++;
    } else if (subject === 'science') {
      this.science++;
    } else if (subject === 'english') {
      this.english++;
    }
    this.totalMarksChanged.emit(this.maths + this.science + this.english);
  }

  decreaseMarks(subject: string) {
    if (subject === 'maths') {
      this.maths--;
    } else if (subject === 'science') {
      this.science--;
    } else if (subject === 'english') {
      this.english--;
    }
    this.totalMarksChanged.emit(this.maths + this.science + this.english);
  }
}
