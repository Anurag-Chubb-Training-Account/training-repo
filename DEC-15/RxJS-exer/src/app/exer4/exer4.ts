import { Component } from '@angular/core';
import { interval, Subscription, take } from 'rxjs';
@Component({
  imports: [],
  selector: 'app-exer4',
  styleUrl: './exer4.css',
  templateUrl: './exer4.html',
})
export class Exer4 {
  subscription?: Subscription;
  startObservable() {
    this.subscription = interval(2000).pipe(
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
