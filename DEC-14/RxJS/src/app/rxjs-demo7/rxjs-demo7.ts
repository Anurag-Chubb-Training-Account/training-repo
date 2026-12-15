import { Component, signal, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo7',
  imports: [],
  templateUrl: './rxjs-demo7.html',
  styleUrl: './rxjs-demo7.css'
})
export class RxjsDemo7 implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startCounter() {

    this.subscription?.unsubscribe();

    this.subscription = interval(1000).subscribe(value => {

      this.counter.set(value + 1);

      console.log('Counter:', this.counter());

    });

  }

  stopCounter() {

    this.subscription?.unsubscribe();

    console.log('Subscription stopped');

  }

  resetCounter() {

    this.stopCounter();

    this.counter.set(0);

  }

  // Home (100 images)      Todays Deals   About Us   Contact Us

  ngOnDestroy() { // Lifecycle hook called when the component is destroyed

    // unload all the 100 images and free up memory
    console.log('Component is being destroyed');

    this.stopCounter();

  }

}