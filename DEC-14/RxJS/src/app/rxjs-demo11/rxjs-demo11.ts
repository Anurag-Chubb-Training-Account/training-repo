import { Component, OnDestroy } from '@angular/core';
import { timer, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo11',
  imports: [],
  templateUrl: './rxjs-demo11.html',
  styleUrl: './rxjs-demo11.css'
})
export class RxjsDemo11 implements OnDestroy {

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    console.log('Started');

    this.subscription = timer(3000, 1000).subscribe({

      next: value => console.log('Timer fired:', value), // incremented by 1 every second after the initial delay of 3 seconds

      error: err => console.log('Error:', err),

      complete: () => console.log('Completed')

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}