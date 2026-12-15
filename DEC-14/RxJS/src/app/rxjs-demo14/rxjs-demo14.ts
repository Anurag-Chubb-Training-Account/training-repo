import { Component } from '@angular/core';
import { of, interval, take, filter, map } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo14',
  imports: [],
  templateUrl: './rxjs-demo14.html',
  styleUrl: './rxjs-demo14.css'
})
export class RxjsDemo14 {

  startObservable() {

    interval(1000).pipe(
      take(5)
    ).subscribe({

      next: value => console.log(value),

      complete: () => console.log('Completed')

    });

  }

}