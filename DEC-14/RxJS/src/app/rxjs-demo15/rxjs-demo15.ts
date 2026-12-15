import { Component } from '@angular/core';
import { interval, map, filter, take } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo15',
  imports: [],
  templateUrl: './rxjs-demo15.html',
  styleUrl: './rxjs-demo15.css'
})
export class RxjsDemo15 {

  startObservable() {

    interval(1000).pipe(

      map(value => value * 10),

      filter(value => value > 20),

      take(5)

    ).subscribe({

      next: value => console.log(value),

      complete: () => console.log('Completed')

    });

  }

}