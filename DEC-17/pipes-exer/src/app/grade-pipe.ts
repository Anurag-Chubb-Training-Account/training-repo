import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'grade',
})
export class GradePipe implements PipeTransform {
  transform(value: number): string {
    if(value >= 90 && value <= 100) {
      return 'Excellent';
    }
    else if(value >= 75 && value < 90) {
      return 'Very Good';
    }
    else if(value >= 60 && value < 75) {
      return 'Good';
    }
    else if(value >= 40 && value < 60) {
      return 'Average';
    }
    else if(value >= 0 && value < 40) {
      return 'Poor';
    }
    else {
      return 'Invalid score';
    }
  }
}
