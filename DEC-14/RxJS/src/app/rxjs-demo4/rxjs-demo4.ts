import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo4',
  imports: [],
  templateUrl: './rxjs-demo4.html',
  styleUrl: './rxjs-demo4.css'
})
export class RxjsDemo4 {

  startObservable() {

    let observable = new Observable<number>(subscriber => {

      subscriber.next(10);
      subscriber.next(20);

      subscriber.error('Something went wrong');

      subscriber.next(30);

      subscriber.complete();

    });

    observable.subscribe({

      next: value => {
        console.log('Received:', value);
      },

      error: err => {
        console.log('Error:', err);
      },

      complete: () => {
        console.log('Execution completed');
      }

    });

  }

}

// Output
// Received: 10
// Received: 20
// Error: Something went wrong