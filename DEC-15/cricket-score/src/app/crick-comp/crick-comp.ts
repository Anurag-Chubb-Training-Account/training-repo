import { Component, inject } from '@angular/core';
import { CricketScore } from '../cricket-score';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  selector: 'app-crick-comp',
  styleUrl: './crick-comp.css',
  templateUrl: './crick-comp.html',
})
export class CrickComp {
  cricketScore = inject(CricketScore);

  totalRuns$ = this.cricketScore.totalRuns$;

  add1(){
    this.cricketScore.add1();
  }
  add4(){
    this.cricketScore.add4();
  }
  add6(){
    this.cricketScore.add6();
  }
  reset(){
    this.cricketScore.reset();
  }
}
