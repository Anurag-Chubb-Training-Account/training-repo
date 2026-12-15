import { Component, inject, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { CricketScore } from '../cricket-score';
@Component({
  imports: [],
  selector: 'app-subscribers',
  styleUrl: './subscribers.css',
  templateUrl: './subscribers.html',
})
export class Subscribers {

  cricketScore = inject(CricketScore);
  totalRuns$ = this.cricketScore.totalRuns$;

  user1?: Subscription;
  user2?: Subscription;

  user1val = signal<null | number>(null);
  user2val = signal<null | number>(null);

  user1Subscribed: boolean = false;
  user2Subscribed: boolean = false;

  subscribeUser1(){
    this.user1?.unsubscribe();
    this.user1Subscribed = true;

    this.user1 = this.totalRuns$.subscribe(count => {
      this.user1val.set(count);
    })

  }

  subscribeUser2(){
    this.user2?.unsubscribe();
    this.user2Subscribed = true;

    this.user2 = this.totalRuns$.subscribe(count => {
      this.user2val.set(count);
    });
  }

  unsubscribeUser1(){
    this.user1?.unsubscribe();
    this.user1Subscribed = false;
    this.user1val.set(null);
  }

  unsubscribeUser2(){
    this.user2?.unsubscribe();
    this.user2Subscribed = false;
    this.user2val.set(null);
  }
}
