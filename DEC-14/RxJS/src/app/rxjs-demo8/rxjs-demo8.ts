import { Component, signal, OnDestroy } from '@angular/core';
import { of, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo8',
  imports: [],
  templateUrl: './rxjs-demo8.html',
  styleUrl: './rxjs-demo8.css'
})
export class RxjsDemo8 implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    let observable = of(10, 20, 30, 40); // next and complete will be called immediately after subscription
//     1. of() creates and returns an Observable.
//     2. Each value is emitted individually using the Observable's notification mechanism.
//     3. After emitting all four values, the Observable automatically completes.
//     4. Since it is lazy, the values are emitted only when someone subscribes.

    this.subscription = observable.subscribe({

      next: value => {
        console.log(value);
        this.counter.set(value);
      },

      error: err => {
        console.log('Error:', err);
      },

      complete: () => {
        console.log('Completed');
      }

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}