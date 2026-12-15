import { Component, signal, OnDestroy } from '@angular/core';
import { of, from, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo9',
  imports: [],
  templateUrl: './rxjs-demo9.html',
  styleUrl: './rxjs-demo9.css'
})
export class RxjsDemo9 implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startObservable() {

  let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

  let observable = from(employees);

  observable.subscribe({

    next: value => console.log(value),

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