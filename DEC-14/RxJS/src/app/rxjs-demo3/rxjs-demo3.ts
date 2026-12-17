import { Component } from '@angular/core';
import { Observable } from 'rxjs';
@Component({
  imports: [],
  selector: 'app-rxjs-demo3',
  styleUrl: './rxjs-demo3.css',
  templateUrl: './rxjs-demo3.html',
})
export class RxjsDemo3 {
  startObservable() {

  let observable = new Observable<number>(subscriber => {

    setTimeout(() => {
      subscriber.next(10);
    }, 1000); // SetTimeout has two parameters,
              // first is the callback function and
              // second is the time in milliseconds

    setTimeout(() => {
      subscriber.next(20);
    }, 2000);

    setTimeout(() => {
      subscriber.next(30);
    }, 3000);

    setTimeout(() => {
      subscriber.next(40);
      subscriber.complete();
    }, 4000);

  });

  observable.subscribe(value => {
    console.log('Received:', value);
  });


}
}
