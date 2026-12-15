import { Component, OnDestroy } from '@angular/core';
import { Subject, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo18',
  imports: [],
  templateUrl: './rxjs-demo18.html',
  styleUrl: './rxjs-demo18.css'
})
export class RxjsDemo18 implements OnDestroy {

  notifications = new Subject<string>();

  user1?: Subscription;
  user2?: Subscription;

  subscribeUser1() {

    this.user1?.unsubscribe();

    this.user1 = this.notifications.subscribe(message => {
      console.log('User 1:', message);
    });

  }

  subscribeUser2() {

    this.user2?.unsubscribe();

    this.user2 = this.notifications.subscribe(message => {
      console.log('User 2:', message);
    });

  }

  sendNotification() {

    this.notifications.next('New order received');

  }

  unsubscribeUser1() {

    this.user1?.unsubscribe();

  }

  unsubscribeUser2() {

    this.user2?.unsubscribe();

  }

  ngOnDestroy() {

    this.user1?.unsubscribe();
    this.user2?.unsubscribe();
    this.notifications.complete();

  }

}