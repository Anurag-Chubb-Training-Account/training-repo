import { Component } from '@angular/core';
import { timer, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo10',
  imports: [],
  templateUrl: './rxjs-demo10.html',
  styleUrl: './rxjs-demo10.css'
})
export class RxjsDemo10 {

  subscription?: Subscription;

  startObservable() {

  console.log('Started');

  timer(5000).subscribe({

    next: value => console.log('Timer fired:', value),

    complete: () => console.log('Completed')

  });

}

  stopObservable() {
    this.subscription?.unsubscribe();
  }

}