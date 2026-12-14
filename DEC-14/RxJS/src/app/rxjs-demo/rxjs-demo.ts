import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

  console.log('Step 1: Creating Observable');

  let observable = new Observable<number>(subscriber => {

    console.log('Step 3: Observable started');

    subscriber.next(10);
    subscriber.next(20);
    subscriber.next(30);
    subscriber.next(40);
    subscriber.complete();

    

  });

  console.log('Step 2: Subscribing');

  observable.subscribe(value => {
    console.log('Received:', value);
  });

  console.log('Step 4: Finished');

}

}
// This is the sequence of execution
// Step 1: Creating Observable
// Step 2: Subscribing
// Step 3: Observable started
// Received: 10
// Received: 20
// Received: 30
// Received: 40
// Step 4: Finished


// This is the sequence of execution if noone is subscribed that is line 31-33 is commented out
// Lazy Execution means that an operation does not execute immediately when it is created. It executes only when someone actually requests or uses it.
// In RxJS, Observables are lazy by default. They start producing data only when someone subscribes to them.
// Step 1: Creating Observable
// Step 2: Subscribing
// Step 4: Finished


// This is the sequence of execution if the observable completes after emitting the first two values ie we move the subscriber.complete() to after subscriber.next(20)
// Step 1: Creating Observable
// Step 2: Subscribing
// Step 3: Observable started
// Received: 10
// Received: 20
// Step 4: Finished
