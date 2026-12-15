import { Component } from '@angular/core';
import { of, map, filter } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo13',
  imports: [],
  templateUrl: './rxjs-demo13.html',
  styleUrl: './rxjs-demo13.css'
})
export class RxjsDemo13 {

  startObservable() {

    let observable = of(100, 200, 300, 400);

    observable.pipe( // attach operators to the observable using pipe

      filter(value => value % 2 === 0)

    ).subscribe(value => {

      console.log(value);

    });

  }

}