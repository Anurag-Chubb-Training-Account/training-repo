import { Component, signal } from '@angular/core';
import { Subscription, interval } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-exer1',
  styleUrl: './exer1.css',
  templateUrl: './exer1.html',
})
export class Exer1 {
  count = signal<number>(10);

  subscription?: Subscription;

  startObservable(){
    this.subscription?.unsubscribe();

    this.subscription = interval(1000).subscribe({
      next: () => {
        if(this.count() > 0){
          this.count.update(c => c - 1)
        }
      }
    })
  }

  stopObservable(){
    this.subscription?.unsubscribe();
  }

  reset(){
    this.count.set(10);
    this.subscription?.unsubscribe();
  }
}
