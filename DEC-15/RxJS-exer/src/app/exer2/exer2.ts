import { Component } from '@angular/core';
import { map, of, Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-exer2',
  styleUrl: './exer2.css',
  templateUrl: './exer2.html',
})
export class Exer2 {

  subscription?: Subscription;

  startObservable() {
    let observable = of(1, 2, 3, 4, 5);

    this.subscription = observable.pipe(
      map(value => value ** 2)
    ).subscribe({
      next: value => console.log(value),
      complete: () => console.log('Completed')
    });

  }

  stopObservable() {
    this.subscription?.unsubscribe();
  }

}
