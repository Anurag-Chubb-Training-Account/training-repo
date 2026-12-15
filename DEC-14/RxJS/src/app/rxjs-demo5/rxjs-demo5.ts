import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo5',
  imports: [],
  templateUrl: './rxjs-demo5.html',
  styleUrl: './rxjs-demo5.css'
})
export class RxjsDemo5 {

  startObservable() {

  let observable = new Observable<number>(subscriber => {

    subscriber.next(1500);
    subscriber.next(1550);
    subscriber.next(1480);

    subscriber.error('Connection to server lost');

  });

  observable.subscribe({

    next: price => {
      console.log('Current stock price:', price);
    },

    error: err => {
      console.log('Connection failed:', err);
    },

    complete: () => {
      console.log('Market closed');
    }

  });

}

}