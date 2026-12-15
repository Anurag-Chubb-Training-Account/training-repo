import { Component } from '@angular/core';
import { Subscription, filter, interval, map, take } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-exer6',
  styleUrl: './exer6.css',
  templateUrl: './exer6.html',
})
export class Exer6 {
  subscription?: Subscription;

  startObservable(){
    this.subscription = interval(1000).pipe(
      filter(value => value % 2 == 0),
      map(value => value ** 2),
      take(10)
    ).subscribe({
      next: value => {
        console.log('Value:', value);
      },
      error: err => {
        console.error('Error:', err);
      },
      complete: () => {
        console.log('Completed');
      }
    });
  }

  stopObservable(){
    this.subscription?.unsubscribe();
  }
}
