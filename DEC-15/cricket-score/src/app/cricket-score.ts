import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Service()
export class CricketScore {
    cricketScore = new BehaviorSubject<number>(0);

    totalRuns$ = this.cricketScore.asObservable();

    add1(){
        let count = this.cricketScore.value;
        count += 1;
        this.cricketScore.next(count);
    }

    add4(){
        let count = this.cricketScore.value;
        count += 4;
        this.cricketScore.next(count);
    
    }

    add6(){
        let count = this.cricketScore.value;
        count += 6;
        this.cricketScore.next(count);
    }

    reset(){
        this.cricketScore.next(0);
    }
}
