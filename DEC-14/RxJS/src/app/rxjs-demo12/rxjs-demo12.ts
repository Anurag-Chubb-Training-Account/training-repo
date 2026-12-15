import { Component } from '@angular/core';
import { of, map } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo12',
  imports: [],
  templateUrl: './rxjs-demo12.html',
  styleUrl: './rxjs-demo12.css'
})
export class RxjsDemo12 {

  startObservable() {

    let observable = of(100, 200, 300, 400);

    observable.pipe( // attach operators to the observable using pipe

      map(price => price + price * 0.18)

    ).subscribe(value => {

      console.log(value);

    });

  }

}