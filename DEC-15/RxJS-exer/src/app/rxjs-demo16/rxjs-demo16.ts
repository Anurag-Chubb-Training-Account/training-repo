import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo16',
  imports: [],
  templateUrl: './rxjs-demo16.html',
  styleUrl: './rxjs-demo16.css'
})
export class RxjsDemo16 {

  startObservable() {

    let subject = new Subject<number>();

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });

    subject.next(10);
    subject.next(20);
    subject.next(30);

    subject.complete();

  }

}