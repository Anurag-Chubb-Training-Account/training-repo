import { Component } from '@angular/core';
import { Subscription, from } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  imports: [],
  selector: 'app-exer3',
  styleUrl: './exer3.css',
  templateUrl: './exer3.html',
})
export class Exer3 {
  subscription?: Subscription;

  startObservable() {
    let salaries = [20000, 60000, 90000, 10000, 70000];
    let observable = from(salaries);

    observable.pipe(
      filter(salary => salary > 50000)
    ).subscribe({
      next: value => {
        console.log('Salary:', value);
      },
      error: err => {
        console.error('Error:', err);
      },
      complete: () => {
        console.log('Completed');
      }
    });
  }
}
