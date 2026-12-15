
import { Component, OnDestroy } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-exer7',
  imports: [AsyncPipe],
  templateUrl: './exer7.html',
  styleUrl: './exer7.css'
})
export class Exer7 implements OnDestroy {

  // BehaviorSubject stores the current cart count.
  // Initial value is 0.
  cartCount$ = new BehaviorSubject<number>(0);

  user1?: Subscription;
  user2?: Subscription;

  user1Subscribed = false;
  user2Subscribed = false;

  user1Value: number | null = null;
  user2Value: number | null = null;

  logs: string[] = [];

  // Add one product to the cart.
  addProduct() {
    this.cartCount$.next(this.cartCount$.value + 1);
  }

  // Remove one product from the cart.
  removeProduct() {
    if (this.cartCount$.value > 0) {
      this.cartCount$.next(this.cartCount$.value - 1);
    }
  }

  // Subscribe User 1.
  subscribeUser1() {

    this.user1?.unsubscribe();

    this.user1Subscribed = true;

    this.user1 = this.cartCount$.subscribe(count => {

      this.user1Value = count;

      this.logs.push('Subscriber 1: ' + count);

    });

  }

  // Subscribe User 2.
  subscribeUser2() {

    this.user2?.unsubscribe();

    this.user2Subscribed = true;

    this.user2 = this.cartCount$.subscribe(count => {

      this.user2Value = count;

      this.logs.push('Subscriber 2: ' + count);

    });

  }

  // Unsubscribe User 1.
  unsubscribeUser1() {

    this.user1?.unsubscribe();

    this.user1 = undefined;
    this.user1Subscribed = false;
    this.user1Value = null;

  }

  // Unsubscribe User 2.
  unsubscribeUser2() {

    this.user2?.unsubscribe();

    this.user2 = undefined;
    this.user2Subscribed = false;
    this.user2Value = null;

  }

  // Reset the entire demo.
  resetDemo() {

    this.unsubscribeUser1();
    this.unsubscribeUser2();

    this.cartCount$.next(0);

    this.logs = [];

  }

  // Cleanup when component is destroyed.
  ngOnDestroy() {

    this.user1?.unsubscribe();
    this.user2?.unsubscribe();

    this.cartCount$.complete();

  }

}
