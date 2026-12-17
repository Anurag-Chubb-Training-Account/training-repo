import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo2',
  imports: [],
  templateUrl: './rxjs-demo2.html',
  styleUrl: './rxjs-demo2.css'
})
export class RxjsDemo2 {

  startObservable() {

    let observable = new Observable<number>(subscriber => {

      subscriber.next(10);
      subscriber.next(20);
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