import { Component } from '@angular/core';
import { interval, map, Subscription, take } from 'rxjs';
@Component({
  imports: [],
  selector: 'app-exer5',
  styleUrl: './exer5.css',
  templateUrl: './exer5.html',
})
export class Exer5 {
  subscription?: Subscription;

  startObservable(){
    this.subscription = interval(1000).pipe(
      map(val => (val + 1)*5),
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