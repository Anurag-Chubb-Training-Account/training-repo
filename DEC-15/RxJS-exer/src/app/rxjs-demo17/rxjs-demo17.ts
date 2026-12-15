import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo17',
  imports: [],
  templateUrl: './rxjs-demo17.html',
  styleUrl: './rxjs-demo17.css'
})
export class RxjsDemo17 {

  startObservable() {

    let subject = new Subject<number>();

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

    

    subject.next(10);
    subject.next(20);

    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });
    
    subject.next(30);
    subject.next(40);

    subject.complete();

  }

}